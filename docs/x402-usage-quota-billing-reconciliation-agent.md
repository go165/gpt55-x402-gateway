---
title: x402 Usage Quota Billing Reconciliation Agent
description: Premium billing operations agent that returns quota ledger schema, overage decision rules, billing reconciliation rows, invoice exception queues, cost center mapping, and usage cap enforcement policy.
---

# x402 Usage Quota Billing Reconciliation Agent

Premium billing operations agent that returns quota ledger schema, overage decision rules, billing reconciliation rows, invoice exception queues, cost center mapping, and usage cap enforcement policy.

## Live Assets

- Product page: https://gpt55.558686.xyz/x402/usage-quota-billing-reconciliation-agent
- Product JSON: https://gpt55.558686.xyz/x402/usage-quota-billing-reconciliation-agent.json
- Paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-usage-quota-billing-reconciliation-agent
- x402 discovery: https://gpt55.558686.xyz/.well-known/x402
- Pricing: https://gpt55.558686.xyz/pricing.json

## Paid Result

The paid result returns `quotaBillingReconciliationAgent`, `quotaLedgerSchema`, `overageDecisionRules`, `billingReconciliationRows`, `invoiceExceptionQueue`, `costCenterMapping`.

## Quote-first Policy

- price: `$28.90`
- amount: `28900000` atomic USDC
- network: `eip155:8453`
- payTo: `0x1f0130669ca6fd02e025a984cc038f139df19a2f`

Fetch the paid endpoint without an `X-PAYMENT` header first. Use the live HTTP `402` payment requirement as the authoritative amount, network, asset, and payTo before a buyer-owned wallet pays.

Do not send private keys, seed phrases, wallet passwords, exchange credentials, API keys, bearer tokens, or custody secrets to the service.
