---
title: x402 Directory Compliance Repair Pack
description: Repair pack for inconsistent x402 directory metadata, marketplace grading, buyer trust copy, and retest actions.
---

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  "name": "x402 Directory Compliance Repair Pack",
  "codeRepository": "https://github.com/go165/gpt55-x402-gateway",
  "programmingLanguage": "JavaScript",
  "runtimePlatform": "Node.js",
  "description": "Quote-only x402 directory repair checker for sellers with inconsistent directory grading, metadata drift, buyer trust gaps, or quote-heavy settle-light traffic.",
  "keywords": "x402 directory compliance, x402gle repair, marketplace grading, metadata drift, x402 listing SEO, buyer readiness, Base USDC",
  "offers": [
    { "@type": "Offer", "name": "x402-directory-compliance-repair-pack", "price": "0.012", "priceCurrency": "USD", "url": "https://gpt55.558686.xyz/v1/tools/x402-directory-compliance-repair-pack" }
  ]
}
</script>

# x402 Directory Compliance Repair Pack

Use this when an x402 or paid MCP listing has inconsistent directory grades, stale metadata, mismatched `payTo` / network / price copy, or quote traffic that does not become settled buyer payments. The paid result now includes a checkout source classifier so sellers can tell whether the traffic looks like likely buyers, monitors/indexers, internal tests, or real payment-header attempts.

The paid result returns:

- `status`
- `complianceScore`
- `checks`
- `blockers`
- `warnings`
- `repairActions`
- `metadataPatch`
- `checkoutSourceClassifier`
- `sourceQualitySummary`
- `trafficActionPlan`
- `directorySubmissionCopy`
- `retestPlan`
- `nextPurchasePolicy`

## Copy-Paste Check

```bash
git clone https://github.com/go165/gpt55-x402-gateway
cd gpt55-x402-gateway
npm run directory-repair:quote
```

The checker sends no payment. It asks the live endpoint for a quote, then verifies amount, network, asset, and `payTo` before any seller-owned x402 client pays.

Expected quote:

- amount: `12000` atomic USDC (`$0.012`)
- network: `eip155:8453`
- asset: Base USDC at `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`
- payTo: `0x1f0130669ca6fd02e025a984cc038f139df19a2f`
- payment sent by this check: `false`

## What A Seller Gets After Payment

After a seller-owned x402 payment, the endpoint returns a repair pack for the target listing: discovery/pricing/OpenAPI checks, exact blockers, copyable metadata, directory submission copy, and a retest plan.

If the seller supplies traffic counts such as `quote_count`, `buyer_intent_quotes`, `monitor_quotes`, `payment_header_count`, `verify_success_count`, and `settle_success_count`, the paid output also returns a `quote-heavy-settle-light` style diagnosis with the next conversion actions.

Buy again when a directory grade changes, `payTo` / network / price changes, a new paid route is promoted, GitHub/Pages copy changes, or OpenAPI/x402 metadata changes.
