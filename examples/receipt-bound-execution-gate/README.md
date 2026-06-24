# x402 Receipt-Bound Execution Gate

Quote-only buyer check and copy-paste runtime gates for the x402 Receipt-Bound Execution Gate.

This example does not use a private key, does not sign, does not pay, and does not require account registration or KYC. It loads the live product JSON, sends a sample receipt-bound request, reads the HTTP 402 quote, and verifies amount, network, asset, and `payTo`.

## Run

```bash
npm run receipt-bound:quote
```

Expected result:

- `paymentSent` is `false`
- `safeToConsiderPayment` is `true` when the quote matches policy
- quoted amount is `12000` atomic USDC (`$0.012`)
- paid result is expected to include `receiptBinding`, `reuseDecision`, `mcpGateConfig`, `flowiseGateConfig`, `auditRecord`, and `nextPurchaseRequired`

## What A Buyer Gets After Payment

After a buyer-owned x402 payment, the paid endpoint returns a post-payment execution gate for one paid result:

- `receiptBinding`: binds receipt URL, route, amount, network, payTo, actionRef, toolCallId, and result hash
- `reuseDecision`: says whether the paid result can be reused for the current execution
- `mcpGateConfig`: copyable MCP guard config
- `flowiseGateConfig`: copyable Flowise node config
- `auditRecord`: receipt-bound audit entry for buyer logs
- `nextPurchaseRequired`: tells the buyer when this gate must be purchased again

## Runtime Gate Examples

```bash
node examples/receipt-bound-execution-gate/mcp-receipt-bound-gate.mjs
node examples/receipt-bound-execution-gate/flowise-receipt-bound-gate.mjs
```

Both scripts read `paid-result-shape.json` by default. For a real paid response, save the paid JSON to a file and run:

```bash
PAID_RESULT_JSON=/path/to/paid-result.json node examples/receipt-bound-execution-gate/mcp-receipt-bound-gate.mjs
PAID_RESULT_JSON=/path/to/paid-result.json node examples/receipt-bound-execution-gate/flowise-receipt-bound-gate.mjs
```

Real payment is intentionally outside this example. Use a buyer-owned x402 client only after the quote matches the policy and the buyer intentionally enables payment.
