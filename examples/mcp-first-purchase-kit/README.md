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

Only an externally settled x402 payment from a non-self buyer counts as revenue. Running this quote-only example is not revenue.
