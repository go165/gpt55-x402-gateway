---
title: x402 Settlement Dispute Evidence Lockbox
description: Premium receipt and dispute evidence lockbox for x402 buyers, sellers, and agent payment auditors.
---

# x402 Settlement Dispute Evidence Lockbox

Use this when a buyer, seller, or payment auditor needs a structured evidence packet for a disputed x402 payment, missing receipt, stale result, or settlement mismatch.

## Live Assets

- Product page: https://gpt55.558686.xyz/x402/settlement-dispute-evidence-lockbox
- Product JSON: https://gpt55.558686.xyz/x402/settlement-dispute-evidence-lockbox.json
- Paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-settlement-dispute-evidence-lockbox
- x402 discovery: https://gpt55.558686.xyz/.well-known/x402
- Pricing: https://gpt55.558686.xyz/pricing.json

## Paid Result

The paid result is designed to return an evidence lockbox: receipt fields, transaction proof checklist, route metadata, paid response hash, dispute classification, missing evidence list, buyer/seller packet, and retention policy.

## Quote-first Policy

Fetch the paid endpoint without a payment header first. Verify the live HTTP `402` quote before payment:

- price: `$8.90`
- amount: `8900000` atomic USDC
- network: `eip155:8453`
- payTo: `0x1f0130669ca6fd02e025a984cc038f139df19a2f`

Do not send private keys, seed phrases, custody credentials, exchange logins, or confidential legal files to the service.
