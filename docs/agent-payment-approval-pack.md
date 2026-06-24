---
title: x402 Agent Payment Approval Pack
description: Team approval pack for x402 agents, paid MCP clients, Flowise nodes, and wallet runtimes before real USDC spend.
---

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "x402 Agent Payment Approval Pack",
  "applicationCategory": "DeveloperApplication",
  "operatingSystem": "Web",
  "description": "Build a team-ready x402 and paid MCP approval pack with budgetApproval, securityReview, receiptEvidencePolicy, mcpApprovalGateConfig, flowiseApprovalGateConfig, procurementSummary, and repeatApprovalContract before an agent wallet spends real USDC.",
  "url": "https://go165.github.io/gpt55-x402-gateway/agent-payment-approval-pack.html",
  "codeRepository": "https://github.com/go165/gpt55-x402-gateway",
  "downloadUrl": "https://github.com/go165/gpt55-x402-gateway/tree/main/examples/agent-payment-approval-pack",
  "offers": [
    { "@type": "Offer", "name": "Agent Payment Approval Pack", "price": "0.012", "priceCurrency": "USD", "url": "https://gpt55.558686.xyz/v1/tools/x402-agent-payment-approval-pack" }
  ],
  "keywords": "x402, agent payment approval, paid MCP approval, budgetApproval, securityReview, procurement summary, MCP approval gate, Flowise approval gate, Base USDC"
}
</script>

# x402 Agent Payment Approval Pack

Use this when a team wants to let an agent, MCP client, Flowise node, or wallet runtime spend real x402 USDC, but needs finance, security, and engineering approval before the first payment.

The paid approval pack turns one proposed paid route plus budget and safety rules into machine-usable outputs:

- `approvalPack`
- `budgetApproval`
- `securityReview`
- `receiptEvidencePolicy`
- `mcpApprovalGateConfig`
- `flowiseApprovalGateConfig`
- `procurementSummary`
- `riskAcceptanceMemo`
- `repeatApprovalContract`
- `buyerCopyPasteChecklist`

## Live Assets

- Product page: https://gpt55.558686.xyz/x402/agent-payment-approval-pack
- Product JSON: https://gpt55.558686.xyz/x402/agent-payment-approval-pack.json
- Paid endpoint: https://gpt55.558686.xyz/v1/tools/x402-agent-payment-approval-pack
- GitHub example: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/agent-payment-approval-pack
- x402 discovery: https://gpt55.558686.xyz/.well-known/x402

## Quote-only Check

```bash
node examples/agent-payment-approval-pack/check-agent-payment-approval-pack.mjs
```

The checker sends no payment. It POSTs a sample approval-pack request, reads the HTTP `402` quote, and verifies amount, network, asset, and `payTo` before any buyer-owned x402 client decides whether to pay.

Expected quote:

- amount: `12000` atomic USDC (`$0.012`)
- network: `eip155:8453`
- asset: Base USDC at `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`
- payTo: `0x1f0130669ca6fd02e025a984cc038f139df19a2f`
- payment sent by this check: `false`

## Why This Exists

Most x402 examples assume the buyer is already allowed to pay. Real teams often need the step before that: who approved this route, how much can the agent spend, what `payTo` and network are allowed, what receipt evidence must be stored, and when approval expires.

Buy again when budget, service route, `payTo`, network, approver, wallet runtime, MCP client, or receipt policy changes.
