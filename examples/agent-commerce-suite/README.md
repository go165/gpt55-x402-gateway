# Agent Commerce Suite first-purchase pack

Copy-paste starter pack for agents, wallets, MCP clients, Flowise nodes, and x402 buyers that want to inspect a paid endpoint before spending USDC.

Live product page:

- HTML: https://gpt55.558686.xyz/x402/agent-commerce-suite
- JSON: https://gpt55.558686.xyz/x402/agent-commerce-suite.json
- Paid prepay risk score: https://gpt55.558686.xyz/v1/tools/x402-buyer-prepay-risk-score

## What this pack does

It shows the first safe buying flow:

1. Fetch a quote without payment.
2. Decode the `payment-required` header.
3. Read `amount`, `payTo`, `network`, and `asset`.
4. Compare those fields with local policy.
5. Pay only if your own wallet or agent policy allows it.

This pack does not use a private key, does not sign a message, does not broadcast a transaction, and does not require KYC.

## Quote the buyer prepay risk score

```bash
curl -i "https://gpt55.558686.xyz/v1/tools/x402-buyer-prepay-risk-score?url=https%3A%2F%2Fgpt55.558686.xyz%2Fv1%2Fx402-ping&method=GET&expected_pay_to=0x1f0130669ca6fd02e025a984cc038f139df19a2f&expected_network=eip155%3A8453&max_price_usd=0.001&include_site_audit=true"
```

Expected unauthenticated result:

- HTTP status: `402 Payment Required`
- Quote amount: `6000`
- Human price: `$0.006`
- Network: `eip155:8453`
- PayTo: `0x1f0130669ca6fd02e025a984cc038f139df19a2f`

## Decode the quote

```bash
node decode-agent-commerce-quote.mjs
```

The script fetches the live 402 quote and prints the fields a buyer or agent should check before paying.

## Why this can create payment motivation

Generic x402 tools are easy to quote and easy to ignore. This first-purchase pack targets a stronger buyer need: "Can my agent safely pay this endpoint right now?"

That maps to real x402 demand:

- agent payment safety
- wallet policy checks
- MCP paid tool gating
- Flowise prepay guards
- seller readiness and buyer-ready API audits

## Next paid step

If the quote matches your policy and your wallet supports x402 Base USDC, the paid response returns a JSON risk decision:

- `recommendation`: `pay`, `manual_review`, or `skip`
- `riskScore`
- `riskLevel`
- `quote`
- `siteReadiness`
- `blockers`
- `mismatches`
- `payChecklist`

Only count a completed on-chain/x402 settlement from an external buyer as revenue. Quote probes and self-tests are not revenue.
