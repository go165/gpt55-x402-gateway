---
title: x402 Payment Evidence Center
description: Buyer-owned x402 verification center for live 402 quotes, receipt headers, receipt lookup, and paid JSON evidence.
---

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  "name": "x402 Payment Evidence Center",
  "codeRepository": "https://github.com/go165/gpt55-x402-gateway",
  "programmingLanguage": "JavaScript",
  "runtimePlatform": "Node.js",
  "description": "Quote-only x402 payment evidence verifier for agent wallets, MCP clients, and sellers that need live quote checks and receipt evidence before a buyer-owned wallet pays.",
  "keywords": "x402, receipt evidence, agent payments, Base USDC, quote-before-pay, wallet safety, MCP payments",
  "offers": [
    { "@type": "Offer", "name": "wallet-signing-safety-pack", "price": "0.018", "priceCurrency": "USD", "url": "https://gpt55.558686.xyz/v1/paid/wallet-signing-safety-pack" },
    { "@type": "Offer", "name": "x402-mcp-integration-kit", "price": "0.006", "priceCurrency": "USD", "url": "https://gpt55.558686.xyz/v1/tools/x402-mcp-integration-kit" },
    { "@type": "Offer", "name": "x402-seller-mini-check", "price": "0.006", "priceCurrency": "USD", "url": "https://gpt55.558686.xyz/v1/paid/x402-seller-mini-check" }
  ]
}
</script>

# x402 Payment Evidence Center

Buyer-owned verification for the step that currently blocks conversion: moving from a live HTTP `402` quote to a real first payment.

## Copy-Paste Check

```bash
git clone https://github.com/go165/gpt55-x402-gateway
cd gpt55-x402-gateway
npm run payment-evidence:quote
```

The script does not use a private key and does not pay. It checks the live quote, amount, network, `payTo`, and first-purchase cap.

## Verify Before Payment

```text
network: eip155:8453
payTo: 0x1f0130669ca6fd02e025a984cc038f139df19a2f
max first purchase: 0.02 USDC
```

## Verify After Payment

Save the paid JSON response and these headers:

- `x-x402-receipt-id`
- `x-x402-receipt-url`

Receipt metadata: https://gpt55.558686.xyz/.well-known/x402-receipts

Main JSON: https://gpt55.558686.xyz/x402/payment-evidence-center.json
