---
title: x402 Wallet Signing Safety Pack
description: Paid x402 wallet safety decision pack for agents, MCP tools, Flowise nodes, and wallet runtimes.
---

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "x402 Wallet Signing Safety Pack",
  "applicationCategory": "DeveloperApplication",
  "operatingSystem": "Web",
  "description": "Paid x402 wallet safety decision pack for agents, MCP tools, Flowise nodes, and wallet runtimes: EIP-712, Permit2, calldata, approval, x402 quote policy, receipt evidence, and enforcement payload in one Base USDC result.",
  "url": "https://go165.github.io/gpt55-x402-gateway/wallet-signing-safety-pack.html",
  "codeRepository": "https://github.com/go165/gpt55-x402-gateway",
  "downloadUrl": "https://github.com/go165/gpt55-x402-gateway/tree/main/examples/wallet-signing-safety-pack",
  "offers": { "@type": "Offer", "name": "wallet-signing-safety-pack", "price": "0.018", "priceCurrency": "USD", "url": "https://gpt55.558686.xyz/v1/paid/wallet-signing-safety-pack" },
  "keywords": "x402, wallet-signing-safety-pack, wallet security, agent payment safety, EIP-712, Permit2, EVM calldata, approval risk, MCP, Flowise, Base USDC"
}
</script>

# x402 Wallet Signing Safety Pack

Use this page when an agent, wallet UI, MCP tool, or Flowise node is about to sign typed data, approve a spender, send calldata, or pay an x402 quote and needs one allow/manual-review/deny packet before value moves.

## Live Assets

- Product page: https://gpt55.558686.xyz/x402/wallet-signing-safety-pack
- Product JSON: https://gpt55.558686.xyz/x402/wallet-signing-safety-pack.json
- Paid endpoint: https://gpt55.558686.xyz/v1/paid/wallet-signing-safety-pack
- GitHub example: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/wallet-signing-safety-pack
- Paid result shape: https://github.com/go165/gpt55-x402-gateway/blob/main/examples/wallet-signing-safety-pack/paid-result-shape.json
- Wallet first-purchase center: https://gpt55.558686.xyz/x402/wallet-prepay-first-purchase

## Quote-only Check

```bash
node examples/wallet-signing-safety-pack/check-wallet-signing-safety-pack.mjs
ROUTE_ID=wallet-signing-safety-pack MAX_USDC=0.02 node first-payment-client.mjs
```

Quote-only mode does not use private keys, sign, pay, broadcast, register, or do KYC.

Expected quote:

- price: `$0.018`
- amount: `18000` atomic USDC
- network: `eip155:8453`
- payTo: `0x1f0130669ca6fd02e025a984cc038f139df19a2f`

## What The Paid Result Gives

After a real buyer-owned x402 payment, the paid JSON includes `decision`, `riskLevel`, `riskFlags`, `paymentPolicyDecision`, `paymentPolicyInputs`, `agentEnforcementPayload`, `receiptEvidence`, `buyerActionChecklist`, `purchaseResultCard`, and `repeatPurchaseContract`.

`agentEnforcementPayload` is the reusable part: copy it into MCP, Flowise, or wallet runtime guard examples before the next sign/pay action.

## Buyer-owned Payment Path

```bash
git clone https://github.com/go165/gpt55-x402-gateway.git && cd gpt55-x402-gateway
npm install
npm run first-payment:root
ROUTE_ID=wallet-signing-safety-pack MAX_USDC=0.02 node first-payment-client.mjs
PAY_REAL_X402=1 ROUTE_ID=wallet-signing-safety-pack MAX_USDC=0.02 EVM_PRIVATE_KEY=0x... node first-payment-client.mjs
```

The service never receives a private key. The buyer client creates `X-PAYMENT` locally only after amount, network, `payTo`, and spend-cap checks pass.

## Repeat Purchase Trigger

Buy again for new typed data, a new spender, a new Permit or Permit2 request, a new calldata approval, a new wallet runtime policy, or a changed x402 prepay policy.

