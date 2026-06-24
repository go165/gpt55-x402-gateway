# Agent Payment Policy Compiler

quote-only buyer check for the x402 Agent Payment Policy Compiler.

This example does not use a private key, does not sign, does not pay, and does not require account registration or KYC. It loads the live product JSON, sends a sample policy request, reads the HTTP 402 quote, and verifies amount, network, asset, and `payTo`.

## Run

```bash
npm run policy-compiler:quote
```

Expected result:

- `paymentSent` is `false`
- `safeToConsiderPayment` is `true` when the quote matches policy
- quoted amount is `12000` atomic USDC (`$0.012`)
- paid result is expected to include `policyJson`, `mcpGuardConfig`, `flowiseGuardConfig`, `x402PaymentChecklist`, `denyExamples`, and `auditLogSchema`

## What A Buyer Gets After Payment

After a buyer-owned x402 payment, the paid endpoint returns a compiled policy pack for agents, MCP clients, Flowise nodes, and wallet runtimes:

- `policyJson`: route allowlist, spend caps, expected network, expected asset, and trusted `payTo`
- `mcpGuardConfig`: fail-closed guard settings for paid MCP tool use
- `flowiseGuardConfig`: Flowise node configuration for quote-before-pay checks
- `x402PaymentChecklist`: exact pre-payment and post-payment checks
- `denyExamples`: sample cases that should stop payment
- `auditLogSchema`: fields to record for receipt and incident review

Real payment is intentionally outside this example. Use a buyer-owned x402 client only after the quote matches the policy.
