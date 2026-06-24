---
title: x402 AI Crawler Monetization Kit
description: Pay-per-crawl packaging kit for content sites, documentation sites, APIs, and MCP services.
---

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "x402 AI Crawler Monetization Kit",
  "applicationCategory": "DeveloperApplication",
  "operatingSystem": "Web",
  "description": "Deterministic x402 kit for publishers that want free discovery plus paid premium routes for AI crawlers, buyer agents, API consumers, and MCP clients. Generates protected route tiers, x402 discovery copy, robots.txt, llms.txt, edge-worker notes, MCP payment policy, spend caps, and a launch checklist.",
  "url": "https://go165.github.io/gpt55-x402-gateway/ai-crawler-monetization-kit.html",
  "codeRepository": "https://github.com/go165/gpt55-x402-gateway",
  "downloadUrl": "https://github.com/go165/gpt55-x402-gateway/tree/main/examples/ai-crawler-monetization-kit",
  "offers": { "@type": "Offer", "name": "x402 crawler monetization kit", "price": "0.019", "priceCurrency": "USD", "url": "https://gpt55.558686.xyz/v1/paid/x402-crawler-monetization-kit" },
  "keywords": "x402, AI crawler monetization, pay-per-crawl, agent payments, content monetization, MCP, robots.txt, llms.txt, Base USDC"
}
</script>

# x402 AI Crawler Monetization Kit

Use this page when a content site, documentation site, API publisher, or MCP service wants AI crawlers and buyer agents to discover free metadata but pay before accessing premium routes. After payment, the kit returns deployable `edgeGatewayPolicy`, `mcpPaymentPolicy`, `receiptEvidenceSchema`, `conversionEventSchema`, and `copyPasteDeploymentPlan` fields.

## Live Assets

- Kit page: https://gpt55.558686.xyz/x402/ai-crawler-monetization-kit
- Kit JSON: https://gpt55.558686.xyz/x402/ai-crawler-monetization-kit.json
- Paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-crawler-monetization-kit
- GitHub example: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/ai-crawler-monetization-kit
- x402 discovery: https://gpt55.558686.xyz/.well-known/x402
- Pricing: https://gpt55.558686.xyz/pricing.json

## Quote-only Check

```bash
node examples/ai-crawler-monetization-kit/check-ai-crawler-monetization-kit.mjs
```

The example quotes the paid kit and verifies the expected amount, network, asset, and payTo before any payment. It does not use a private key, sign, register, or do KYC.

Expected paid output includes protected route tiers, x402 discovery copy, `robots.txt`, `llms.txt`, edge gateway policy, MCP payment policy, receipt evidence schema, conversion event schema, and a copy-paste deployment plan.

Expected quote:

- price: `$0.019`
- amount: `19000` atomic USDC
- network: `eip155:8453`
- payTo: `0x1f0130669ca6fd02e025a984cc038f139df19a2f`
- payment sent by this check: `false`
