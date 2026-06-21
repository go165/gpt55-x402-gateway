---
title: x402 Agent Payment Control Plane
description: Quote-to-settle control plane for agent wallets, MCP clients, and buyer-side payment policy engines.
---

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "x402 Agent Payment Control Plane",
  "applicationCategory": "DeveloperApplication",
  "operatingSystem": "Web",
  "description": "Machine-readable x402 control plane for agent buyers: route selection, quote-only checks, spend caps, payTo verification, wallet signing safety, MCP integration, and receipt expectations before real Base USDC settlement.",
  "url": "https://go165.github.io/gpt55-x402-gateway/agent-payment-control-plane.html",
  "codeRepository": "https://github.com/go165/gpt55-x402-gateway",
  "downloadUrl": "https://github.com/go165/gpt55-x402-gateway/tree/main/examples/agent-payment-control-plane",
  "keywords": "x402, agent payments, payment control plane, quote to settle, MCP, wallet safety, Base USDC, payment-required"
}
</script>

# x402 Agent Payment Control Plane

Use this page when an agent, wallet, MCP client, or buyer-side policy engine needs one place to decide whether a live x402 quote is safe enough to pay.

## Live Assets

- Control plane: https://gpt55.558686.xyz/x402/agent-payment-control-plane
- Control plane JSON: https://gpt55.558686.xyz/x402/agent-payment-control-plane.json
- GitHub example: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/agent-payment-control-plane
- First payment client: https://go165.github.io/gpt55-x402-gateway/x402-first-payment-client.html
- x402 discovery: https://gpt55.558686.xyz/.well-known/x402
- OpenAPI: https://gpt55.558686.xyz/openapi.json

## Quote-only Check

```bash
node examples/agent-payment-control-plane/check-agent-payment-control-plane.mjs
```

The example loads the public control-plane JSON, quotes a paid route without payment, verifies amount/network/payTo against policy, and stops before settlement.

Expected policy values:

- network: `eip155:8453`
- payTo: `0x1f0130669ca6fd02e025a984cc038f139df19a2f`
- default route: `wallet-signing-safety-pack`
- payment sent by this check: `false`

Only externally settled x402 payments from non-self buyers count as revenue. Quote-only runs are buyer-readiness checks, not revenue.
