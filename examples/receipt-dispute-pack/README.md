# x402 Receipt Dispute Pack

Quote-only post-payment evidence check for the x402 Receipt Dispute Pack.

This example does not use a private key, does not sign, does not pay, and does not require account registration or KYC. It reads the live HTTP 402 quote for the receipt dispute endpoint and verifies amount, network, asset, and `payTo`.

## Run

```bash
npm run receipt-dispute:quote
```

Expected result:

- `paymentSent` is `false`
- `safeToConsiderPayment` is `true` when the quote matches policy
- quoted amount is `6000` atomic USDC (`$0.006`)
- paid result is expected to include `readiness`, `evidenceScore`, `blockers`, `missingEvidence`, `auditRecord`, `disputePacket`, and `nextPaymentPolicy`

## What A Buyer Gets After Payment

After a buyer-owned x402 payment, the paid endpoint returns a receipt evidence and dispute pack for a specific paid result:

- `readiness`: whether the evidence is complete enough to trust or dispute
- `evidenceScore`: a compact score for receipt completeness
- `blockers`: missing items that make the evidence unsafe
- `missingEvidence`: fields the buyer should capture before a repeat payment
- `auditRecord`: route, status, amount, network, payTo, transaction, and receipt facts
- `disputePacket`: buyer-owned notes for refund, support, or marketplace review
- `nextPaymentPolicy`: when to allow, review, or deny the next payment

Real payment is intentionally outside this example. Use a buyer-owned x402 client only after the quote matches the policy and the buyer intentionally enables payment.
