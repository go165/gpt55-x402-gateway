# x402 Seller Price Ladder Optimizer

Deterministic seller-side pricing tool for x402 services.

This example does not use a private key, does not sign, does not pay, and does not require account registration or KYC. It reads a live HTTP 402 quote for the optimizer endpoint, verifies amount, network, asset, and `payTo`, then exits before payment.

## Run

```bash
npm run seller-price-ladder:quote
```

Expected result:

- `paymentSent` is `false`
- `safeToConsiderPayment` is `true` when the quote matches policy
- quoted amount is `4900000` atomic USDC (`$4.90`)
- paid result is expected to include `routePriceLadder`, `abTestPlan`, `upgradePath`, `rollbackRules`, `copyPasteSnippet`, and `purchaseResultCard`

## What A Seller Gets After Payment

After a seller-owned x402 payment, the paid endpoint returns a deterministic pricing pack:

- `routePriceLadder`: current route prices, upgrade anchors, and floor/ceiling bands
- `abTestPlan`: deterministic A/B steps for quote-to-settle conversion
- `upgradePath`: when to move from canary to higher-value routes
- `rollbackRules`: when to revert a price change
- `copyPasteSnippet`: the exact JSON/markdown snippet to paste into promotion surfaces
- `purchaseResultCard`: a compact summary of the recommended pricing action

No LLM is required for the paid result. The point is to turn current route evidence into a direct price ladder and next-action plan.
