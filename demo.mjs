// Pluck agent starter — live demo of Pluck's MCP server, free preview APIs,
// and the x402 pay-per-call challenge. No API key, no wallet, no payment needed.
// Run: node demo.mjs

const BASE = "https://plucklive.com";

async function mcpCall(method, params = {}, id = 1) {
  const res = await fetch(`${BASE}/api/mcp`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id, method, params }),
  });
  return { status: res.status, body: await res.json() };
}

async function main() {
  console.log("== 1. MCP handshake ==");
  const init = await mcpCall("initialize", {
    protocolVersion: "2024-11-05",
    capabilities: {},
    clientInfo: { name: "pluck-starter-demo", version: "1.0.0" },
  });
  console.log(JSON.stringify(init.body.result?.serverInfo ?? init.body, null, 2));

  console.log("\n== 2. MCP tools/list ==");
  const tools = await mcpCall("tools/list", {}, 2);
  const names = (tools.body.result?.tools ?? []).map((t) => t.name);
  console.log(`${names.length} tools: ${names.join(", ")}`);

  console.log("\n== 3. TikTok hook scorer (free preview) ==");
  const hook = "Stop buying brown matcha";
  const scoreRes = await fetch(`${BASE}/api/v1/score-hook?hook=${encodeURIComponent(hook)}`);
  const score = await scoreRes.json();
  console.log(`hook: "${hook}"`);
  console.log(JSON.stringify(score, null, 2));

  console.log("\n== 4. Domain intel (free preview) ==");
  const intelRes = await fetch(`${BASE}/api/v1/domain-intel?domain=plucklive.com`);
  const intel = await intelRes.json();
  console.log(JSON.stringify(
    { domain: intel.domain ?? "plucklive.com", hasSpf: intel.hasSpf, hasDmarc: intel.hasDmarc, securityScore: intel.securityScore, latencyMs: intel.latencyMs },
    null, 2));

  console.log("\n== 5. x402 paid endpoint challenge (no payment made) ==");
  const paid = await fetch(`${BASE}/api/x402/score-hook?hook=${encodeURIComponent(hook)}`);
  console.log(`HTTP ${paid.status} (402 = payment required, as designed)`);
  const header = paid.headers.get("payment-required");
  if (header) {
    const terms = JSON.parse(Buffer.from(header, "base64").toString("utf8"));
    const accept = terms.accepts?.[0] ?? terms;
    console.log(JSON.stringify(
      { scheme: accept.scheme, network: accept.network, amount: accept.amount ?? accept.maxAmountRequired, asset: accept.asset },
      null, 2));
  }
}

main().catch((err) => { console.error(err); process.exit(1); });
