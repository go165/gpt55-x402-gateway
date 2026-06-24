# x402 Client Compatibility Adapter

Quote-only buyer compatibility check for the x402 Client Compatibility Adapter.

This example does not use a private key, does not sign, does not pay, and does not require account registration or KYC. It reads the live HTTP 402 quote for the adapter endpoint and verifies amount, network, asset, and `payTo`.

## Run

```bash
npm run client-compat:quote
```

Expected result:

- `paymentSent` is `false`
- `safeToConsiderPayment` is `true` when the quote matches policy
- quoted amount is `6000` atomic USDC (`$0.006`)
- paid result is expected to include `compatibilityDecision`, `officialClientAdapter`, `firstPaymentClientAdapter`, `headerCompatibilityMap`, `sameRequestRetry`, `receiptRequirements`, and `stopConditions`

## What A Buyer Gets After Payment

After a buyer-owned x402 payment, the paid endpoint returns a compatibility adapter for a specific quote-to-payment path:

- `compatibilityDecision`: whether the quote can be retried with payment
- `officialClientAdapter`: package family, selector policy, and code snippet for official x402 clients
- `firstPaymentClientAdapter`: repository first-payment command shape
- `headerCompatibilityMap`: quote, payment, and receipt headers to understand
- `sameRequestRetry`: the exact rule for retrying with `X-PAYMENT`
- `receiptRequirements`: receipt headers and verifier URL
- `stopConditions`: when not to pay or retry again

Real payment is intentionally outside this example. Use a buyer-owned x402 client only after the quote matches the policy and the buyer intentionally enables payment.
