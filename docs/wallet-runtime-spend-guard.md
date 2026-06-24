---
title: x402 Wallet Runtime Spend Guard
description: Buyer-owned runtime spend guard for x402 wallets, MCP clients, Flowise nodes, and agent wallets.
---

# x402 Wallet Runtime Spend Guard

Use this when a buyer-owned wallet, agent, MCP client, or Flowise node already has a live x402 quote and needs a final runtime decision before money moves.

## Live Assets

- Product page: https://gpt55.558686.xyz/x402/wallet-runtime-spend-guard
- Product JSON: https://gpt55.558686.xyz/x402/wallet-runtime-spend-guard.json
- Paid endpoint: https://gpt55.558686.xyz/v1/paid/wallet-runtime-spend-guard
- OpenAPI path: https://gpt55.558686.xyz/openapi.json
- GitHub example: https://github.com/go165/gpt55-x402-gateway/tree/main/examples/wallet-runtime-spend-guard
- x402 discovery: https://gpt55.558686.xyz/.well-known/x402

## Paid Result

The paid guard returns `decision`, `budgetStatus`, `denyReasons`, `anomalyFlags`, `nextPaymentPolicy`, `spendLedgerEntry`, `runtimePolicyPackage`, `mcpGuardConfig`, `mcpGuardConfigJson`, `flowiseGuardConfig`, `flowiseGuardSnippet`, `auditLogSchema`, `buyerCopyPasteSteps`, `runtimeGuardSnippet`, and `purchaseResultCard`.

`runtimePolicyPackage` is the main v2 output. It bundles the buyer-owned runtime decision, spend caps, expected `payTo` / network / asset, copyable MCP guard JSON, a Flowise guard snippet, and the audit-log schema needed to store receipt evidence after payment.

## Quote-only Check

```bash
npm run wallet-runtime:quote
```

This checker sends no payment. It POSTs a sample wallet-runtime spend request, reads the HTTP `402` quote, and verifies amount, network, asset, and `payTo` before any buyer-owned x402 client decides whether to pay.

Expected quote: `12000` atomic USDC (`$0.012`) on `eip155:8453`, Base USDC, paid to `0x1f0130669ca6fd02e025a984cc038f139df19a2f`.

## Why This Exists

Most x402 examples prove that a buyer can pay once. Runtime buyers need a different guard: whether this specific wallet should pay this specific route now, under current budget, allowlist, receipt, and failure rules.

Buy again before every wallet-runtime payment, route change, budget burst, payTo/network drift, missing receipt event, or consecutive payment failure.
