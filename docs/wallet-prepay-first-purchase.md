---
title: x402 Wallet and Prepay First Purchase Center
description: Quote-only first-purchase path for x402 wallet safety, agent prepay risk, EIP-712, EVM calldata, and approval-risk buyers.
---

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "x402 Wallet and Prepay First Purchase Center",
  "applicationCategory": "DeveloperApplication",
  "operatingSystem": "Web",
  "description": "Buyer-ready x402 first-purchase center for wallet safety and prepay risk: quote-only curl commands, exact Base USDC amount/payTo/network policy, EIP-712/Permit2 risk decoder, EVM calldata risk decoder, approval-risk auditor, and agent prepay decision route.",
  "url": "https://go165.github.io/gpt55-x402-gateway/wallet-prepay-first-purchase.html",
  "codeRepository": "https://github.com/go165/gpt55-x402-gateway",
  "downloadUrl": "https://github.com/go165/gpt55-x402-gateway/tree/main/examples/wallet-prepay-first-purchase",
  "keywords": "x402, wallet security, prepay risk, agent payments, MCP, Flowise, EIP-712, Permit2, EVM calldata, approval risk, Base USDC"
}
</script>

# x402 Wallet and Prepay First Purchase Center

Use this page when a wallet, agent runtime, MCP client, or Flowise node needs to choose the first low-cost paid safety check before paying or signing.

## Live Assets

- First-purchase center: https://gpt55.558686.xyz/x402/wallet-prepay-first-purchase
- First-purchase JSON: https://gpt55.558686.xyz/x402/wallet-prepay-first-purchase.json
- GitHub example: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/wallet-prepay-first-purchase
- x402 discovery: https://gpt55.558686.xyz/.well-known/x402
- Live prices: https://gpt55.558686.xyz/x402/live-prices.json
- Wallet signing kit: https://gpt55.558686.xyz/x402/wallet-signing-risk-kit
- Wallet signing safety pack example: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/wallet-signing-safety-pack

## Quote-only Check

```bash
node examples/wallet-prepay-first-purchase/check-wallet-prepay-first-purchase.mjs
```

The example fetches public JSON and unauthenticated HTTP 402 quotes. It does not use private keys, sign, pay, broadcast, register, or do KYC.

Expected policy values:

- network: `eip155:8453`
- asset: `USDC`
- payTo: `0x1f0130669ca6fd02e025a984cc038f139df19a2f`
- first-purchase cap: `0.02` USDC for `wallet-signing-safety-pack`; `0.01` USDC for lower-cost single checks
- payment sent by this check: `false`

## Which Paid Route To Quote

- Use `buyer-prepay-risk-score` when the question is: should my agent pay this x402 quote?
- Use `wallet-signing-safety-pack` when the question is: should this agent or wallet sign and pay after checking the same action bundle?
- Use `eip712-signature-risk-decoder` when the question is: should this wallet sign typed data?
- Use `evm-transaction-risk-decoder` when the question is: should this wallet sign transaction calldata?
- Use `approval-risk-auditor` when the question is: which existing approvals need review?

Only externally settled x402 payments from non-self buyers count as revenue. Quote-only runs are not revenue.

## Bundled Wallet Signing Safety Pack

Download the standalone buyer client before the quote-only checkout command:

```bash
curl -fsSLO https://gpt55.558686.xyz/x402/first-payment-client.mjs
npm install @x402/fetch @x402/core @x402/evm viem
```

```bash
node examples/wallet-signing-safety-pack/check-wallet-signing-safety-pack.mjs
ROUTE_ID=wallet-signing-safety-pack MAX_USDC=0.02 node first-payment-client.mjs
```

This checks the live 402 quote for `/v1/paid/wallet-signing-safety-pack`. The advertised price is `$0.018`; the expected amount is `18000` atomic USDC on `eip155:8453`.

Expected paid result shape: https://github.com/go165/gpt55-x402-gateway/blob/main/examples/wallet-signing-safety-pack/paid-result-shape.json

## First-payment Quickstart

This is the buyer-owned path from a verified `wallet-signing-safety-pack` quote to an intentional x402 payment:

```bash
git clone https://github.com/go165/gpt55-x402-gateway.git && cd gpt55-x402-gateway
npm install
npm run first-payment:root
ROUTE_ID=wallet-signing-safety-pack MAX_USDC=0.02 node first-payment-client.mjs
cat last-run.evidence.json
PAY_REAL_X402=1 ROUTE_ID=wallet-signing-safety-pack MAX_USDC=0.02 EVM_PRIVATE_KEY=0x... node first-payment-client.mjs
```

The root `first-payment-client.mjs` file delegates to the maintained client in `examples/x402-first-payment-client/`, so the command above works immediately after cloning. The service never needs a private key. The buyer client creates the `X-PAYMENT` header locally only after the quote shows amount `18000`, network `eip155:8453`, the published `payTo`, and a spend cap within `0.02` USDC.

Expected paid status is HTTP `200`. Save `x-x402-receipt-id`, `x-x402-receipt-url`, `decision`, and `receiptEvidence` from the paid response.

## Paid Result Contract

After a real buyer-owned x402 payment, the high-intent paid routes return buyer-facing fields that make the result understandable without reading the whole JSON:

- `purchaseResultCard`: the shortest human-readable result card with `buyerOutcome`, `topResult`, `nextStep`, `repurchasePrompt`, recommended repeat route, and receipt evidence.
- `paidExperienceSummary`: a short human summary with `buyerOutcome`, `topResult`, `nextStep`, `repeatUseCase`, `repurchasePrompt`, and receipt evidence.
- `buyerActionChecklist`: a direct three-step action list with receipt headers, next paid route, and the repeat trigger for the next signing or payment decision.
- `repeatPurchaseContract`: the machine-readable rule for when the paid result is no longer reusable and the buyer should purchase the same check again.
- `x402NextPurchase`: a machine-readable repeat-purchase router with the next quote-only command, max spend, URL, network, payTo policy, and receipt verifier.
- `quoteToPaymentHandoff`: the short 402 response handoff that names `@x402/fetch`, `X-PAYMENT`, the same-request retry rule, and `X-PAYMENT-RESPONSE`.

Route-specific repeat paths are explicit: `x402-buyer-prepay-risk-score` repeats before paying any unfamiliar x402 URL, `x402-seller-mini-check` repeats after seller copy/price/tag changes, `wallet-signing-safety-pack` repeats before each new signing or approval bundle, and `x402-mcp-integration-kit` repeats for each new buyer agent or MCP runtime. The action checklist is meant to be copied into buyer agents so a paid result is not just evidence, but a next-step instruction set.

## After Payment: Use The Guard Examples

The paid `wallet-signing-safety-pack` result includes `paymentPolicyDecision`, `paymentPolicyInputs`, and `agentEnforcementPayload`.

Copy that paid JSON into the wallet guard examples when a buyer agent needs to enforce the result before MCP, Flowise, or wallet-runtime execution:

```bash
npm run wallet-guard:mcp
npm run wallet-guard:flowise
npm run wallet-guard:runtime
```

- MCP enforcement gate: https://github.com/go165/gpt55-x402-gateway/blob/main/examples/wallet-signing-safety-pack/mcp-enforcement-gate.mjs
- Flowise wallet guard node: https://github.com/go165/gpt55-x402-gateway/blob/main/examples/wallet-signing-safety-pack/flowise-wallet-guard-node.mjs
- Wallet runtime guard: https://github.com/go165/gpt55-x402-gateway/blob/main/examples/wallet-signing-safety-pack/wallet-runtime-guard.mjs

These examples consume the paid result JSON. They do not use private keys, sign, pay, broadcast, register, or do KYC.

After payment, save `x-x402-receipt-id` and `x-x402-receipt-url` from the paid response. Use the x402 Receipt Verifier to recompute `receiptHash`, `actionRef`, `payTo`, network, amount, route, and transaction evidence:

```bash
npm run receipt:verify -- --receipt-url https://gpt55.558686.xyz/x402/receipts/{receiptId}
```

x402 Receipt Verifier: https://go165.github.io/gpt55-x402-gateway/receipt-verifier.html
