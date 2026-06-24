# Wallet Runtime Spend Guard

Quote-only buyer check for the x402 Wallet Runtime Spend Guard.

This example does not use a private key, does not sign, does not pay, and does not require account registration or KYC. It loads the live product JSON, sends a sample wallet-runtime spend request, reads the HTTP 402 quote, and verifies amount, network, asset, and `payTo`.

## Run

```bash
npm run wallet-runtime:quote
```

Expected result:

- `paymentSent` is `false`
- `safeToConsiderPayment` is `true` when the quote matches policy
- quoted amount is `12000` atomic USDC (`$0.012`)
- paid result is expected to include `decision`, `budgetStatus`, `denyReasons`, `anomalyFlags`, `nextPaymentPolicy`, `spendLedgerEntry`, `runtimePolicyPackage`, `mcpGuardConfig`, `mcpGuardConfigJson`, `flowiseGuardConfig`, `flowiseGuardSnippet`, `auditLogSchema`, `buyerCopyPasteSteps`, and `runtimeGuardSnippet`

The v2 paid result is meant to be copied into a buyer-owned runtime: `runtimePolicyPackage` contains the decision, spend caps, expected `payTo` / network / asset, MCP guard JSON, Flowise snippet, and audit log schema. The example only verifies the quote and expected result shape; it never pays.

Real payment is intentionally outside this example. Use a buyer-owned x402 client only after the quote matches the policy and the buyer intentionally enables payment.
