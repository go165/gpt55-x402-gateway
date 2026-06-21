---
title: x402 Agent Payment Policy Manifest
description: Buyer-owned payment allowlist for agent and MCP clients before any real x402 spend.
---

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "x402 Agent Payment Policy Manifest",
  "applicationCategory": "DeveloperApplication",
  "operatingSystem": "Web",
  "description": "Machine-readable x402 payment allowlist for buyer-owned agents and MCP clients: route policy, 0.02 USDC first-purchase cap, Base USDC asset check, payTo verification, quote-before-pay rule, and receipt evidence requirements.",
  "url": "https://go165.github.io/gpt55-x402-gateway/agent-payment-policy-manifest.html",
  "codeRepository": "https://github.com/go165/gpt55-x402-gateway",
  "downloadUrl": "https://github.com/go165/gpt55-x402-gateway/tree/main/examples/agent-payment-policy-manifest",
  "keywords": "x402, agent payment policy, agent payments, payment control plane, MCP, quote to settle, wallet safety, Base USDC"
}
</script>

# x402 Agent Payment Policy Manifest

Use this page when a buyer-owned agent, MCP client, or wallet policy engine needs a local allowlist before sending any real x402 payment.

## Live Assets

- Manifest page: https://gpt55.558686.xyz/x402/agent-payment-policy-manifest
- Manifest JSON: https://gpt55.558686.xyz/x402/agent-payment-policy-manifest.json
- GitHub example: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/agent-payment-policy-manifest
- Raw manifest: https://raw.githubusercontent.com/go165/gpt55-x402-gateway/main/examples/agent-payment-policy-manifest/agent-payment-policy.json
- Agent Payment Control Plane: https://gpt55.558686.xyz/x402/agent-payment-control-plane
- x402 discovery: https://gpt55.558686.xyz/.well-known/x402

## Quote-only Check

```bash
node examples/agent-payment-policy-manifest/check-agent-payment-policy.mjs
```

The checker sends no payment. It fetches live HTTP `402` quotes and verifies that amount, network, asset, and `payTo` match the manifest before a buyer-owned wallet decides whether to pay.

Expected policy values:

- network: `eip155:8453`
- asset: Base USDC at `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`
- payTo: `0x1f0130669ca6fd02e025a984cc038f139df19a2f`
- first-purchase cap: `0.02` USDC
- payment sent by this check: `false`

Allowed first-purchase routes:

- `wallet-signing-safety-pack`
- `mcp-integration-kit`
- `seller-mini-check`

Only externally settled x402 payments from non-self buyers count as revenue. Quote-only policy checks are buyer-readiness checks, not revenue.
