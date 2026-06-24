# GPT55 x402 DeFi Agent Gateway Example

Quote-only buyer check for the DeFi Agent Gateway.

This example does not use a private key, does not sign, does not pay, does not broadcast DeFi transactions, and does not require account registration or KYC. It loads the live gateway JSON, quotes several recommended DeFi risk routes, and verifies amount, network, asset, and `payTo`.

## Run

```bash
npm run defi-gateway:quote
```

Expected result:

- `paymentSent` is `false`
- `safeToConsiderPayment` is `true` when all sampled quotes match policy
- `firstPurchaseHandoff.id` is `mev-protection-scanner`
- each sampled route quotes `10000` atomic USDC (`$0.01`)
- network is `eip155:8453`
- payTo is `0x1f0130669ca6fd02e025a984cc038f139df19a2f`

## First purchase handoff

Use `mev-protection-scanner` as the first paid DeFi check. Before paying, the buyer or agent should confirm the quoted `amount`, `network`, `asset`, and `payTo` match the gateway JSON. After payment, expect `output`, `usage`, `paidExperienceSummary`, `purchaseResultCard`, `buyerActionChecklist`, `x402NextPurchase`, and `repeatPurchaseContract`.

If payment fails, run the public recovery pages first:

- wallet funding readiness: `https://gpt55.558686.xyz/x402/wallet-funding-readiness-doctor`
- payment failure doctor: `https://gpt55.558686.xyz/x402/payment-failure-doctor`

The paid results are intended for repeat DeFi decisions: MEV protection, slippage, bridge route freshness, approval risk, lending liquidation, LP impermanent loss, cross-DEX arbitrage, perps funding, and fresh markets. Re-run before each material route, token, amount, wallet, bridge, DEX, collateral, gas, or market-state change.

Only externally settled x402 payments from non-self buyers count as revenue. Running this quote-only example is not revenue.
