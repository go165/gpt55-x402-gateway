---
title: x402 Receipt Verifier
description: Buyer-owned verifier for post-payment x402 receiptHash, actionRef, payTo, Base USDC network, amount, route, and transaction evidence.
---

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  "name": "x402 Receipt Verifier",
  "codeRepository": "https://github.com/go165/gpt55-x402-gateway",
  "programmingLanguage": "JavaScript",
  "runtimePlatform": "Node.js",
  "description": "Buyer-owned x402 receipt verifier for post-payment evidence: receiptHash, actionRef, payTo, Base USDC network, amount, route, and transaction.",
  "keywords": "x402, receipt verifier, receiptHash, actionRef, Base USDC, agent payments, wallet safety"
}
</script>

# x402 Receipt Verifier

Post-payment evidence verification for buyers and agents that need to prove a paid x402 result is linked to a route, amount, network, payTo, and transaction.

## Copy-Paste Check

```bash
git clone https://github.com/go165/gpt55-x402-gateway
cd gpt55-x402-gateway
npm run receipt:verify
```

After a real buyer-owned payment:

```bash
npm run receipt:verify -- --receipt-url https://gpt55.558686.xyz/x402/receipts/{receiptId}
```

## Verifies

- `receiptHash`
- `actionRef`
- `verification.digest`
- `network: eip155:8453`
- `asset: USDC`
- `payTo: 0x1f0130669ca6fd02e025a984cc038f139df19a2f`
- `transaction`
- paid route linkage

Main JSON: https://gpt55.558686.xyz/x402/receipt-verifier.json
