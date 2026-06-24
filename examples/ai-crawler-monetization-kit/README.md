# x402 AI Crawler Monetization Kit Example

This example helps content sites, documentation sites, API publishers, and MCP services inspect the live paid quote for the AI crawler monetization kit before paying.

After a buyer-owned x402 payment, the paid kit returns a deployable monetization package: `protectedRoutes`, `x402DiscoveryDraft`, `robotsTxt`, `llmsTxt`, `edgeGatewayPolicy`, `mcpPaymentPolicy`, `receiptEvidenceSchema`, `conversionEventSchema`, and `copyPasteDeploymentPlan`.

Live assets:

- Kit page: https://gpt55.558686.xyz/x402/ai-crawler-monetization-kit
- Kit JSON: https://gpt55.558686.xyz/x402/ai-crawler-monetization-kit.json
- Paid endpoint: https://gpt55.558686.xyz/v1/paid/x402-crawler-monetization-kit
- x402 discovery: https://gpt55.558686.xyz/.well-known/x402

## Run

```bash
node check-ai-crawler-monetization-kit.mjs
```

The script requests an unauthenticated HTTP 402 quote for the paid kit and verifies the expected amount, network, asset, and payTo. It does not use a private key, sign, pay, broadcast, register, or do KYC.

## Expected Result

- `paymentSent: false`
- `status: 402`
- `amountAtomic: "19000"`
- `amountUsd: 0.019`
- `network: "eip155:8453"`
- `payTo: "0x1f0130669ca6fd02e025a984cc038f139df19a2f"`

Only externally settled x402 payments from non-self buyers count as revenue. Running this quote-only example is not revenue.
