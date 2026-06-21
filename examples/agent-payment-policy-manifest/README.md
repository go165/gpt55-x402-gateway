# Agent Payment Policy Manifest

Buyer-owned policy for agents and MCP clients before any real x402 payment.

This example is quote-only. It does not need a private key, account, KYC, or seller-side registration. It fetches live HTTP 402 quotes and checks whether the quoted amount, network, and `payTo` match the policy.

## Run

```bash
node examples/agent-payment-policy-manifest/check-agent-payment-policy.mjs
```

Expected result:

- `realPaymentSent` is `false`
- each route returns an HTTP `402` quote
- `safeToConsiderPayment` is `true` only when amount, network, and `payTo` match the manifest

## Policy

The manifest allows only these first-purchase routes:

- `wallet-signing-safety-pack`
- `mcp-integration-kit`
- `seller-mini-check`

It caps the first purchase at `0.02` USDC and requires:

- network `eip155:8453`
- asset `USDC` at `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`
- payTo `0x1f0130669ca6fd02e025a984cc038f139df19a2f`

Real payment is intentionally not implemented here. A buyer-owned x402 client should use this policy check before deciding whether to send `X-PAYMENT`.
