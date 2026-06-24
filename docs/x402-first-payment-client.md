---
title: x402 First Payment Client
description: Buyer-owned x402 first payment client with quote-only default mode and opt-in real payment mode.
---

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  "name": "x402 First Payment Client",
  "description": "Buyer-owned x402 first payment client for moving from quote-only checks to a real x402 payment and receipt capture. Default mode does not sign or pay.",
  "codeRepository": "https://github.com/go165/gpt55-x402-gateway",
  "programmingLanguage": "JavaScript",
  "runtimePlatform": "Node.js",
  "url": "https://go165.github.io/gpt55-x402-gateway/x402-first-payment-client.html"
}
</script>

# x402 First Payment Client

This is the bridge from quote to settlement for a real external buyer.

Default mode is safe: it only fetches the live HTTP 402 quote and checks `amount`, `network`, and `payTo`.
Each run writes a local evidence file at `last-run.evidence.json` unless `EVIDENCE_FILE=0` is set.

## Run Quote-only

```bash
curl -fsSLO https://gpt55.558686.xyz/x402/first-payment-client.mjs
npm install @x402/fetch @x402/core @x402/evm viem
ROUTE_ID=wallet-signing-safety-pack MAX_USDC=0.02 node first-payment-client.mjs
node first-payment-client.mjs
```

If you cloned the GitHub repository, the root-level command is also valid:

```bash
git clone https://github.com/go165/gpt55-x402-gateway.git
cd gpt55-x402-gateway
npm install
npm run first-payment:root
ROUTE_ID=wallet-signing-safety-pack MAX_USDC=0.02 node first-payment-client.mjs
```

The public JSON at `https://gpt55.558686.xyz/x402/first-payment-client.json` also exposes top-level `buyerPaymentHandoff` so directories and buyer agents can read the route, `amountAtomic`, network, `payTo`, `PAY_REAL_X402=1` command, and receipt fields without executing the client first.

The evidence file records the requested URL, live quote, spend cap, expected `payTo`, expected network, expected asset, whether all prepay checks passed, and `buyerPaymentHandoff`: a compact buyer-owned wallet handoff with quote fields, local checks, copy-paste commands, and expected receipt evidence.

## Real Payment Mode

Only the buyer should run this with a buyer-owned wallet.

```bash
npm install
PAY_REAL_X402=1 EVM_PRIVATE_KEY=0x... node first-payment-client.mjs
PAY_REAL_X402=1 ROUTE_ID=wallet-signing-safety-pack MAX_USDC=0.02 EVM_PRIVATE_KEY=0x... node first-payment-client.mjs
```

The script refuses to pay unless all quote checks pass and `PAY_REAL_X402=1` is explicitly set.

## Paid Result Contract

After a real buyer-owned x402 payment, the high-intent paid routes return buyer-facing fields that make the result understandable without reading the whole JSON:

- `purchaseResultCard`: the shortest human-readable result card with `buyerOutcome`, `topResult`, `nextStep`, `repurchasePrompt`, recommended repeat route, and receipt evidence.
- `paidExperienceSummary`: a short human summary with `buyerOutcome`, `topResult`, `nextStep`, `repeatUseCase`, `repurchasePrompt`, and receipt evidence.
- `buyerActionChecklist`: a direct three-step action list with receipt headers, next paid route, and the repeat trigger for the next signing or payment decision.
- `repeatPurchaseContract`: the machine-readable rule for when the paid result is no longer reusable and the buyer should purchase the same check again.
- `x402NextPurchase`: a machine-readable repeat-purchase router with the next quote-only command, max spend, URL, network, payTo policy, and receipt verifier.
- `quoteToPaymentHandoff`: the short 402 response handoff that names `@x402/fetch`, `X-PAYMENT`, the same-request retry rule, and `X-PAYMENT-RESPONSE`.

Route-specific repeat paths are explicit: `x402-buyer-prepay-risk-score` repeats before paying any unfamiliar x402 URL, `x402-seller-mini-check` repeats after seller copy/price/tag changes, `wallet-signing-safety-pack` repeats before each new signing or approval bundle, and `x402-mcp-integration-kit` repeats for each new buyer agent or MCP runtime.

## First Route

- route: `wallet-signing-safety-pack`
- paid URL: `https://gpt55.558686.xyz/v1/paid/wallet-signing-safety-pack`
- amount: `18000` atomic USDC
- price: `$0.018`
- network: `eip155:8453`
- payTo: `0x1f0130669ca6fd02e025a984cc038f139df19a2f`

```bash
ROUTE_ID=wallet-signing-safety-pack MAX_USDC=0.02 node first-payment-client.mjs
```

Quote-only runs are not revenue. Only a non-self buyer's settled x402 payment counts as external revenue.
