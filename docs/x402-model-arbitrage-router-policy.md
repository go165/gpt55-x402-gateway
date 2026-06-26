---
title: x402 Model Arbitrage Router Policy
description: Premium model-routing policy for paid AI agents balancing cost, quality, latency, fallback, and receipt evidence.
---

# x402 Model Arbitrage Router Policy

Use this when an AI agent, MCP runtime, or paid API buyer needs a routing policy that chooses between models without losing spend control or receipt traceability.

## Live Assets

- Product page: https://gpt55.558686.xyz/x402/model-arbitrage-router-policy
- Product JSON: https://gpt55.558686.xyz/x402/model-arbitrage-router-policy.json
- Paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-model-arbitrage-router-policy
- x402 discovery: https://gpt55.558686.xyz/.well-known/x402
- Pricing: https://gpt55.558686.xyz/pricing.json

## Paid Result

The paid result is designed to return a model-router policy: cost/quality thresholds, latency fallback rules, provider allowlists, budget caps, receipt evidence schema, evaluation gates, and buyer-owned failover controls.

## Quote-first Policy

Fetch the paid endpoint without a payment header first. Verify the live HTTP `402` quote before payment:

- price: `$9.90`
- amount: `9900000` atomic USDC
- network: `eip155:8453`
- payTo: `0x1f0130669ca6fd02e025a984cc038f139df19a2f`

Do not send provider API keys, private keys, model account credentials, or custody secrets to the service.
