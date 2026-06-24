# Agent Spend Recurrence Guard

quote-only buyer check for the x402 Agent Spend Recurrence Guard.

This example does not use a private key, does not sign, does not pay, and does not require account registration or KYC. It loads the live product JSON, sends a sample recurrence-guard request, reads the HTTP 402 quote, and verifies amount, network, asset, and `payTo`.

## Run

```bash
npm run spend-guard:quote
```

Expected result:

- `paymentSent` is `false`
- `safeToConsiderPayment` is `true` when the quote matches policy
- quoted amount is `12000` atomic USDC (`$0.012`)
- paid result is expected to include `decision`, `budgetStatus`, `denyReasons`, `anomalyFlags`, `nextPaymentPolicy`, `spendLedgerEntry`, `mcpGuardConfig`, `flowiseGuardConfig`, and `runtimeGuardSnippet`

## What A Buyer Gets After Payment

After a buyer-owned x402 payment, the paid endpoint returns a recurrence guard for autonomous spend:

- `decision`: `allow`, `manual_review`, or `deny`
- `budgetStatus`: whether the next spend is within caps, near limit, or blocked
- `denyReasons`: hard blockers such as budget cap, payTo mismatch, network mismatch, or too many failures
- `anomalyFlags`: soft warnings such as missing receipt evidence or manual approval required
- `nextPaymentPolicy`: machine-readable rule for the next payment attempt
- `spendLedgerEntry`: subscriptionless audit entry for the attempted spend
- `mcpGuardConfig` and `flowiseGuardConfig`: fail-closed runtime guard configuration
- `runtimeGuardSnippet`: copy-paste check for buyer-owned agents

Real payment is intentionally outside this example. Use a buyer-owned x402 client only after the quote matches the policy and the buyer intentionally enables payment.
