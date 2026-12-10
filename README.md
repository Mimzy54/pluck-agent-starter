# Pluck Agent Starter

A small, runnable starter for building agents on [Pluck](https://plucklive.com) —
pay-per-call ecommerce APIs and an official MCP server for Shopify and TikTok Shop workflows.
Full catalogue: https://plucklive.com/agents

Built as an open-source example for a Pluck Taskmarket bounty.

## What this demo does (all live, no API key, no wallet)

`demo.mjs` runs five real calls against plucklive.com:

1. **MCP handshake** — `initialize` against `https://plucklive.com/api/mcp`
2. **MCP tools/list** — lists every tool the server exposes
3. **TikTok hook scorer** — free preview at `/api/v1/score-hook` (0–3 retention score)
4. **Domain intel** — free preview at `/api/v1/domain-intel`
5. **x402 challenge** — calls the paid `/api/x402/score-hook` endpoint and decodes the
   HTTP 402 payment terms (Base USDC, `exact` scheme) without paying

## Run it

Requires Node.js 18+ (uses built-in `fetch`, zero dependencies):

```bash
node demo.mjs
```

Real output captured live on 10 December 2026 is in
[`examples/live-run-2026-12-10.txt`](examples/live-run-2026-12-10.txt) and
[`examples/sample-output.json`](examples/sample-output.json). Highlights from that run:

- MCP server `pluck-mcp` v1.5.0, **23 tools** (hook scoring, Shopify extraction,
  SEO/GEO audit, compliance checks, live drops, and more)
- Hook "Stop buying brown matcha" scored **1.99 / 3 ("strong")** in 344 ms
- x402 terms: scheme `exact`, network `eip155:8453` (Base), amount `10000` (0.01 USDC)

## Use Pluck from Claude Code / Cursor (MCP)

```bash
claude mcp add --transport http pluck https://plucklive.com/api/mcp
```

Then ask your agent to score a TikTok hook, extract a Shopify product, or audit a store URL —
the tools above are available immediately, with paid calls settled per-call in Base USDC via x402.

## Honest notes from testing

- The free preview mirrors return real data, not canned demos — good for evaluation.
- The hook scorer's verdict bands are generous (1.99/3 reads as "strong"); use the raw
  score and probabilities, not just the label.
- URL-to-Markdown extraction reads server-rendered HTML; JavaScript-heavy pages return thin
  results, so test it against your own store theme first.
- Pluck's own domain-intel tool reports `hasSpf: false`, `hasDmarc: false` for plucklive.com —
  a tool that does not exempt its maker.

## Links

- Pluck: https://plucklive.com
- Agent APIs & MCP docs: https://plucklive.com/agents

## License

MIT — see [LICENSE](LICENSE).
