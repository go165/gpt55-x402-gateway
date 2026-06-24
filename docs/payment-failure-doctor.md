---
title: x402 Payment Failure Doctor
description: Quote-to-payment recovery pack for x402 buyers, sellers, MCP clients, and agent wallets.
---

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  "name": "x402 Payment Failure Doctor",
  "codeRepository": "https://github.com/go165/gpt55-x402-gateway",
  "programmingLanguage": "JavaScript",
  "runtimePlatform": "Node.js",
  "description": "Quote-only x402 payment failure diagnosis and recovery pack for buyers and sellers debugging missing X-PAYMENT headers, verify failures, settle failures, payTo mismatch, network mismatch, amount mismatch, and same-request retry issues.",
  "keywords": "x402 payment failure, x402 recovery, payment header, verify settle, quote to payment, Base USDC, agent payments, MCP payments",
  "offers": [
    { "@type": "Offer", "name": "x402-payment-failure-doctor", "price": "0.006", "priceCurrency": "USD", "url": "https://gpt55.558686.xyz/v1/tools/x402-payment-failure-doctor" }
  ]
}
</script>

# x402 Payment Failure Doctor

Use this when a buyer, agent wallet, MCP client, or x402 seller has a live HTTP `402` quote but the quote-to-payment flow does not become a settled paid JSON response.

The paid result returns `paymentRecoveryPack`, including:

- `buyerSupportPacket`
- `recoveryRunbook`
- `repeatPurchaseContract`
- `quoteOnlyCurl`
- `sameRequestRetryTemplate`
- `officialClientRecipe`
- `firstPaymentClientRecipe`
- `facilitatorRecovery`
- `receiptEvidenceRequired`
- `stopConditions`
- `privateKeySentToService: false`

## Copy-Paste Check

```bash
git clone https://github.com/go165/gpt55-x402-gateway
cd gpt55-x402-gateway
npm run payment-failure:quote
```

The checker sends no payment. It submits a sample failed checkout diagnosis, reads the live HTTP `402` quote, and verifies amount, network, asset, and `payTo` before any buyer-owned x402 client pays.

Expected quote:

- amount: `6000` atomic USDC (`$0.006`)
- network: `eip155:8453`
- asset: Base USDC at `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`
- payTo: `0x1f0130669ca6fd02e025a984cc038f139df19a2f`
- payment sent by this check: `false`

## What A Buyer Gets After Payment

After a buyer-owned x402 payment, the endpoint returns a recovery pack that tells the buyer which request to retry, which headers to preserve, which receipt fields prove success, and when to stop instead of sending another payment.

The most important paid fields are:

- `buyerSupportPacket`: a copy-paste issue summary with the route, method, observed status, expected amount, expected `payTo`, expected network, and evidence to attach.
- `recoveryRunbook`: five buyer-owned steps: collect fresh quote, select payment requirement, create `X-PAYMENT` locally, retry same request, and verify receipt evidence.
- `repeatPurchaseContract`: the reuse rule. Buy again when the target route, amount, network, `payTo`, facilitator, wallet client, verify result, settle result, or payment-response evidence changes.
