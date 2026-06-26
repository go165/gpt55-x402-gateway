---
title: x402 Agent Treasury Rebalancing Policy
description: Premium treasury rebalancing policy pack for buyer-owned x402 agents, MCP clients, and wallet operators.
---

# x402 Agent Treasury Rebalancing Policy

Use this when an agent treasury, wallet operator, or MCP buyer needs a paid policy package before treasury funds move between wallets, routes, or payment budgets.

## Live Assets

- Product page: https://gpt55.558686.xyz/x402/agent-treasury-rebalancing-policy
- Product JSON: https://gpt55.558686.xyz/x402/agent-treasury-rebalancing-policy.json
- Paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-agent-treasury-rebalancing-policy
- x402 discovery: https://gpt55.558686.xyz/.well-known/x402
- Pricing: https://gpt55.558686.xyz/pricing.json

## Paid Result

The paid result is designed to return executable treasury policy artifacts: rebalancing guardrails, signer approval gates, wallet spend caps, route allowlists, evidence requirements, receipt checks, rollback rules, and a buyer-owned execution checklist.

## Quote-first Policy

Fetch the paid endpoint without a payment header first. Verify the live HTTP `402` quote before payment:

- price: `$12.90`
- amount: `12900000` atomic USDC
- network: `eip155:8453`
- payTo: `0x1f0130669ca6fd02e025a984cc038f139df19a2f`

Do not send private keys, seed phrases, exchange credentials, custody credentials, or signer secrets to the service.
