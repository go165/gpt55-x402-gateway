# x402 Buyer Payment Policy Pack

This example shows how an agent, MCP client, wallet policy engine, or Flowise node can fetch the public buyer policy and inspect the first paid x402 quote without paying, signing, registering, using KYC, or handling a private key.

Primary assets:

- Policy page: `https://gpt55.558686.xyz/x402/buyer-payment-policy-pack`
- Policy JSON: `https://gpt55.558686.xyz/x402/buyer-payment-policy-pack.json`
- First paid decision endpoint: `https://gpt55.558686.xyz/v1/tools/x402-buyer-prepay-risk-score`
- Expected network: `eip155:8453`
- Expected payTo: `0x1f0130669ca6fd02e025a984cc038f139df19a2f`
- Expected first quote amount: `6000` atomic USDC (`$0.006`)

Run:

```bash
node examples/buyer-payment-policy-pack/check-first-quote.mjs
```

What it does:

1. Downloads the policy JSON.
2. Requests the first paid decision endpoint without an `X-PAYMENT` header.
3. Parses the HTTP `402` quote body/header.
4. Checks `amount`, `network`, and `payTo` against the policy.
5. Prints a buyer decision object.

If a buyer later pays the first paid decision endpoint, the paid JSON includes `buyerAgentPaymentDecision`. Agent, MCP, Flowise, and wallet runtimes can read:

- `allowPayment`
- `requireManualReview`
- `skipPayment`
- `recommendedNextAction` such as `pay_with_buyer_owned_x402_client`
- `agentPolicyInputs`
- `receiptEvidenceRequiredAfterPayment`, including `x-x402-receipt-id` and `x-x402-receipt-url`
- `buyerPaymentPolicy`, with the exact stop rules before any target payment
- `repeatPurchaseContract`, with triggers such as `new target URL`, `payTo changed`, `network changed`, `amount changed`, and `receipt missing`
- `nextBestPaidAction`, which routes `pay` decisions to `x402-agent-spend-recurrence-guard`, manual review to `wallet-signing-safety-pack`, and skip/failure cases to `x402-payment-failure-doctor`

## Paid Result Contract

After a real buyer-owned x402 payment, the high-intent paid routes return two buyer-facing fields in the paid JSON:

- `paidExperienceSummary`: a short human summary with `buyerOutcome`, `topResult`, `nextStep`, `repeatUseCase`, `repurchasePrompt`, and receipt evidence.
- `x402NextPurchase`: a machine-readable repeat-purchase router with the next quote-only command, max spend, URL, network, payTo policy, and receipt verifier.

Route-specific repeat paths are explicit: `x402-buyer-prepay-risk-score` repeats before paying any unfamiliar x402 URL, `x402-seller-mini-check` repeats after seller copy/price/tag changes, `wallet-signing-safety-pack` repeats before each new signing or approval bundle, and `x402-mcp-integration-kit` repeats for each new buyer agent or MCP runtime.

Expected output shape:

```json
{
  "ok": true,
  "safeToConsiderPayment": true,
  "paymentSent": false,
  "amountAtomic": "6000",
  "network": "eip155:8453",
  "payTo": "0x1f0130669ca6fd02e025a984cc038f139df19a2f",
  "paidResultExecutionContract": {
    "responseField": "buyerAgentPaymentDecision"
  }
}
```

This is a quote-only readiness check. It is not revenue, settlement, signing, or payment.
