# AgentCore / MCP buyer quickstart for GPT-5.5 x402

This quickstart is for an agent runtime, MCP client, or wallet policy layer that wants to evaluate a paid x402 endpoint before spending Base USDC.

It uses the live GPT-5.5 x402 Agent Commerce Suite:

- Product page: https://gpt55.558686.xyz/x402/agent-commerce-suite
- Machine JSON: https://gpt55.558686.xyz/x402/agent-commerce-suite.json
- Paid risk score endpoint: https://gpt55.558686.xyz/v1/tools/x402-buyer-prepay-risk-score

## Buyer flow

1. Read the Agent Commerce Suite JSON.
2. Pick the `prepay-risk-decision` buyer path.
3. Fetch the paid risk-score endpoint without a payment header.
4. Decode the live 402 quote.
5. Check amount, network, asset, and payTo against local policy.
6. Let your own wallet or x402 client decide whether to pay.

This example never uses a private key, never signs, never pays, and never broadcasts a transaction.

## Run

```bash
node agentcore-mcp-buyer-policy.mjs
```

Expected result:

- `safeToConsiderPayment: true`
- `amountAtomic: "6000"`
- `priceUsd: 0.006`
- `network: "eip155:8453"`
- `payTo: "0x1f0130669ca6fd02e025a984cc038f139df19a2f"`

## Why this matters

Most quote probes do not convert because the buyer still has unanswered questions:

- Is this the expected seller wallet?
- Is this Base USDC?
- Is the amount inside my budget?
- Is the endpoint returning a normal x402 quote?
- What JSON do I get after payment?

This quickstart answers the prepayment part so an agent runtime can move from "interesting endpoint" to "policy-approved payment candidate".

Only externally settled x402 payments from non-self buyers count as revenue. Quote-only runs are not revenue.
