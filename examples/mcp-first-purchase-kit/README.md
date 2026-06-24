# x402 MCP First Purchase Kit Example

This example is for MCP clients, agent runtimes, Flowise builders, and tool routers that want to evaluate the live x402 MCP integration kit before paying.

Live assets:

- Product page: https://gpt55.558686.xyz/x402/mcp-first-purchase-kit
- Machine JSON: https://gpt55.558686.xyz/x402/mcp-first-purchase-kit.json
- Paid endpoint: https://gpt55.558686.xyz/v1/tools/x402-mcp-integration-kit
- Live prices: https://gpt55.558686.xyz/x402/live-prices.json

## Run

```bash
node check-mcp-first-purchase.mjs
```

The script only fetches public JSON and an unauthenticated HTTP 402 quote. It does not use private keys, sign, pay, broadcast, register, or do KYC.

## Expected Policy Result

- `safeToConsiderPayment: true`
- `amountAtomic: "6000"`
- `priceUsd: 0.006`
- `network: "eip155:8453"`
- `payTo: "0x1f0130669ca6fd02e025a984cc038f139df19a2f"`

## What A Paid Buyer Gets

The paid MCP integration kit is meant to be copied into an agent or MCP client setup. A successful paid response is expected to include:

- remote MCP URL and service metadata
- x402 discovery, pricing, and OpenAPI links
- quote test commands for buyer-owned clients
- `mcpRuntimeInstallPlan` for remote MCP URL, `/mcp/config`, `/server.json`, and client config shape
- `mcpPaidToolOnboardingPackage` that bundles the fields needed to wire a paid MCP tool after purchase
- `claudeDesktopConfigJson` for copy-paste remote MCP client setup
- `x402PaymentClientHandoff` for the quote-first, retry-same-request, `X-PAYMENT` flow
- `spendPolicy` so the buyer runtime can reject wrong amount, network, or `payTo`
- `receiptGateConfig` for storing receipt evidence with the paid result
- `firstPaidCallRunbook` for the first real paid MCP call from quote to receipt
- `buyerMcpExecutionContract` for quote-before-tool-call, spend cap, expected payTo/network, and "x402 payment header, not API key"
- `receiptGate` for required `x-x402-receipt-id` and `x-x402-receipt-url` after payment
- spend cap and payTo verification guidance
- integration checklist for MCP clients, Flowise builders, and agent runtimes

See [`paid-result-shape.json`](paid-result-shape.json) for the fields a buyer can expect before deciding whether to pay.

## Buyer-owned Payment Path

After this quote-only check passes, a buyer can use the shared first-payment client in quote-only mode:

```bash
ROUTE_ID=mcp-integration-kit node ../x402-first-payment-client/first-payment-client.mjs
```

Real payment remains opt-in and must run only from a buyer-owned wallet environment:

```bash
PAY_REAL_X402=1 ROUTE_ID=mcp-integration-kit EVM_PRIVATE_KEY=0x... node ../x402-first-payment-client/first-payment-client.mjs
```

Only an externally settled x402 payment from a non-self buyer counts as revenue. Running this quote-only example is not revenue.
