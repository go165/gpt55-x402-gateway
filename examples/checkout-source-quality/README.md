# Checkout Source Quality

Read-only checkout source diagnosis for x402 quote-to-payment drop-off.

Use this when quote volume looks high but real settlement stays low. It answers a seller question that raw funnel counts cannot answer: are the quotes coming from likely buyers, monitors, indexers, or your own internal tests?

```bash
PRODUCT=walletSigningSafety ACCESS_LOG=logs/access.jsonl node examples/checkout-source-quality/checkout-source-quality.mjs
```

It groups recent quote traffic by IP and user-agent, separates likely monitors/internal traffic from potential buyers, and reports whether any source sent a payment header.

Example next-action output:

```json
{
  "product": "walletSigningSafety",
  "potentialBuyerQuotes": 165,
  "monitorOrInternalQuotes": 158,
  "paymentHeaders": 0,
  "nextAction": "Top potential buyer source is ...; inspect its entry path and give that source a shorter buyer-owned payment route."
}
```

Supported `PRODUCT` values:

- `walletSigningSafety`
- `mcpIntegrationKit`
- `sellerMiniCheck`
- `growthPlan`
- `sellerIntel`
- `translate`

This example never signs, pays, submits directory entries, or calls a wallet. It reads a local JSONL access log only.
