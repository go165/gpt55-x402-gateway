---
title: x402 First Purchase Router
description: Route MCP, agent, wallet, and seller buyers to the smallest safe first x402 purchase.
---

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "x402 First Purchase Router",
  "applicationCategory": "DeveloperApplication",
  "operatingSystem": "Web",
  "description": "Buyer-facing x402 first-purchase router for MCP clients, agent runtimes, wallets, and x402 sellers. It maps buyer intent to the lowest-friction paid route and provides quote-only curl, buyer-owned payment command, amount/payTo/network policy, and paid JSON expectations.",
  "url": "https://go165.github.io/gpt55-x402-gateway/first-purchase-router.html",
  "codeRepository": "https://github.com/go165/gpt55-x402-gateway",
  "keywords": "x402, first purchase, MCP, agent payments, wallet safety, seller readiness, quote to settle, Base USDC"
}
</script>

# x402 First Purchase Router

Route a buyer from intent to the smallest safe first x402 purchase.

## Start Here

- MCP or agent runtime: choose `mcp-integration-kit`.
- Agent deciding whether to pay a quote: choose `buyer-prepay-risk-score`.
- Wallet signing review: choose `wallet-signing-risk`.
- x402 seller readiness: choose `seller-mini-check`.

## Live Links

- Router page: https://gpt55.558686.xyz/x402/first-purchase-router
- Router JSON: https://gpt55.558686.xyz/x402/first-purchase-router.json
- GitHub example: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/first-purchase-router
- First payment client: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/x402-first-payment-client

## Quote-only Example

```bash
node examples/first-purchase-router/check-first-purchase-router.mjs
ROUTE_ID=mcp-integration-kit node examples/first-purchase-router/check-first-purchase-router.mjs
```

This sends no payment. It only verifies the live HTTP `402` quote fields.

## Paid Result Contract

After a real buyer-owned x402 payment, the high-intent paid routes return two buyer-facing fields in the paid JSON:

- `paidExperienceSummary`: a short human summary with `buyerOutcome`, `topResult`, `nextStep`, `repeatUseCase`, `repurchasePrompt`, and receipt evidence.
- `x402NextPurchase`: a machine-readable repeat-purchase router with the next quote-only command, max spend, URL, network, payTo policy, and receipt verifier.

Route-specific repeat paths are explicit: `x402-buyer-prepay-risk-score` repeats before paying any unfamiliar x402 URL, `x402-seller-mini-check` repeats after seller copy/price/tag changes, `wallet-signing-safety-pack` repeats before each new signing or approval bundle, and `x402-mcp-integration-kit` repeats for each new buyer agent or MCP runtime.

## Buyer Policy

- Expected network: `eip155:8453`
- Expected asset: `USDC`
- Expected payTo: `0x1f0130669ca6fd02e025a984cc038f139df19a2f`
- First purchase cap: `0.01` USDC
- Real payment must be run by the buyer with their own wallet-capable x402 client.
