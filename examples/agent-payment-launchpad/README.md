# Agent Payment Launchpad

This example turns the scattered x402 first-purchase assets into one buyer-side quote gate.

It checks three routes that map to current x402 demand:

- `wallet-signing-safety-pack` for agent wallets that need signing and approval safety before a real payment.
- `x402-mcp-integration-kit` for MCP clients and tool builders that need copy-paste x402 integration payloads.
- `x402-seller-mini-check` for x402 sellers that need the lowest-friction merchant-readiness check.

The script is quote-only. It does not use a private key, does not sign, does not register, does not do KYC, and does not send a payment.

## Run

```bash
node examples/agent-payment-launchpad/agent-payment-launchpad.mjs
```

Optional policy overrides:

```bash
EXPECTED_NETWORK=eip155:8453 MAX_FIRST_PURCHASE_USD=0.02 node examples/agent-payment-launchpad/agent-payment-launchpad.mjs
```

## What It Checks

- Loads the live Agent Payment Safety Control Plane.
- Loads the live Agent Payment Control Plane.
- Quotes each paid URL without `X-PAYMENT`.
- Verifies HTTP `402`, amount, network, and `payTo`.
- Keeps every first purchase under the local spend cap.

## After A Real Buyer Pays

A buyer-owned x402 client should capture:

- paid JSON result
- `x-x402-receipt-id`
- `x-x402-receipt-url`
- Base USDC settlement evidence to `0x1f0130669ca6fd02e025a984cc038f139df19a2f`

Quote-only runs are not revenue. Only externally settled x402 payments from non-self buyers count as revenue.
