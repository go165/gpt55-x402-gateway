# x402 First Payment Client

This example shows the final buyer step after quote checks: how a real buyer can use their own wallet-capable x402 client to pay one low-cost route and capture receipt evidence.

Default mode is quote-only. It does not sign, pay, broadcast, register, or use KYC.

## Quote-only

```bash
node examples/x402-first-payment-client/first-payment-client.mjs
```

## Real payment mode

Real payment is opt-in and must be run by the buyer with their own wallet.

```bash
cd examples/x402-first-payment-client
cp .env.example .env
# edit .env with the buyer-owned private key and target route
PAY_REAL_X402=1 EVM_PRIVATE_KEY=0x... node first-payment-client.mjs
```

The script refuses to pay unless:

- `PAY_REAL_X402=1`
- `EVM_PRIVATE_KEY` is present
- the live quote is HTTP `402`
- `amount`, `network`, and `payTo` match the policy
- the quote is within `MAX_USDC`

Recommended first route:

- `wallet-signing-safety-pack`
- price: `$0.018`
- amount: `18000` atomic USDC
- network: `eip155:8453`
- payTo: `0x1f0130669ca6fd02e025a984cc038f139df19a2f`

Wallet signing safety pack route:

```bash
ROUTE_ID=wallet-signing-safety-pack MAX_USDC=0.02 node first-payment-client.mjs
```

MCP first-purchase route:

```bash
ROUTE_ID=mcp-integration-kit node first-payment-client.mjs
```

Router-supported first-purchase routes:

```bash
ROUTE_ID=mcp-integration-kit node first-payment-client.mjs
ROUTE_ID=wallet-signing-safety-pack MAX_USDC=0.02 node first-payment-client.mjs
ROUTE_ID=buyer-prepay-risk-score node first-payment-client.mjs
ROUTE_ID=wallet-signing-risk node first-payment-client.mjs
ROUTE_ID=seller-mini-check node first-payment-client.mjs
```

Quote-only runs are not revenue. Only a non-self buyer's settled x402 payment counts as external revenue.
