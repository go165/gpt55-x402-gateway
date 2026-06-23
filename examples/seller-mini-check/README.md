# x402 Seller Mini Check

Lowest-friction first paid seller check for x402 API sellers, paid MCP publishers, and directory reviewers.

Endpoint:

```text
https://gpt55.558686.xyz/v1/paid/x402-seller-mini-check
```

First-purchase pack:

```text
https://gpt55.558686.xyz/x402/seller-mini-check-first-purchase.json
```

Price:

```text
$0.006 USDC on Base, amount atomic 6000
```

## Quote First

Fetch without payment before sending USDC:

```bash
curl -i "https://gpt55.558686.xyz/v1/paid/x402-seller-mini-check"
```

Expected unauthenticated result:

```text
HTTP/2 402
payment-required: <base64url x402 quote>
```

The quote tells your wallet or agent:

- `network`: `eip155:8453`
- `asset`: Base USDC `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`
- `amount`: `6000`
- `payTo`: `0x1f0130669ca6fd02e025a984cc038f139df19a2f`
- `scheme`: `exact` or `upto`

## Decode Quote Locally

```bash
node decode-quote.mjs
```

Or check the live first-purchase policy and quote together:

```bash
node check-first-purchase.mjs
```

The script only reads the quote. It does not pay, sign, use a private key, register an account, or perform KYC.

## Paid Output

After a valid x402 payment, the endpoint returns a deterministic market benchmark response for seller positioning, competitor pricing, and directory-readiness checks. It is the short first step before:

- Growth checklist: `https://gpt55.558686.xyz/v1/paid/x402-growth-plan`
- Full seller intelligence: `https://gpt55.558686.xyz/v1/paid/x402-seller-intel`

The policy JSON describes the expected paid result shape, including buyer-ready score, metadata gaps, directory gaps, and the recommended next step.

## Paid Result Contract

After a real buyer-owned x402 payment, the high-intent paid routes return two buyer-facing fields in the paid JSON:

- `paidExperienceSummary`: a short human summary with `buyerOutcome`, `topResult`, `nextStep`, `repeatUseCase`, `repurchasePrompt`, and receipt evidence.
- `x402NextPurchase`: a machine-readable repeat-purchase router with the next quote-only command, max spend, URL, network, payTo policy, and receipt verifier.

Route-specific repeat paths are explicit: `x402-buyer-prepay-risk-score` repeats before paying any unfamiliar x402 URL, `x402-seller-mini-check` repeats after seller copy/price/tag changes, `wallet-signing-safety-pack` repeats before each new signing or approval bundle, and `x402-mcp-integration-kit` repeats for each new buyer agent or MCP runtime.

## Safety Boundary

This example never asks for seed phrases, private keys, API keys, wallet exports, or custody access. Always compare the live quote amount, network, asset, and `payTo` before paying.
