---
title: x402 Buyer Client Adapter Pack
description: Buyer-owned quote-to-X-PAYMENT adapter pack for x402 clients, MCP tools, Flowise nodes, and wallet agents.
---

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  "name": "x402 Buyer Client Adapter Pack",
  "codeRepository": "https://github.com/go165/gpt55-x402-gateway",
  "programmingLanguage": "JavaScript",
  "runtimePlatform": "Node.js",
  "description": "Buyer-owned x402 client adapter pack that turns a live HTTP 402 quote into quote validation policy, Node fetch client, Python outline, MCP wrapper config, same-request retry checklist, receipt capture policy, and stop conditions without sending private keys to the seller service.",
  "keywords": "x402 buyer client adapter, X-PAYMENT, quote to payment, payment header, official x402 client, MCP paid tools, Flowise payment node, receipt evidence, Base USDC",
  "offers": [
    { "@type": "Offer", "name": "x402-buyer-client-adapter-pack", "price": "0.012", "priceCurrency": "USD", "url": "https://gpt55.558686.xyz/v1/tools/x402-buyer-client-adapter-pack" }
  ]
}
</script>

# x402 Buyer Client Adapter Pack

Use this when a buyer, MCP client, Flowise node, or wallet agent can fetch a live HTTP `402` quote but still does not know how to create a valid `X-PAYMENT` retry in a buyer-owned runtime.

The paid result returns:

- `quoteValidationPolicy`
- `environmentContract`
- `nodeFetchClient`
- `pythonHttpxOutline`
- `mcpWrapperConfig`
- `sameRequestRetryChecklist`
- `receiptCapturePolicy`
- `failureStopConditions`
- `privateKeySentToService: false`
- `paymentSentByThisService: false`

## Copy-Paste Check

```bash
git clone https://github.com/go165/gpt55-x402-gateway
cd gpt55-x402-gateway
npm run buyer-client-adapter:quote
```

The checker sends no payment. It reads the public product JSON, asks the live endpoint for a quote, then verifies amount, network, asset, and `payTo` before any buyer-owned x402 client pays.

Expected quote:

- amount: `12000` atomic USDC (`$0.012`)
- network: `eip155:8453`
- asset: Base USDC at `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`
- payTo: `0x1f0130669ca6fd02e025a984cc038f139df19a2f`
- payment sent by this check: `false`

## What A Buyer Gets After Payment

After a buyer-owned x402 payment, the endpoint returns an adapter pack for the exact route, method, body shape, wallet runtime, amount cap, `payTo`, network, and receipt policy.

Buy again when the paid route, request method, body shape, wallet runtime, MCP wrapper, `payTo`, network, amount cap, budget, or receipt policy changes.
