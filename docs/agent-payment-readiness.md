---
title: x402 Agent Payment Readiness Lab
description: Quote-only first-purchase readiness lab for x402 agent buyers, MCP clients, wallet policy engines, and x402 sellers.
---

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "x402 Agent Payment Readiness Lab",
  "applicationCategory": "DeveloperApplication",
  "operatingSystem": "Web",
  "description": "Machine-readable x402 payment readiness lab for agent and MCP buyers: quote-only curl probes, first-purchase routes, amount/payTo/network policy, wallet-signing safety, seller mini-check, receipt evidence, and paid JSON result expectations over Base USDC.",
  "url": "https://go165.github.io/gpt55-x402-gateway/agent-payment-readiness.html",
  "codeRepository": "https://github.com/go165/gpt55-x402-gateway",
  "downloadUrl": "https://github.com/go165/gpt55-x402-gateway/tree/main/examples/agent-payment-readiness-lab",
  "keywords": "x402, agent payments, MCP, first purchase, buyer readiness, wallet safety, Base USDC, payment required, quote only"
}
</script>

# x402 Agent Payment Readiness Lab

Use this page when an agent buyer, MCP client, wallet policy engine, or x402 seller wants to inspect the safest first-purchase routes before paying.

## Live Assets

- Lab page: https://gpt55.558686.xyz/x402/agent-payment-readiness-lab
- Lab JSON: https://gpt55.558686.xyz/x402/agent-payment-readiness-lab.json
- GitHub example: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/agent-payment-readiness-lab
- x402 discovery: https://gpt55.558686.xyz/.well-known/x402
- Live prices: https://gpt55.558686.xyz/x402/live-prices.json
- MCP first purchase kit: https://gpt55.558686.xyz/x402/mcp-first-purchase-kit

## Quote-only Check

```bash
node examples/agent-payment-readiness-lab/check-agent-payment-readiness.mjs
```

The example fetches public JSON and unauthenticated HTTP 402 quotes. It does not use private keys, sign, pay, broadcast, register, or do KYC.

Expected policy values:

- network: `eip155:8453`
- payTo: `0x1f0130669ca6fd02e025a984cc038f139df19a2f`
- first-purchase cap: `0.01` USDC
- payment sent by this check: `false`

Only externally settled x402 payments from non-self buyers count as revenue. Quote-only runs are not revenue.
