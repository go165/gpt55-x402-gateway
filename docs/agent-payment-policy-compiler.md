---
title: x402 Agent Payment Policy Compiler
description: Buyer-owned payment policy compiler for x402 agents, paid MCP clients, Flowise nodes, and wallet runtimes.
---

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "x402 Agent Payment Policy Compiler",
  "applicationCategory": "DeveloperApplication",
  "operatingSystem": "Web",
  "description": "Compile buyer-owned x402 payment policy into policyJson, mcpGuardConfig, flowiseGuardConfig, payment checklist, denial examples, and audit log schema before an agent or MCP client is allowed to spend.",
  "url": "https://go165.github.io/gpt55-x402-gateway/agent-payment-policy-compiler.html",
  "codeRepository": "https://github.com/go165/gpt55-x402-gateway",
  "downloadUrl": "https://github.com/go165/gpt55-x402-gateway/tree/main/examples/agent-payment-policy-compiler",
  "offers": [
    { "@type": "Offer", "name": "Agent Payment Policy Compiler", "price": "0.012", "priceCurrency": "USD", "url": "https://gpt55.558686.xyz/v1/tools/x402-agent-payment-policy-compiler" }
  ],
  "keywords": "x402, agent payment policy, agent spending policy, paid MCP guard, Flowise payment guard, wallet safety, Base USDC"
}
</script>

# x402 Agent Payment Policy Compiler

Use this when a buyer-owned agent, MCP client, Flowise node, or wallet runtime needs an enforceable buyer-owned payment policy before real x402 spend.

The paid compiler turns spend rules into machine-usable outputs:

- `policyJson`
- `mcpGuardConfig`
- `flowiseGuardConfig`
- `x402PaymentChecklist`
- `denyExamples`
- `auditLogSchema`
- `copyPasteSnippet`
- `purchaseResultCard`

## Live Assets

- Product page: https://gpt55.558686.xyz/x402/agent-payment-policy-compiler
- Product JSON: https://gpt55.558686.xyz/x402/agent-payment-policy-compiler.json
- Paid endpoint: https://gpt55.558686.xyz/v1/tools/x402-agent-payment-policy-compiler
- GitHub example: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/agent-payment-policy-compiler
- x402 discovery: https://gpt55.558686.xyz/.well-known/x402

## Quote-only Check

```bash
node examples/agent-payment-policy-compiler/check-agent-payment-policy-compiler.mjs
```

The checker sends no payment. It POSTs a sample policy request, reads the HTTP `402` quote, and verifies amount, network, asset, and `payTo` before any buyer-owned x402 client decides whether to pay.

Expected quote:

- amount: `12000` atomic USDC (`$0.012`)
- network: `eip155:8453`
- asset: Base USDC at `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`
- payTo: `0x1f0130669ca6fd02e025a984cc038f139df19a2f`
- payment sent by this check: `false`

## Why This Exists

Most x402 examples show how to pay. This tool handles the step before payment: deciding whether an autonomous buyer is allowed to pay at all, which service is allowed, how much it may spend, which `payTo` is trusted, and what receipt evidence must be logged after payment.

Buy again whenever spend caps, service allowlists, `payTo` policy, network policy, MCP runtime, Flowise node, or audit requirements change.
