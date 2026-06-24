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
- each sampled route quotes `10000` atomic USDC (`$0.01`)
- network is `eip155:8453`
- payTo is `0x1f0130669ca6fd02e025a984cc038f139df19a2f`

The paid results are intended for repeat DeFi decisions: MEV protection, slippage, bridge route freshness, approval risk, lending liquidation, LP impermanent loss, cross-DEX arbitrage, perps funding, and fresh markets. Re-run before each material route, token, amount, wallet, bridge, DEX, collateral, gas, or market-state change.

Only externally settled x402 payments from non-self buyers count as revenue. Running this quote-only example is not revenue.

