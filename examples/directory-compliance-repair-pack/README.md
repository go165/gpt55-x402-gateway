# x402 Directory Compliance Repair Pack

Quote-only seller compliance check for the x402 Directory Compliance Repair Pack.

This example does not use a private key, does not sign, does not pay, and does not require account registration or KYC. It reads the live HTTP 402 quote for the directory repair endpoint and verifies amount, network, asset, and `payTo`.

## Run

```bash
npm run directory-repair:quote
```

Expected result:

- `paymentSent` is `false`
- `safeToConsiderPayment` is `true` when the quote matches policy
- quoted amount is `12000` atomic USDC (`$0.012`)
- paid result is expected to include `status`, `complianceScore`, `checks`, `blockers`, `repairActions`, `metadataPatch`, `checkoutSourceClassifier`, `sourceQualitySummary`, `trafficActionPlan`, `directorySubmissionCopy`, and `retestPlan`

## What A Seller Gets After Payment

After a seller-owned x402 payment, the paid endpoint returns:

- `status`: whether the listing is ready for retest
- `complianceScore`: compact score for directory readiness
- `blockers`: metadata problems that can break grading or buyer trust
- `repairActions`: exact fixes by surface
- `metadataPatch`: copyable title, description, tags, canonical URLs, and payment terms
- `checkoutSourceClassifier`: separates `likelyBuyer`, `monitorOrIndexer`, `internalOrSelf`, and `paymentHeaderSources` traffic
- `sourceQualitySummary`: compact quote-to-payment-header and payment-header-to-settle rates
- `trafficActionPlan`: next actions for `quote-heavy-settle-light`, monitor-dominated, or payment-started settle failures
- `directorySubmissionCopy`: buyer-facing listing copy
- `retestPlan`: steps to verify discovery, pricing, OpenAPI, Pages, GitHub, and quote-only behavior

Real payment is intentionally outside this example. Use a seller-owned x402 client only after the quote matches the policy and the seller intentionally enables payment.
