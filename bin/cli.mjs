#!/usr/bin/env node
import {
  DEFAULT_BASE_URL,
  DEFAULT_MCP_URL,
  PACKAGE_VERSION,
  UPGRADE_URL,
  buildMcpClientConfig,
  fetchTickerCheck,
  runStdioBridge
} from "../lib/bridge.mjs";

function parseArgs(argv) {
  const out = {
    printConfig: null,
    check: null,
    stdio: false,
    json: false,
    baseUrl: process.env.AXIOCAIRN_BASE_URL || DEFAULT_BASE_URL,
    mcpUrl: process.env.AXIOCAIRN_MCP_URL || "",
    apiKey: process.env.AXIOCAIRN_API_KEY || "",
    help: false,
    version: false
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--print-config" && argv[i + 1]) out.printConfig = argv[++i];
    else if (a === "--check" && argv[i + 1]) out.check = argv[++i];
    else if (a === "--stdio") out.stdio = true;
    else if (a === "--json") out.json = true;
    else if (a === "--base-url" && argv[i + 1]) out.baseUrl = argv[++i];
    else if (a === "--mcp-url" && argv[i + 1]) out.mcpUrl = argv[++i];
    else if (a === "--api-key" && argv[i + 1]) out.apiKey = argv[++i];
    else if (a === "-h" || a === "--help") out.help = true;
    else if (a === "-v" || a === "--version") out.version = true;
  }
  if (!out.mcpUrl) {
    out.mcpUrl = out.baseUrl === DEFAULT_BASE_URL ? DEFAULT_MCP_URL : `${out.baseUrl.replace(/\/+$/, "")}/mcp`;
  }
  return out;
}

function usage() {
  console.log(`axiocairn-mcp: zero-dependency Axiocairn MCP V2 bridge and deterministic tail-risk verifier

Usage:
  npx axiocairn-mcp --print-config <claude|cursor|windsurf> [--stdio]
  npx axiocairn-mcp --check <SYMBOL> [--base-url <url>] [--json]
  npx axiocairn-mcp --stdio [--mcp-url <url>] [--api-key <key>]
  npx axiocairn-mcp --version

Without a key: 3 MCP tool calls per UTC day. Pro $599/yr and Desk $149/mo or $1,149/yr have no daily cap.
Plans: ${UPGRADE_URL}`);
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.version) {
    console.log(PACKAGE_VERSION);
    return;
  }
  if (args.help || (!args.printConfig && !args.check && !args.stdio)) {
    usage();
    process.exit(args.help ? 0 : 1);
  }
  try {
    if (args.printConfig) {
      const cfg = buildMcpClientConfig(args.printConfig, {
        mcpUrl: args.mcpUrl,
        apiKey: args.apiKey,
        stdio: args.stdio
      });
      console.log(JSON.stringify(cfg, null, 2));
      // stdout stays pure JSON so `> config.json` works; the plan note goes to stderr.
      console.error(`Without a key: 3 MCP tool calls per UTC day. Pro $599/yr and Desk $149/mo or $1,149/yr have no daily cap: ${UPGRADE_URL}`);
      return;
    }
    if (args.check) {
      const { data, verification } = await fetchTickerCheck(args.check, {
        baseUrl: args.baseUrl,
        apiKey: args.apiKey
      });
      if (args.json) {
        console.log(JSON.stringify({ ...data, verification }, null, 2));
      } else {
        console.log(`Axiocairn Tail-Risk Audit: ${data.symbol} (as of ${data.as_of})`);
        console.log(`  Static β:           ${data.beta_static}`);
        console.log(`  Crash Downside β⁻:  ${data.beta_down}`);
        console.log(`  Gaussian 1d VaR99:  ${data.var99_gauss_1d_pct}%`);
        console.log(`  Empirical 1d ES99:  ${data.cvar99_emp_1d_pct}% (${data.fat_tail_ratio}x fat-tail)`);
        console.log(`  2022 Max Drawdown:  ${data.dd_2022_pct}%`);
        console.log(`  SHA-256 Verified:   ${verification.short_sha256} (${verification.sha256})`);
      }
      return;
    }
    if (args.stdio) {
      await runStdioBridge({ mcpUrl: args.mcpUrl, apiKey: args.apiKey });
    }
  } catch (err) {
    console.error(`Error: ${err?.message || String(err)}`);
    if (err?.statusCode === 402 || err?.statusCode === 429) {
      console.error(`Plans: ${err.upgradeUrl || UPGRADE_URL}`);
      process.exit(2);
    }
    process.exit(1);
  }
}

main();
