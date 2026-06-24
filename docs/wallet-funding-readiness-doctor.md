---
title: x402 Wallet Funding Readiness Doctor
description: Buyer-side wallet-funding readiness check for turning a live x402 quote into a valid X-PAYMENT header.
---

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  "name": "x402 Wallet Funding Readiness Doctor",
  "codeRepository": "https://github.com/go165/gpt55-x402-gateway",
  "programmingLanguage": "JavaScript",
  "runtimePlatform": "Node.js",
  "description": "Quote-only x402 wallet-funding readiness check for buyers, MCP clients, Flowise nodes, and agent wallets that have a live quote but need to verify balance, spend cap, payTo, network, asset, official client readiness, and same-request retry before creating X-PAYMENT.",
  "keywords": "x402 wallet funding readiness, balance-to-payment-header, X-PAYMENT, official x402 client, Base USDC, MCP payments, Flowise payment guard, quote to payment",
  "offers": [
    { "@type": "Offer", "name": "x402-wallet-funding-readiness-doctor", "price": "0.006", "priceCurrency": "USD", "url": "https://gpt55.558686.xyz/v1/tools/x402-wallet-funding-readiness-doctor" }
  ]
}
</script>

# x402 Wallet Funding Readiness Doctor

Use this when a buyer, wallet agent, MCP client, or Flowise node can fetch an x402 quote but has not reached the `X-PAYMENT` step. The wallet-funding-readiness result is built for the balance-to-payment-header gap: enough Base USDC, valid spend cap, matching `payTo`, matching network, official client readiness, and same-request retry.

## Live Assets

- Product page: https://gpt55.558686.xyz/x402/wallet-funding-readiness-doctor
- Product JSON: https://gpt55.558686.xyz/x402/wallet-funding-readiness-doctor.json
- Paid endpoint: https://gpt55.558686.xyz/v1/tools/x402-wallet-funding-readiness-doctor
- GitHub example: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/wallet-funding-readiness-doctor
- x402 discovery: https://gpt55.558686.xyz/.well-known/x402

## Copy-Paste Check

```bash
git clone https://github.com/go165/gpt55-x402-gateway
cd gpt55-x402-gateway
npm run wallet-funding:quote
```

The checker sends no payment. It submits a sample wallet readiness request, reads the live HTTP `402` quote, and verifies amount, network, asset, and `payTo` before any buyer-owned x402 client pays.

Expected quote:

- amount: `6000` atomic USDC (`$0.006`)
- network: `eip155:8453`
- asset: Base USDC at `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`
- payTo: `0x1f0130669ca6fd02e025a984cc038f139df19a2f`
- payment sent by this check: `false`

## What A Buyer Gets After Payment

After a buyer-owned x402 payment, the endpoint returns a readiness pack that makes the next payment attempt concrete:

- `decision` and `readinessScore`: whether to proceed, pause for manual review, or block.
- `paymentHeaderReadiness`: whether the buyer can create `X-PAYMENT`, which response headers to store, and whether same-request retry is supported.
- `officialClientHandoff`: official x402 client packages, install command, and requirement-selection rule.
- `sameRequestRetry`: quote-only curl plus retry template with `X-PAYMENT` added.
- `mcpGuardConfig`: MCP payment-creation guard.
- `flowiseGuardConfig`: Flowise guard shape for the same decision.
- `repeatPurchaseContract`: buy again when wallet, endpoint, quote amount, `payTo`, network, spend cap, or payment client changes.

The service does not ask for a private key and does not pay the target endpoint for the buyer.
