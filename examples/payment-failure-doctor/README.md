# x402 Payment Failure Doctor

quote-only buyer and seller check for the x402 Payment Failure Doctor.

This example does not use a private key, does not sign, does not pay, and does not require account registration or KYC. It sends a sample failed checkout diagnosis, reads the live HTTP 402 quote, and verifies amount, network, asset, and `payTo`.

## Run

```bash
npm run payment-failure:quote
```

Expected result:

- `paymentSent` is `false`
- `safeToConsiderPayment` is `true` when the quote matches policy
- quoted amount is `6000` atomic USDC (`$0.006`)
- paid result is expected to include `paymentRecoveryPack`, `quoteOnlyCurl`, `sameRequestRetryTemplate`, `officialClientRecipe`, `firstPaymentClientRecipe`, `facilitatorRecovery`, `receiptEvidenceRequired`, and `stopConditions`

## What A Buyer Gets After Payment

After a buyer-owned x402 payment, the paid endpoint returns a recovery pack for a failed quote-to-payment path:

- `paymentRecoveryPack`: one buyer-owned retry plan for the same request
- `quoteOnlyCurl`: the no-payment quote check that should be run first
- `sameRequestRetryTemplate`: the request shape to retry after adding `X-PAYMENT`
- `officialClientRecipe`: the official-client path for x402-compatible buyers
- `firstPaymentClientRecipe`: the repository client path for buyers who want a copy-paste first payment flow
- `facilitatorRecovery`: what to check when verify or settle failed
- `receiptEvidenceRequired`: receipt headers and fields to save after payment
- `stopConditions`: when not to pay again

Real payment is intentionally outside this example. Use a buyer-owned x402 client only after the quote matches the policy and the buyer intentionally enables payment.
