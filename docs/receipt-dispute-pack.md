---
title: x402 Receipt Dispute Pack
description: Post-payment receipt evidence and dispute pack for x402 buyers, MCP clients, wallet agents, and sellers.
---

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  "name": "x402 Receipt Dispute Pack",
  "codeRepository": "https://github.com/go165/gpt55-x402-gateway",
  "programmingLanguage": "JavaScript",
  "runtimePlatform": "Node.js",
  "description": "Quote-only x402 receipt and dispute pack checker for buyers, MCP clients, wallet agents, and sellers that need post-payment evidence completeness, receipt hash checks, replay-safe audit records, missing evidence, and next-payment policy.",
  "keywords": "x402 receipt dispute, x402 receipt evidence, payment audit, post-payment proof, x402 dispute, Base USDC, agent payments, MCP payments",
  "offers": [
    { "@type": "Offer", "name": "x402-receipt-dispute-pack", "price": "0.006", "priceCurrency": "USD", "url": "https://gpt55.558686.xyz/v1/tools/x402-receipt-dispute-pack" }
  ]
}
</script>

# x402 Receipt Dispute Pack

Use this after a buyer-owned x402 payment when the buyer, wallet agent, MCP client, or seller needs to prove what happened before trusting a repeat payment or opening a dispute.

The paid result returns:

- `readiness`
- `evidenceScore`
- `blockers`
- `missingEvidence`
- `auditRecord`
- `disputePacket`
- `nextPaymentPolicy`
- `privateKeySentToService: false`

## Copy-Paste Check

```bash
git clone https://github.com/go165/gpt55-x402-gateway
cd gpt55-x402-gateway
npm run receipt-dispute:quote
```

The checker sends no payment. It asks the live endpoint for a quote, then verifies amount, network, asset, and `payTo` before any buyer-owned x402 client pays.

Expected quote:

- amount: `6000` atomic USDC (`$0.006`)
- network: `eip155:8453`
- asset: Base USDC at `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`
- payTo: `0x1f0130669ca6fd02e025a984cc038f139df19a2f`
- payment sent by this check: `false`

## What A Buyer Gets After Payment

After a buyer-owned x402 payment, the endpoint returns a dispute-ready evidence pack that records the paid route, status, amount, network, `payTo`, receipt headers, transaction hash, response evidence, and the next-payment rule.

Buy again when the receipt URL, transaction hash, paid route, response fields, amount, network, `payTo`, dispute reason, or repeat-payment policy changes.
