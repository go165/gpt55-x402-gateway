# x402 Translate First Purchase

Low-friction first-purchase example for the live GPT-5.5 x402 translate route.

Live assets:

- First purchase page: https://gpt55.558686.xyz/x402/translate-first-purchase
- First purchase JSON: https://gpt55.558686.xyz/x402/translate-first-purchase.json
- Paid translate route: https://gpt55.558686.xyz/v1/tools/translate
- Receipt verifier: https://gpt55.558686.xyz/x402/receipt-verifier

## Run Quote-Only

```bash
node examples/translate-first-purchase/translate-first-purchase.mjs
```

This fetches a live HTTP 402 quote for `/v1/tools/translate`, checks amount, network, `payTo`, and spend cap, then exits before payment.

It does not use a private key, sign, pay, broadcast, register, or do KYC.

## Why This Route

The current live revenue brief shows the latest verified external settled payment came from `/v1/tools/translate`. This example keeps that first purchase path copy-paste simple and shows how paid buyers can continue to `x402NextPurchase` wallet safety, MCP setup, and risk-gated first purchases.

The live JSON also exposes `canaryToUpgradeDecisionPack`. After the tiny translate payment succeeds, use that pack to choose exactly one next route:

- `wallet-signing-safety-pack` when the next action involves typed data, Permit2, calldata approval, spender risk, or wallet runtime policy.
- `x402-mcp-integration-kit` when the buyer needs MCP client config, Claude Desktop config, receipt gate, or spend policy.
- `x402-payment-failure-doctor` when quote, payment header, verify, settle, facilitator, payTo, network, amount, or receipt evidence is unclear.

Each upgrade route includes its quote-only command, expected paid result fields, and `repeatPurchaseTriggers` so a buyer knows when the result is stale and worth buying again.

Quote-only runs are not revenue. Only externally settled x402 payments from non-self buyers count as revenue.
