# x402 Agent Payment Safety Control Plane Example

This example is for buyer-side agents, wallet policy engines, and MCP clients that need a safe first x402 purchase path.

Live assets:

- Safety control plane: https://gpt55.558686.xyz/x402/agent-payment-safety-control-plane
- Safety control plane JSON: https://gpt55.558686.xyz/x402/agent-payment-safety-control-plane.json
- First payment client: https://gpt55.558686.xyz/x402/first-payment-client
- Policy manifest: https://gpt55.558686.xyz/x402/agent-payment-policy-manifest.json
- x402 discovery: https://gpt55.558686.xyz/.well-known/x402

## Run

```bash
node check-agent-payment-safety-control-plane.mjs
```

Optional route:

```bash
ROUTE_ID=x402-mcp-integration-kit node check-agent-payment-safety-control-plane.mjs
```

The script loads public JSON, fetches a live HTTP 402 quote, checks amount/network/payTo/spend cap, and exits before payment.

It does not use a private key, sign, pay, broadcast, register, or do KYC.

## Expected Result

- `paymentSent: false`
- `safeToConsiderPayment: true`
- `expectedNetwork: "eip155:8453"`
- `expectedPayTo: "0x1f0130669ca6fd02e025a984cc038f139df19a2f"`
- `maxFirstPurchaseUsdc: 0.02`

Quote-only runs are not revenue. Only externally settled x402 payments from non-self buyers count as revenue.
