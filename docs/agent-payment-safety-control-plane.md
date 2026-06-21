---
title: x402 Agent Payment Safety Control Plane
description: Buyer-side quote-before-pay control plane for x402 agents, wallets, and MCP clients.
---

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "x402 Agent Payment Safety Control Plane",
  "applicationCategory": "DeveloperApplication",
  "operatingSystem": "Web",
  "description": "Buyer-side x402 payment safety control plane for agents, wallets, and MCP clients: quote-before-pay policy, wallet-signing-safety first purchase, 0.02 USDC cap, payTo/network verification, buyer-owned x402 client commands, and receipt evidence links.",
  "url": "https://go165.github.io/gpt55-x402-gateway/agent-payment-safety-control-plane.html",
  "codeRepository": "https://github.com/go165/gpt55-x402-gateway",
  "downloadUrl": "https://github.com/go165/gpt55-x402-gateway/tree/main/examples/agent-payment-safety-control-plane",
  "keywords": "x402, agent payments, payment safety, quote before pay, quote to settle, wallet safety, MCP, Base USDC, receipt evidence"
}
</script>

# x402 Agent Payment Safety Control Plane

Use this page when a buyer-side agent, wallet policy engine, or MCP client has a live x402 quote but needs a safe rule before sending USDC.

## Live Assets

- Safety control plane: https://gpt55.558686.xyz/x402/agent-payment-safety-control-plane
- Safety control plane JSON: https://gpt55.558686.xyz/x402/agent-payment-safety-control-plane.json
- GitHub example: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/agent-payment-safety-control-plane
- First payment client: https://go165.github.io/gpt55-x402-gateway/x402-first-payment-client.html
- Policy manifest: https://gpt55.558686.xyz/x402/agent-payment-policy-manifest.json
- x402 discovery: https://gpt55.558686.xyz/.well-known/x402

## Quote-only Check

```bash
node examples/agent-payment-safety-control-plane/check-agent-payment-safety-control-plane.mjs
```

The example loads the safety control-plane JSON, quotes the recommended `wallet-signing-safety-pack` route, verifies live amount/network/payTo against policy, and stops before settlement.

Expected policy values:

- network: `eip155:8453`
- payTo: `0x1f0130669ca6fd02e025a984cc038f139df19a2f`
- first-purchase cap: `0.02` USDC
- default route: `wallet-signing-safety-pack`
- payment sent by this check: `false`

Only externally settled x402 payments from non-self buyers count as revenue. Quote-only runs are buyer-readiness checks, not revenue.
