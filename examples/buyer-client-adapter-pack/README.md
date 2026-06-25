# x402 Buyer Client Adapter Pack

Quote-only buyer check for the x402 Buyer Client Adapter Pack.

This example does not use a private key, does not sign, does not pay, and does not require account registration or KYC. It reads the public product JSON, asks the live paid endpoint for an HTTP `402` quote, and verifies amount, network, asset, `payTo`, and paid result fields.

## Run

```bash
npm run buyer-client-adapter:quote
```

Expected result:

- `paymentSent` is `false`
- `safeToConsiderPayment` is `true` when the live quote matches policy
- quoted amount is `12000` atomic USDC (`$0.012`)
- the public JSON says `privateKeySentToService: false`
- the public JSON says `paymentSentByThisService: false`
- paid result is expected to include `quoteValidationPolicy`, `environmentContract`, `nodeFetchClient`, `pythonHttpxOutline`, `mcpWrapperConfig`, `sameRequestRetryChecklist`, `receiptCapturePolicy`, and `failureStopConditions`

## What A Buyer Gets After Payment

After a buyer-owned x402 payment, the paid endpoint returns a route-specific client adapter pack:

- `quoteValidationPolicy`: local rules for amount, `payTo`, network, asset, body, and spend cap
- `environmentContract`: local environment variables and private-key handling rules
- `nodeFetchClient`: copy-paste Node payment client shape for buyer-owned wallets
- `pythonHttpxOutline`: Python implementation outline
- `mcpWrapperConfig`: MCP wrapper policy for paid tool calls
- `sameRequestRetryChecklist`: exact quote-to-`X-PAYMENT` retry rules
- `receiptCapturePolicy`: receipt headers to store before using the paid result
- `failureStopConditions`: when not to pay or retry

Real payment is intentionally outside this example. Use a buyer-owned x402 client only after the quote matches the policy and the buyer intentionally enables payment.
