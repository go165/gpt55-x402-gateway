# x402 First Purchase Router

Use this when you know the buyer intent but do not know which paid x402 route to try first.

Default mode is quote-only. It does not pay, sign, broadcast, register, use KYC, or require a private key.

## Run

```bash
node examples/first-purchase-router/check-first-purchase-router.mjs
```

Optional:

```bash
ROUTE_ID=mcp-integration-kit node examples/first-purchase-router/check-first-purchase-router.mjs
ROUTE_ID=buyer-prepay-risk-score node examples/first-purchase-router/check-first-purchase-router.mjs
```

## What It Checks

- The live unauthenticated response is HTTP `402`.
- The quote amount is within `MAX_USDC` (default `0.01`).
- The quote network is `eip155:8453`.
- The quote `payTo` matches `0x1f0130669ca6fd02e025a984cc038f139df19a2f`.
- The output includes the buyer-owned payment command, but this script does not run it.

## Live Assets

- Router page: https://gpt55.558686.xyz/x402/first-purchase-router
- Router JSON: https://gpt55.558686.xyz/x402/first-purchase-router.json
- Pages brief: https://go165.github.io/gpt55-x402-gateway/first-purchase-router.html
- First payment client: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/x402-first-payment-client
