import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { buildMcpClientConfig } from "../lib/bridge.mjs";

const root = path.resolve(import.meta.dirname, "..");

test("package.json and server.json are aligned at 2.6.1", () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
  const srv = JSON.parse(fs.readFileSync(path.join(root, "server.json"), "utf8"));
  assert.equal(pkg.version, "2.6.1");
  assert.equal(srv.version, "2.6.1");
  assert.equal(srv.remotes[0].url, "https://mcp.axiocairn.com/mcp");
});

test("cli --help prints live pricing and exits 0", () => {
  const out = execFileSync(process.execPath, [path.join(root, "bin/cli.mjs"), "--help"], { encoding: "utf8" });
  assert.match(out, /Pro \$599\/yr/);
  assert.match(out, /Desk \$149\/mo or \$1,149\/yr/);
  assert.match(out, /axiocairn\.com\/pricing/);
});

test("buildMcpClientConfig emits Streamable HTTP cursor config", () => {
  const cfg = buildMcpClientConfig("cursor");
  assert.equal(cfg.mcpServers.axiocairn.url, "https://mcp.axiocairn.com/mcp");
});
