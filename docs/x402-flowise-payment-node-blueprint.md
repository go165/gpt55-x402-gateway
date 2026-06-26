---
title: x402 Flowise Payment Node Blueprint
description: Premium Flowise blueprint for quote-first x402 payment nodes with credential boundaries and receipt persistence.
---

# x402 Flowise Payment Node Blueprint

Use this when a Flowise builder needs a paid x402 request node that quotes first, validates payTo/network/amount, creates payment only in the buyer runtime, retries the same request, and captures receipt evidence.

## Live Assets

- Product page: https://gpt55.558686.xyz/x402/flowise-payment-node-blueprint
- Product JSON: https://gpt55.558686.xyz/x402/flowise-payment-node-blueprint.json
- Paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-flowise-payment-node-blueprint
- x402 discovery: https://gpt55.558686.xyz/.well-known/x402
- Pricing: https://gpt55.558686.xyz/pricing.json

## Paid Result

The paid result returns `flowiseNodeSpec`, `credentialBoundaryPolicy`, `testHarnessPlan`, `nodeIoContract`, and `receiptPersistenceSchema`.

## Quote-first Policy

- price: `$16.90`
- amount: `16900000` atomic USDC
- network: `eip155:8453`
- payTo: `0x1f0130669ca6fd02e025a984cc038f139df19a2f`

Do not send private keys, seed phrases, wallet passwords, exchange credentials, or custody secrets to the service.
