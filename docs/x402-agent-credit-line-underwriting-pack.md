---
title: x402 Agent Credit Line Underwriting Pack
description: Premium finance risk agent that returns credit policy matrix, wallet funding thresholds, approval evidence packet, spend ramp schedule, repayment/settlement controls, and denial rules for agent wallets.
---

# x402 Agent Credit Line Underwriting Pack

Premium finance risk agent that returns credit policy matrix, wallet funding thresholds, approval evidence packet, spend ramp schedule, repayment/settlement controls, and denial rules for agent wallets.

## Live Assets

- Product page: https://gpt55.558686.xyz/x402/agent-credit-line-underwriting-pack
- Product JSON: https://gpt55.558686.xyz/x402/agent-credit-line-underwriting-pack.json
- Paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-agent-credit-line-underwriting-pack
- x402 discovery: https://gpt55.558686.xyz/.well-known/x402
- Pricing: https://gpt55.558686.xyz/pricing.json

## Paid Result

The paid result returns `creditLineUnderwritingPack`, `creditPolicyMatrix`, `walletFundingThresholds`, `approvalEvidencePacket`, `spendRampSchedule`, `repaymentControlRules`.

## Quote-first Policy

- price: `$29.90`
- amount: `29900000` atomic USDC
- network: `eip155:8453`
- payTo: `0x1f0130669ca6fd02e025a984cc038f139df19a2f`

Fetch the paid endpoint without an `X-PAYMENT` header first. Use the live HTTP `402` payment requirement as the authoritative amount, network, asset, and payTo before a buyer-owned wallet pays.

Do not send private keys, seed phrases, wallet passwords, exchange credentials, API keys, bearer tokens, or custody secrets to the service.
