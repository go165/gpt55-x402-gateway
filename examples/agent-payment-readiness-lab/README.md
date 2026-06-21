# x402 Agent Payment Readiness Lab Example

This example helps agent buyers, MCP clients, wallet policy engines, and x402 sellers inspect the live first-purchase routes before paying.

Live assets:

- Lab page: https://gpt55.558686.xyz/x402/agent-payment-readiness-lab
- Lab JSON: https://gpt55.558686.xyz/x402/agent-payment-readiness-lab.json
- x402 discovery: https://gpt55.558686.xyz/.well-known/x402
- Live prices: https://gpt55.558686.xyz/x402/live-prices.json

## Run

```bash
node check-agent-payment-readiness.mjs
```

The script fetches the lab JSON and requests unauthenticated HTTP 402 quotes for each first-purchase route. It does not use private keys, sign, pay, broadcast, register, or do KYC.

## Expected Policy Result

- `paymentSent: false`
- `expectedNetwork: "eip155:8453"`
- `expectedPayTo: "0x1f0130669ca6fd02e025a984cc038f139df19a2f"`
- `firstPurchaseCapUsd: 0.01`

Only externally settled x402 payments from non-self buyers count as revenue. Running this quote-only example is not revenue.
