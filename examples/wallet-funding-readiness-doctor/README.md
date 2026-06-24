# x402 Wallet Funding Readiness Doctor

quote-only buyer check for the x402 Wallet Funding Readiness Doctor.

This example does not use a private key, does not sign, does not pay, and does not require account registration or KYC. It loads the live product JSON, sends a sample wallet-funding readiness request, reads the HTTP 402 quote, and verifies amount, network, asset, and `payTo`.

## Run

```bash
npm run wallet-funding:quote
```

Expected result:

- `paymentSent` is `false`
- `safeToConsiderPayment` is `true` when the quote matches policy
- quoted amount is `6000` atomic USDC (`$0.006`)
- paid result is expected to include `decision`, `readinessScore`, `walletChecks`, `quoteChecks`, `fundingChecks`, `paymentHeaderReadiness`, `officialClientHandoff`, `sameRequestRetry`, `mcpGuardConfig`, `flowiseGuardConfig`, and `repeatPurchaseContract`

## What A Buyer Gets After Payment

After a buyer-owned x402 payment, the paid endpoint returns a balance-to-payment-header readiness pack:

- `paymentHeaderReadiness`: whether the buyer can create `X-PAYMENT`, which response headers to store, and whether same-request retry is supported
- `officialClientHandoff`: the official x402 client package family, install command, and requirement-selection rule
- `sameRequestRetry`: the exact quote-only curl and retry template with `X-PAYMENT` added
- `mcpGuardConfig`: a machine-readable guard for MCP payment creation
- `flowiseGuardConfig`: a Flowise guard shape for blocking or retrying payment creation
- `repeatPurchaseContract`: when the diagnosis expires, such as a new wallet, endpoint, amount, `payTo`, network, spend cap, or payment client

Real payment is intentionally outside this example. Use a buyer-owned x402 client only after the quote matches the policy and the buyer intentionally enables payment.
