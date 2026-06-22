# x402 Agent Payment Risk Gate

Buyer-side gate for agents and MCP clients that already see x402 quotes but need a clear yes/no rule before sending a real wallet-owned payment.

Live assets:

- Risk gate: https://gpt55.558686.xyz/x402/agent-payment-risk-gate
- Risk gate JSON: https://gpt55.558686.xyz/x402/agent-payment-risk-gate.json
- Safety control plane: https://gpt55.558686.xyz/x402/agent-payment-safety-control-plane.json
- First payment client: https://gpt55.558686.xyz/x402/first-payment-client
- Receipt verifier: https://gpt55.558686.xyz/x402/receipt-verifier

## Run

```bash
node examples/agent-payment-risk-gate/agent-payment-risk-gate.mjs
```

Optional MCP route:

```bash
ROUTE_ID=x402-mcp-integration-kit node examples/agent-payment-risk-gate/agent-payment-risk-gate.mjs
```

The script loads public JSON, fetches a live HTTP 402 quote, checks status, amount, network, `payTo`, spend cap, and receipt evidence requirements, then exits before payment.

It does not use a private key, sign, pay, broadcast, register, or do KYC.

## Expected Result

- `paymentSent: false`
- `decision.safeToPay: true` only when quote checks pass
- expected network: `eip155:8453`
- expected `payTo`: `0x1f0130669ca6fd02e025a984cc038f139df19a2f`
- first-purchase cap: `0.02` USDC

After an intentional buyer-owned payment, store `x-x402-receipt-id`, `x-x402-receipt-url`, and local evidence, then verify the receipt with:

```bash
npm run receipt:verify -- --receipt-url https://gpt55.558686.xyz/x402/receipts/{receiptId}
```

Quote-only runs are not revenue. Only externally settled x402 payments from non-self buyers count as revenue.
