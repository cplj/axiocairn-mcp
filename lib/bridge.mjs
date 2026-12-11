// Zero-dependency Axiocairn MCP V2 bridge, SHA-256 verifier & config generator (Node 20+).
import { createHash } from "node:crypto";
import { createInterface } from "node:readline";

export const DEFAULT_BASE_URL = "https://axiocairn.com";
export const DEFAULT_MCP_URL = "https://mcp.axiocairn.com/mcp";
export const PACKAGE_VERSION = "2.6.1";
export const UPGRADE_URL = "https://axiocairn.com/pricing?from=mcp_cli";
const USER_AGENT = `axiocairn-mcp/${PACKAGE_VERSION}`;
const QUOTA_STATUSES = new Set([402, 429]);
const SYMBOL_RE = /^[A-Z0-9.-]{1,10}$/;

export function canonicalJson(value) {
  if (value === null || typeof value !== "object") return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map(canonicalJson).join(",")}]`;
  const keys = Object.keys(value).sort();
  return `{${keys.map((k) => `${JSON.stringify(k)}:${canonicalJson(value[k])}`).join(",")}}`;
}

export function checkCitationCanonical(t) {
  return [
    "axiocairn-check-citation-v1",
    `symbol=${t.symbol}`,
    `as_of=${t.as_of}`,
    `risk_score=${t.risk_score}`,
    `beta_static=${t.beta_static}`,
    `beta_down=${t.beta_down}`,
    `var99_gauss_1d_pct=${t.var99_gauss_1d_pct}`,
    `cvar99_emp_1d_pct=${t.cvar99_emp_1d_pct}`,
    `fat_tail_ratio=${t.fat_tail_ratio}`,
    `dd_2022_pct=${t.dd_2022_pct}`,
    `dd_2022_estimated=${t.dd_2022_estimated ? 1 : 0}`
  ].join("|");
}

export function sha256Hex(input) {
  const raw = typeof input === "string" || Buffer.isBuffer(input) ? input : canonicalJson(input);
  return createHash("sha256").update(raw).digest("hex");
}

export function verifyCheckSha256(checkData, expected = null) {
  const canonical = checkCitationCanonical(checkData);
  const sha256 = sha256Hex(canonical);
  const short_sha256 = sha256.slice(0, 12);
  let verified = true;
  if (expected) {
    const exp = String(expected).trim().toLowerCase().replace(/^sha256:/, "");
    verified = Boolean(exp) && (sha256 === exp || (exp.length >= 12 && sha256.startsWith(exp)));
  }
  return { mode: "check_citation_v1", sha256, short_sha256, canonical, verified };
}

export function formatQuotaErrorMessage(status, detail = "") {
  const head = status === 402 ? "Payment required (HTTP 402)" : `Free quota reached (HTTP ${status})`;
  const extra = detail ? `: ${detail}` : "";
  return `${head}${extra}. Pro ($599/yr) has no daily MCP cap; Desk ($149/mo or $1,149/yr) has no daily cap and 5 team seats. Plans: ${UPGRADE_URL}`;
}

/**
 * One stderr line for a refused tools/call, or "" when the response is not a quota refusal. stdout carries only
 * JSON-RPC, so this line is how a person watching the bridge from a shell sees the reset time and the link.
 */
export function formatQuotaStderrHint(resp) {
  const data = resp?.error?.data;
  if (!data || !QUOTA_STATUSES.has(Number(data.http_status))) return "";
  const used = Number.isFinite(data.used_today) && Number.isFinite(data.daily_limit) ? ` (${data.used_today} of ${data.daily_limit} used today)` : "";
  const reset = data.next_reset_utc || data.resets_at;
  const when = reset ? `; resets ${reset}` : "";
  const head = Number(data.http_status) === 402 ? "free MCP allowance and prepaid credits used up" : "daily MCP limit reached";
  return `axiocairn-mcp: ${head}${used}${when}. Pro $599/yr or Desk $149/mo / $1,149/yr, no daily cap: ${UPGRADE_URL}`;
}

export function buildMcpClientConfig(client = "claude", { mcpUrl = DEFAULT_MCP_URL, apiKey = "", stdio = false } = {}) {
  const c = String(client || "claude").trim().toLowerCase();
  if (!["claude", "cursor", "windsurf"].includes(c)) {
    throw new Error("Unsupported client. Choose claude, cursor, or windsurf.");
  }
  if (stdio) {
    const entry = { command: "npx", args: ["-y", "axiocairn-mcp", "--stdio"] };
    if (apiKey) entry.env = { AXIOCAIRN_API_KEY: apiKey };
    return { mcpServers: { axiocairn: entry } };
  }
  const entry = { type: "http", url: mcpUrl };
  if (apiKey) entry.headers = { Authorization: `Bearer ${apiKey}` };
  return { mcpServers: { axiocairn: entry } };
}

export async function fetchTickerCheck(symbol, { baseUrl = DEFAULT_BASE_URL, apiKey = "", fetchImpl = globalThis.fetch } = {}) {
  const sym = String(symbol || "").trim().toUpperCase();
  if (!SYMBOL_RE.test(sym)) throw new Error(`Invalid US equity ticker symbol: ${symbol}`);
  const origin = String(baseUrl || DEFAULT_BASE_URL).replace(/\/+$/, "");
  const headers = { Accept: "application/json", "User-Agent": USER_AGENT };
  if (apiKey) headers.Authorization = `Bearer ${apiKey}`;

  const res = await fetchImpl(`${origin}/api/v2/check/${encodeURIComponent(sym)}`, { method: "GET", headers });
  const text = await res.text();
  let data = {};
  try { data = text ? JSON.parse(text) : {}; } catch { data = { raw: text.slice(0, 200) }; }

  if (res.status === 402 || res.status === 429) {
    const detail = typeof data?.error === "string" ? data.error : (data?.error?.message || "");
    const err = new Error(formatQuotaErrorMessage(res.status, detail));
    err.statusCode = res.status;
    err.upgradeUrl = UPGRADE_URL;
    throw err;
  }
  if (!res.ok) {
    const err = new Error(`Axiocairn HTTP ${res.status}: ${data?.error || res.statusText}`);
    err.statusCode = res.status;
    throw err;
  }
  return { data, verification: verifyCheckSha256(data) };
}

export async function forwardMcpRpc(rpcRequest, { mcpUrl = DEFAULT_MCP_URL, apiKey = "", fetchImpl = globalThis.fetch } = {}) {
  const id = rpcRequest?.id ?? null;
  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json",
    "User-Agent": USER_AGENT
  };
  if (apiKey) headers.Authorization = `Bearer ${apiKey}`;

  const res = await fetchImpl(mcpUrl, {
    method: "POST",
    headers,
    body: JSON.stringify(rpcRequest)
  });

  if (res.status === 202) return null; // JSON-RPC notification accepted

  const text = await res.text();
  let parsed = null;
  try { parsed = text ? JSON.parse(text) : null; } catch { parsed = null; }

  if (QUOTA_STATUSES.has(res.status)) {
    // The server's JSON-RPC error (code -32029 on 429, the metered 402 body otherwise) already carries the exact count,
    // the reset time and the plans read from the live catalog: forward it unchanged, with this request's id.
    const upstream = parsed?.error;
    if (upstream && typeof upstream === "object" && Number.isInteger(upstream.code) && typeof upstream.message === "string") {
      const data = upstream.data && typeof upstream.data === "object" ? upstream.data : {};
      return { jsonrpc: "2.0", id, error: { ...upstream, data: { ...data, http_status: res.status } } };
    }
    const detail = parsed?.error?.message || (typeof parsed?.error === "string" ? parsed.error : "");
    return {
      jsonrpc: "2.0",
      id,
      error: {
        code: -32002,
        message: formatQuotaErrorMessage(res.status, detail),
        data: {
          http_status: res.status,
          upgrade_url: UPGRADE_URL,
          plans: { pro_annual_usd: 599, desk_monthly_usd: 149, desk_annual_usd: 1149 }
        }
      }
    };
  }
  if (!res.ok) {
    return {
      jsonrpc: "2.0",
      id,
      error: {
        code: -32000,
        message: parsed?.error?.message || `Upstream MCP HTTP ${res.status}`,
        data: { http_status: res.status }
      }
    };
  }
  return parsed || { jsonrpc: "2.0", id, result: {} };
}

export async function runStdioBridge({
  input = process.stdin,
  output = process.stdout,
  errorOutput = process.stderr,
  mcpUrl = DEFAULT_MCP_URL,
  apiKey = "",
  fetchImpl = globalThis.fetch
} = {}) {
  const rl = createInterface({ input, crlfDelay: Infinity });
  const hinted = new Set(); // one stderr hint per reset window, not one per refused call
  for await (const line of rl) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    let msg;
    try {
      msg = JSON.parse(trimmed);
    } catch {
      output.write(`${JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } })}\n`);
      continue;
    }
    try {
      const resp = await forwardMcpRpc(msg, { mcpUrl, apiKey, fetchImpl });
      if (resp !== null) output.write(`${JSON.stringify(resp)}\n`);
      const hint = formatQuotaStderrHint(resp);
      const key = String(resp?.error?.data?.next_reset_utc || resp?.error?.data?.resets_at || resp?.error?.data?.http_status || "");
      if (hint && errorOutput && !hinted.has(key)) {
        hinted.add(key);
        try { errorOutput.write(`${hint}\n`); } catch { /* a closed stderr never breaks the JSON-RPC stream */ }
      }
    } catch (err) {
      output.write(`${JSON.stringify({
        jsonrpc: "2.0",
        id: msg?.id ?? null,
        error: { code: -32603, message: String(err?.message || "Bridge transport error") }
      })}\n`);
    }
  }
}
