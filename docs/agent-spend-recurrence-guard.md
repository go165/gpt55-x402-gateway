---
title: x402 Agent Spend Recurrence Guard
description: Per-payment recurrence guard for x402 agents, paid MCP clients, Flowise nodes, and wallet runtimes.
---

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "x402 Agent Spend Recurrence Guard",
  "applicationCategory": "DeveloperApplication",
  "operatingSystem": "Web",
  "description": "Decide whether the next repeated x402 spend is allowed, anomalous, or denied using buyer-owned spend caps, payTo and network checks, receipt evidence, and a subscriptionless spend ledger.",
  "url": "https://go165.github.io/gpt55-x402-gateway/agent-spend-recurrence-guard.html",
  "codeRepository": "https://github.com/go165/gpt55-x402-gateway",
  "downloadUrl": "https://github.com/go165/gpt55-x402-gateway/tree/main/examples/agent-spend-recurrence-guard",
  "offers": [
    { "@type": "Offer", "name": "Agent Spend Recurrence Guard", "price": "0.012", "priceCurrency": "USD", "url": "https://gpt55.558686.xyz/v1/tools/x402-agent-spend-recurrence-guard" }
  ],
  "keywords": "x402, agent spend guard, repeat payment guard, subscriptionless spend ledger, paid MCP guard, Flowise payment guard, wallet safety, Base USDC"
}
</script>

# x402 Agent Spend Recurrence Guard

Use this when a buyer-owned agent, MCP client, Flowise node, or wallet runtime already knows how to pay, but needs a per-payment decision before repeated x402 spend.

The paid guard turns one proposed spend plus recent spend history into machine-usable outputs:

- `decision`
- `budgetStatus`
- `denyReasons`
- `anomalyFlags`
- `nextPaymentPolicy`
- `spendLedgerEntry`
- `mcpGuardConfig`
- `flowiseGuardConfig`
- `runtimeGuardSnippet`
- `purchaseResultCard`

## Live Assets

- Product page: https://gpt55.558686.xyz/x402/agent-spend-recurrence-guard
- Product JSON: https://gpt55.558686.xyz/x402/agent-spend-recurrence-guard.json
- Paid endpoint: https://gpt55.558686.xyz/v1/tools/x402-agent-spend-recurrence-guard
- GitHub example: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/agent-spend-recurrence-guard
- x402 discovery: https://gpt55.558686.xyz/.well-known/x402

## Quote-only Check

```bash
node examples/agent-spend-recurrence-guard/check-agent-spend-recurrence-guard.mjs
```

The checker sends no payment. It POSTs a sample recurrence-guard request, reads the HTTP `402` quote, and verifies amount, network, asset, and `payTo` before any buyer-owned x402 client decides whether to pay.

Expected quote:

- amount: `12000` atomic USDC (`$0.012`)
- network: `eip155:8453`
- asset: Base USDC at `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`
- payTo: `0x1f0130669ca6fd02e025a984cc038f139df19a2f`
- payment sent by this check: `false`

## Why This Exists

Many x402 examples stop at the first successful payment. Real buyer agents need the next layer: whether the second, tenth, or hundredth payment is still allowed under the buyer's caps, route allowlist, payTo/network expectations, and receipt policy.

Buy again before every repeated payment, route change, budget burst, payTo/network drift, missing receipt event, or consecutive payment failure.
