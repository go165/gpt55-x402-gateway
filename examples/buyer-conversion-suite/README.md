# x402 Buyer Conversion Suite Example

This example helps an agent, wallet, MCP client, or x402 seller choose the safest first paid URL without sending a payment header.

Live suite:

- HTML: https://gpt55.558686.xyz/x402/buyer-conversion-suite
- JSON: https://gpt55.558686.xyz/x402/buyer-conversion-suite.json
- x402 discovery: https://gpt55.558686.xyz/.well-known/x402
- live prices: https://gpt55.558686.xyz/x402/live-prices.json

## Run

```bash
node choose-first-purchase.mjs
```

The script only fetches public JSON and unauthenticated HTTP 402 quotes. It does not use private keys, sign, pay, broadcast, register, or do KYC.

## What To Check Before Paying

- `amount` is within your spend cap.
- `payTo` matches the suite policy.
- `network` is Base, `eip155:8453`.
- The paid URL matches the buyer intent.
- The expected result is useful enough to justify the first purchase.

## First-Purchase Paths

- Seller mini-check: cheapest seller-readiness first paid check.
- Buyer prepay risk score: safest first decision for an agent or wallet before paying another x402 endpoint.
- MCP integration kit: copyable integration hints for MCP or agent runtimes.
- Seller intelligence bundle: higher-value upgrade after the mini-check proves fit.
