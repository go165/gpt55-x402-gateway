# Agent Payment Approval Pack

quote-only buyer check for the Agent Payment Approval Pack.

This example does not use a private key, does not sign, does not pay, and does not require account registration or KYC. It loads the live product JSON, sends a sample approval-pack request, reads the HTTP 402 quote, and verifies amount, network, asset, and `payTo`.

## Run

```bash
npm run approval-pack:quote
```

Expected result:

- `paymentSent` is `false`
- `safeToConsiderPayment` is `true` when the quote matches policy
- quoted amount is `12000` atomic USDC (`$0.012`)
- paid result is expected to include `approvalPack`, `budgetApproval`, `securityReview`, `receiptEvidencePolicy`, `mcpApprovalGateConfig`, `flowiseApprovalGateConfig`, `procurementSummary`, `riskAcceptanceMemo`, `repeatApprovalContract`, and `buyerCopyPasteChecklist`

## What A Buyer Gets After Payment

After a buyer-owned x402 payment, the paid endpoint returns a team approval pack:

- `approvalPack`: the core approval object with service URL, spend caps, expected `payTo`, network, asset, and controls
- `budgetApproval`: per-call, daily, and monthly limits plus renewal triggers
- `securityReview`: stop conditions and checks required before money moves
- `receiptEvidencePolicy`: receipt headers and binding rules to store after payment
- `mcpApprovalGateConfig`: copyable MCP approval gate config
- `flowiseApprovalGateConfig`: copyable Flowise approval gate config
- `procurementSummary`: paid-per-call procurement summary for budget owners
- `repeatApprovalContract`: when approval must be refreshed before the next payment

Real payment is intentionally outside this example. Use a buyer-owned x402 client only after the quote matches the policy and the buyer intentionally enables payment.
