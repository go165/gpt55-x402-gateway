---
title: x402 Client Compatibility Adapter
description: Official-client-compatible quote-to-payment adapter for x402 buyers, MCP clients, and wallet agents.
---

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  "name": "x402 Client Compatibility Adapter",
  "codeRepository": "https://github.com/go165/gpt55-x402-gateway",
  "programmingLanguage": "JavaScript",
  "runtimePlatform": "Node.js",
  "description": "Quote-only x402 buyer compatibility adapter for official x402 clients, first-payment clients, MCP runtimes, and wallet agents that need requirement selection, X-PAYMENT same-request retry, header compatibility, and receipt evidence.",
  "keywords": "x402 client compatibility, official x402 client, X-PAYMENT, same request retry, payment header, receipt evidence, Base USDC, agent payments, MCP payments",
  "offers": [
    { "@type": "Offer", "name": "x402-client-compatibility-adapter", "price": "0.006", "priceCurrency": "USD", "url": "https://gpt55.558686.xyz/v1/tools/x402-client-compatibility-adapter" }
  ]
}
</script>

# x402 Client Compatibility Adapter

Use this when a buyer, MCP client, or wallet agent sees a live HTTP `402` quote but is unsure how to turn that quote into a correct official x402 client payment retry.

The paid result returns:

- `compatibilityDecision`
- `officialClientAdapter`
- `firstPaymentClientAdapter`
- `headerCompatibilityMap`
- `sameRequestRetry`
- `receiptRequirements`
- `stopConditions`
- `privateKeySentToService: false`

## Copy-Paste Check

```bash
git clone https://github.com/go165/gpt55-x402-gateway
cd gpt55-x402-gateway
npm run client-compat:quote
```

The checker sends no payment. It asks the live endpoint for a quote, then verifies amount, network, asset, and `payTo` before any buyer-owned x402 client pays.

Expected quote:

- amount: `6000` atomic USDC (`$0.006`)
- network: `eip155:8453`
- asset: Base USDC at `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`
- payTo: `0x1f0130669ca6fd02e025a984cc038f139df19a2f`
- payment sent by this check: `false`

## What A Buyer Gets After Payment

After a buyer-owned x402 payment, the endpoint returns an adapter pack that tells the buyer which requirement to select, which header to send, which request shape must stay unchanged, and which receipt headers prove success.

Buy again when the paid route, method, body shape, client runtime, facilitator, max spend rule, network, or `payTo` changes.
