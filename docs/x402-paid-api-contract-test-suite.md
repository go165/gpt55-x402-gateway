---
title: x402 Paid API Contract Test Suite
description: Premium contract test suite for paid x402 API sellers and buyer-owned integration teams.
---

# x402 Paid API Contract Test Suite

Use this when a paid API seller, directory reviewer, or buyer integration team needs machine-checkable tests for quote, payment, settlement, receipt, and paid-result behavior.

## Live Assets

- Product page: https://gpt55.558686.xyz/x402/paid-api-contract-test-suite
- Product JSON: https://gpt55.558686.xyz/x402/paid-api-contract-test-suite.json
- Paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-paid-api-contract-test-suite
- x402 discovery: https://gpt55.558686.xyz/.well-known/x402
- Pricing: https://gpt55.558686.xyz/pricing.json

## Paid Result

The paid result is designed to return a runnable test contract: quote assertions, amount/network/payTo checks, same-request retry expectations, receipt header requirements, settlement evidence checks, CI gate config, and regression checklist.

## Quote-first Policy

Fetch the paid endpoint without a payment header first. Verify the live HTTP `402` quote before payment:

- price: `$11.90`
- amount: `11900000` atomic USDC
- network: `eip155:8453`
- payTo: `0x1f0130669ca6fd02e025a984cc038f139df19a2f`

Do not send private keys, API secrets, custody credentials, or buyer wallet secrets to the service.
