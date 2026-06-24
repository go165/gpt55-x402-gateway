# x402 Wallet Signing Safety Pack

Quote the bundled wallet signing safety pack in quote-only mode without paying.

This first-purchase example is for wallets, agent runtimes, MCP clients, and Flowise nodes that need one paid decision pack for EIP-712, Permit2, calldata, approvals, and x402 prepay policy.

```bash
node examples/wallet-signing-safety-pack/check-wallet-signing-safety-pack.mjs
npm run wallet-policy:quote
npm run wallet-guard:mcp
npm run wallet-guard:flowise
npm run wallet-guard:runtime
```

The checks fetch public JSON and unauthenticated HTTP 402 quotes. This quote-only path does not use private keys, sign, pay, broadcast, register, or do KYC.

Use `payment-policy-decision.mjs` through `npm run wallet-policy:quote` when a buyer agent wants a local `allow` / `deny` payment policy decision before it lets a wallet-owned x402 client pay.

The public checkout contract is machine-readable at:

- `https://gpt55.558686.xyz/x402/wallet-prepay-first-purchase.json`
- field: `buyerOwnedCheckoutCard`
- field: `firstPurchaseCheckoutContract`

`buyerOwnedCheckoutCard` is the shortest buyer handoff. It answers `Can I safely pay for wallet-signing-safety-pack now?` with the paid URL, amount, network, `payTo`, quote-only command, opt-in real payment command, pay gates, success evidence, and the `x402-payment-failure-doctor` fallback if payment fails.

`firstPurchaseCheckoutContract` is the longer machine contract. It tells buyers the exact paid URL, amount, network, `payTo`, quote-only command, payment gates, `livePaymentChecklist`, paid result fields, and post-payment guard examples. Validate it without paying:

```bash
npm run wallet-checkout:contract
```

Expected live policy:

- route: `wallet-signing-safety-pack`
- network: `eip155:8453`
- asset: `USDC`
- payTo: `0x1f0130669ca6fd02e025a984cc038f139df19a2f`
- advertised price: `$0.018`

After a real buyer pays with their own x402-capable client, the paid JSON should include `decision`, `riskLevel`, `riskFlags`, `checks.eip712`, `checks.transaction`, `checks.prepayPolicy`, `paymentPolicyDecision`, `paymentPolicyInputs`, `agentEnforcementPayload`, `purchaseResultCard`, `buyerActionChecklist`, `repeatPurchaseContract`, `copyPastePolicy`, `receiptEvidence`, and `checklist`.

`agentEnforcementPayload` is the copy-paste integration contract for buyer agents. It includes `mcpToolPolicy`, `flowiseGuardConfig`, `walletRuntimeGuard`, and `receiptBinding` so an MCP client, Flowise node, or wallet runtime can block, allow, or require manual review without inventing its own policy shape.

`buyerActionChecklist` is the paid-result quick action list. It tells the buyer the next three concrete steps, the receipt headers to save, the next paid route, and when the same route should be bought again for a new spender, Permit2 request, calldata approval, or x402 prepay policy change.

`purchaseResultCard` is the shortest human-readable paid result. It names the buyer outcome, the top result, the next step, the repurchase prompt, and the recommended repeat route so a buyer or agent can decide what to do without reading the whole JSON.

`repeatPurchaseContract` is the machine-readable reuse rule. For `wallet-signing-safety-pack`, it says to repurchase for new typed data, a new spender, a new Permit or Permit2 request, a new calldata approval, a new wallet runtime policy, or a changed x402 prepay policy.

`quoteToPaymentHandoff` appears in the HTTP 402 quote body before payment. It names the official `@x402/fetch` client pattern, `X-PAYMENT`, the same-request retry rule, and `X-PAYMENT-RESPONSE`.

Copy-paste guard examples:

- `mcp-enforcement-gate.mjs` reads `mcpToolPolicy` and returns whether an MCP tool call may continue.
- `flowise-wallet-guard-node.mjs` reads `flowiseGuardConfig` and returns a Flowise-style stop/manual-review decision.
- `wallet-runtime-guard.mjs` reads `walletRuntimeGuard` plus `receiptBinding` and returns signing/payment gates for a buyer-owned wallet runtime.

See [`paid-result-shape.json`](paid-result-shape.json) for the expected paid response fields before deciding whether to pay.

## Post-payment Receipt Check

A real paid response should include receipt headers:

- `x-x402-receipt-id`
- `x-x402-receipt-url`

The buyer can verify the receipt without signing or paying again:

```bash
npm run receipt:verify -- --receipt-url https://gpt55.558686.xyz/x402/receipts/{receiptId}
```

## Buyer-owned Payment Path

Quote-only checkout through the shared first-payment client:

```bash
ROUTE_ID=wallet-signing-safety-pack MAX_USDC=0.02 node ../x402-first-payment-client/first-payment-client.mjs
```

Real payment remains opt-in and must run only from a buyer-owned wallet environment:

```bash
PAY_REAL_X402=1 ROUTE_ID=wallet-signing-safety-pack MAX_USDC=0.02 EVM_PRIVATE_KEY=0x... node ../x402-first-payment-client/first-payment-client.mjs
```

Before real payment, `livePaymentChecklist.mustPassChecks` must all pass:

- `statusIs402`
- `amountMatchesRoute`
- `networkMatches`
- `payToMatches`
- `withinSpendCap`

After real payment, store the local evidence JSON plus any `x-x402-receipt-id` and `x-x402-receipt-url` headers.

If a buyer-owned client cannot create `X-PAYMENT`, verify fails, settle fails, or receipt evidence is missing, quote `x402-payment-failure-doctor` before retrying blindly.
