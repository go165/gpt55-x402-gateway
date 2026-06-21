# x402 Agent Payment Control Plane Example

This example helps a buyer-side agent, MCP client, or wallet policy engine inspect the live control plane and quote a paid route before any payment.

Live assets:

- Control plane: https://gpt55.558686.xyz/x402/agent-payment-control-plane
- Control plane JSON: https://gpt55.558686.xyz/x402/agent-payment-control-plane.json
- First payment client: https://gpt55.558686.xyz/x402/first-payment-client
- x402 discovery: https://gpt55.558686.xyz/.well-known/x402

## Run

```bash
node check-agent-payment-control-plane.mjs
```

Optional route override:

```bash
ROUTE_ID=mcp-integration-kit node check-agent-payment-control-plane.mjs
```

The script loads public JSON and requests an unauthenticated HTTP 402 quote. It does not use a private key, sign, pay, broadcast, register, or do KYC.

## Expected Result

- `paymentSent: false`
- `safeToConsiderPayment: true`
- `expectedNetwork: "eip155:8453"`
- `expectedPayTo: "0x1f0130669ca6fd02e025a984cc038f139df19a2f"`

Only externally settled x402 payments from non-self buyers count as revenue. Running this quote-only example is not revenue.
