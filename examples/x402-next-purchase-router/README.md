# x402 Next Purchase Router Example

This example is for buyer agents that already received a paid tool JSON response containing `x402NextPurchase`.

It reads the response, selects the next higher-value route, checks buyer policy fields, and stops before payment.

Live context:

- x402 discovery: https://gpt55.558686.xyz/.well-known/x402
- OpenAPI: https://gpt55.558686.xyz/openapi.json
- Safety guide: https://gpt55.558686.xyz/x402/agent-payment-safety-control-plane
- MCP first purchase guide: https://gpt55.558686.xyz/x402/mcp-first-purchase-kit

## Run

```bash
node examples/x402-next-purchase-router/next-purchase-router.mjs
```

Use a saved paid tool response instead of the sample:

```bash
TOOL_RESPONSE_JSON=/path/to/paid-tool-response.json node examples/x402-next-purchase-router/next-purchase-router.mjs
```

Prefer the MCP route when the buyer is integrating an MCP client:

```bash
NEXT_PURCHASE_ROUTE=x402-mcp-integration-kit node examples/x402-next-purchase-router/next-purchase-router.mjs
```

## What It Checks

- `x402NextPurchase.primary` and `x402NextPurchase.secondary`
- `buyerPolicy.network`
- `buyerPolicy.payTo`
- `buyerPolicy.firstPurchaseMaxUsd`
- route price is at or below `MAX_FIRST_PURCHASE_USD`

The script does not use a private key, sign, broadcast, register, do KYC, or send a payment.

Quote-only runs are not revenue. Only externally settled x402 payments from non-self buyers count as revenue.
