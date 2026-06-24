---
title: x402 Receipt-Bound Execution Gate
description: Receipt-bound paid-result reuse gate for x402 buyers, MCP clients, Flowise nodes, and wallet agents.
---

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "x402 Receipt-Bound Execution Gate",
  "applicationCategory": "DeveloperApplication",
  "operatingSystem": "Web",
  "description": "Post-payment entitlement gate for buyer-owned agents, MCP tools, and Flowise nodes that need to decide whether a paid x402 JSON result can be safely reused for execution.",
  "url": "https://go165.github.io/gpt55-x402-gateway/receipt-bound-execution-gate.html",
  "codeRepository": "https://github.com/go165/gpt55-x402-gateway",
  "downloadUrl": "https://github.com/go165/gpt55-x402-gateway/tree/main/examples/receipt-bound-execution-gate",
  "offers": [
    { "@type": "Offer", "name": "x402 Receipt-Bound Execution Gate", "price": "0.012", "priceCurrency": "USD", "url": "https://gpt55.558686.xyz/v1/tools/x402-receipt-bound-execution-gate" }
  ],
  "keywords": "x402, receipt-bound execution, paid result reuse, post-payment entitlement, MCP receipt gate, Flowise payment gate, agent payments, Base USDC"
}
</script>

# x402 Receipt-Bound Execution Gate

Use this after a buyer-owned x402 payment when an agent, MCP client, Flowise node, or wallet runtime needs to know whether the paid JSON result can be reused for the current execution.

The paid gate turns receipt evidence plus execution intent into machine-usable outputs:

- `receiptBinding`
- `reuseDecision`
- `mcpGateConfig`
- `flowiseGateConfig`
- `auditRecord`
- `nextPurchaseRequired`
- `copyPasteGuardSnippet`

## Live Assets

- Product page: https://gpt55.558686.xyz/x402/receipt-bound-execution-gate
- Product JSON: https://gpt55.558686.xyz/x402/receipt-bound-execution-gate.json
- Paid endpoint: https://gpt55.558686.xyz/v1/tools/x402-receipt-bound-execution-gate
- GitHub example: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/receipt-bound-execution-gate
- x402 discovery: https://gpt55.558686.xyz/.well-known/x402

## Quote-only Check

```bash
node examples/receipt-bound-execution-gate/check-receipt-bound-execution-gate.mjs
```

The checker sends no payment. It POSTs a sample receipt-bound request, reads the HTTP `402` quote, and verifies amount, network, asset, and `payTo` before any buyer-owned x402 client decides whether to pay.

Expected quote:

- amount: `12000` atomic USDC (`$0.012`)
- network: `eip155:8453`
- asset: Base USDC at `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`
- payTo: `0x1f0130669ca6fd02e025a984cc038f139df19a2f`
- payment sent by this check: `false`

## Why This Exists

Many buyers can complete one x402 payment but then lose confidence at the next step: whether the paid result is still bound to the same receipt, route, amount, payTo, network, action, tool call, and result hash.

Buy again per receipt, per route, per actionRef, per tool call, per result hash, or when payTo, network, amount, or reuse policy changes.
