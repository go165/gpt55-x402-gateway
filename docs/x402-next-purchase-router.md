---
title: x402 Next Purchase Router
description: Copy-paste buyer-side router for reading x402NextPurchase from a paid tool result and choosing the next high-value route.
---

# x402 Next Purchase Router

This page is for buyer agents that have already completed a low-cost x402 tool payment and received a JSON response with `x402NextPurchase`.

The router keeps the next step buyer-owned and quote-first:

- read `x402NextPurchase`
- choose `wallet-signing-safety-pack` or `x402-mcp-integration-kit`
- enforce Base network, payTo, and a 0.02 USDC first-purchase cap
- stop before payment

## Copy-Paste Run

```bash
node examples/x402-next-purchase-router/next-purchase-router.mjs
```

Use a saved paid tool response:

```bash
TOOL_RESPONSE_JSON=/path/to/paid-tool-response.json node examples/x402-next-purchase-router/next-purchase-router.mjs
```

The example does not use a private key, sign, broadcast, register, do KYC, or send a payment.

Quote-only runs are not revenue. Only externally settled x402 payments from non-self buyers count as revenue.

## Live Assets

- Example: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/x402-next-purchase-router
- OpenAPI: https://gpt55.558686.xyz/openapi.json
- x402 discovery: https://gpt55.558686.xyz/.well-known/x402
- Safety control plane: https://gpt55.558686.xyz/x402/agent-payment-safety-control-plane
