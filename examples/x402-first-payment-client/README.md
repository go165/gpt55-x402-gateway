# x402 First Payment Client

This example shows the final buyer step after quote checks: how a real buyer can use their own wallet-capable x402 client to pay one low-cost route and capture receipt evidence.

Default mode is quote-only. It does not sign, pay, broadcast, register, or use KYC.

## Quote-only

```bash
curl -fsSLO https://gpt55.558686.xyz/x402/first-payment-client.mjs
npm install @x402/fetch @x402/core @x402/evm viem
ROUTE_ID=wallet-signing-safety-pack MAX_USDC=0.02 node first-payment-client.mjs
node first-payment-client.mjs
```

When using the GitHub repository, run the same buyer client from the repository root:

```bash
git clone https://github.com/go165/gpt55-x402-gateway.git
cd gpt55-x402-gateway
npm install
npm run first-payment:root
ROUTE_ID=wallet-signing-safety-pack MAX_USDC=0.02 node first-payment-client.mjs
```

Lowest-cost settlement canary before buying higher-value tools:

```bash
ROUTE_ID=translate-canary MAX_USDC=0.001 node first-payment-client.mjs
```

The quote-only run writes `last-run.evidence.json`.
That file is local evidence for the buyer: requested URL, HTTP `402` quote,
amount, asset, network, `payTo`, spend cap, and whether every prepay check passed.
It is ignored by git.

The output includes `buyerPaymentReadiness`. In quote-only mode it should normally say:

- `quoteSafeToPay: true` when the live 402 quote matches policy.
- `readyForRealPayment: false` until the buyer intentionally sets `PAY_REAL_X402=1`.
- `missingForRealPayment` lists the remaining local requirements, usually `PAY_REAL_X402=1` and `EVM_PRIVATE_KEY`.
- `realPaymentCommand` is a copy-paste template with `EVM_PRIVATE_KEY=0x...`; replace it only inside the buyer-owned wallet environment.

The service JSON at `https://gpt55.558686.xyz/x402/first-payment-client.json`
also exposes `buyerPaymentHandoff` at the top level for crawlers and buyer
agents that do not execute this script before deciding whether the first paid
step is clear enough.

You can disable evidence writes for automation:

```bash
EVIDENCE_FILE=0 node first-payment-client.mjs
```

## Real payment mode

Real payment is opt-in and must be run by the buyer with their own wallet.

```bash
cd examples/x402-first-payment-client
cp .env.example .env
# edit .env with the buyer-owned private key and target route
PAY_REAL_X402=1 EVM_PRIVATE_KEY=0x... node first-payment-client.mjs
PAY_REAL_X402=1 ROUTE_ID=wallet-signing-safety-pack MAX_USDC=0.02 EVM_PRIVATE_KEY=0x... node ../../first-payment-client.mjs
```

Install the optional payment dependencies before real payment mode:

```bash
npm install
```

The script refuses to pay unless:

- `PAY_REAL_X402=1`
- `EVM_PRIVATE_KEY` is present
- the live quote is HTTP `402`
- `amount`, `network`, and `payTo` match the policy
- the quote is within `MAX_USDC`

The real-payment run stores the paid JSON response and receipt-like headers in
the same evidence file. Do not send private keys or seed phrases to the API; the
private key is used only inside the buyer's local Node process.

## Paid Result Contract

After a real buyer-owned x402 payment, the high-intent paid routes return buyer-facing fields that make the result understandable without reading the whole JSON:

- `purchaseResultCard`: the shortest human-readable result card with `buyerOutcome`, `topResult`, `nextStep`, `repurchasePrompt`, recommended repeat route, and receipt evidence.
- `paidExperienceSummary`: a short human summary with `buyerOutcome`, `topResult`, `nextStep`, `repeatUseCase`, `repurchasePrompt`, and receipt evidence.
- `buyerActionChecklist`: a direct three-step action list with receipt headers, next paid route, and the repeat trigger for the next signing or payment decision.
- `repeatPurchaseContract`: the machine-readable rule for when the paid result is no longer reusable and the buyer should purchase the same check again.
- `x402NextPurchase`: a machine-readable repeat-purchase router with the next quote-only command, max spend, URL, network, payTo policy, and receipt verifier.
- `quoteToPaymentHandoff`: the short 402 response handoff that names `@x402/fetch`, `X-PAYMENT`, the same-request retry rule, and `X-PAYMENT-RESPONSE`.

Route-specific repeat paths are explicit: `x402-buyer-prepay-risk-score` repeats before paying any unfamiliar x402 URL, `x402-agent-spend-recurrence-guard` repeats before every repeated agent payment, budget burst, route change, payTo/network drift, or missing receipt event, `x402-seller-mini-check` repeats after seller copy/price/tag changes, `wallet-signing-safety-pack` repeats before each new signing or approval bundle, and `x402-mcp-integration-kit` repeats for each new buyer agent or MCP runtime.

Recommended first route:

- `translate-canary`
- price: `$0.0001`
- amount: `100` atomic USDC
- network: `eip155:8453`
- payTo: `0x1f0130669ca6fd02e025a984cc038f139df19a2f`

Recommended higher-value route after the canary:

- `wallet-signing-safety-pack`
- price: `$0.018`
- amount: `18000` atomic USDC
- network: `eip155:8453`
- payTo: `0x1f0130669ca6fd02e025a984cc038f139df19a2f`

Wallet signing safety pack route:

```bash
ROUTE_ID=wallet-signing-safety-pack MAX_USDC=0.02 node first-payment-client.mjs
```

Translate settlement canary route:

```bash
ROUTE_ID=translate-canary MAX_USDC=0.001 node first-payment-client.mjs
```

MCP first-purchase route:

```bash
ROUTE_ID=mcp-integration-kit node first-payment-client.mjs
```

Agent payment policy compiler route:

```bash
ROUTE_ID=agent-payment-policy-compiler MAX_USDC=0.02 node first-payment-client.mjs
```

Agent spend recurrence guard route:

```bash
ROUTE_ID=agent-spend-recurrence-guard MAX_USDC=0.02 node first-payment-client.mjs
```

Router-supported first-purchase routes:

```bash
ROUTE_ID=mcp-integration-kit node first-payment-client.mjs
ROUTE_ID=wallet-signing-safety-pack MAX_USDC=0.02 node first-payment-client.mjs
ROUTE_ID=translate-canary MAX_USDC=0.001 node first-payment-client.mjs
ROUTE_ID=agent-payment-policy-compiler MAX_USDC=0.02 node first-payment-client.mjs
ROUTE_ID=agent-spend-recurrence-guard MAX_USDC=0.02 node first-payment-client.mjs
ROUTE_ID=buyer-prepay-risk-score node first-payment-client.mjs
ROUTE_ID=wallet-signing-risk node first-payment-client.mjs
ROUTE_ID=seller-mini-check node first-payment-client.mjs
```

Quote-only runs are not revenue. Only a non-self buyer's settled x402 payment counts as external revenue.
