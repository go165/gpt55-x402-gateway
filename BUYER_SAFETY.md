# GPT-5.5 x402 Buyer Safety and Merchant Readiness

This repository points to live x402 endpoints for agents, wallets, and x402 sellers that need pre-payment checks before moving USDC.

## Buyer Safety Entry Points

- Wallet signing risk kit: https://gpt55.558686.xyz/x402/wallet-signing-risk-kit
- Wallet signing safety example pack: https://gpt55.558686.xyz/x402/wallet-signing-risk-kit/example-pack.json
- MCP wallet safety router TypeScript: https://gpt55.558686.xyz/x402/wallet-signing-risk-kit/mcp-wallet-safety-router.ts
- GitHub release package: https://github.com/go165/gpt55-x402-gateway/releases/tag/v2026.06.18-wallet-safety-router
- x402 prepay trust check: https://gpt55.558686.xyz/x402/prepay-trust-check
- EVM transaction risk decoder: https://gpt55.558686.xyz/x402/evm-transaction-risk-decoder
- EIP-712 signature risk decoder: https://gpt55.558686.xyz/x402/eip712-signature-risk-decoder
- Approval risk auditor: https://gpt55.558686.xyz/x402/approval-risk-auditor

## Paid x402 URLs

Fetch without `X-PAYMENT` first. The HTTP `402` response and `payment-required` header are the live quote.

```bash
curl -i "https://gpt55.558686.xyz/v1/paid/eip712-signature-risk-decoder?chain=base"
curl -i "https://gpt55.558686.xyz/v1/paid/evm-transaction-risk-decoder?to=0x0000000000000000000000000000000000000000&data=0x&chain=base"
curl -i "https://gpt55.558686.xyz/v1/tools/x402-prepay-trust-check?url=https%3A%2F%2Fgpt55.558686.xyz%2Fv1%2Fpaid%2Fchat-cdp&method=GET"
```

These checks do not ask for private keys and do not broadcast transactions.

## Copy-Paste Quote Probes

Use these to verify live pricing before any agent spends USDC. They intentionally omit `X-PAYMENT`.

## Wallet Safety Routing

Use the wallet signing safety example pack when an agent needs to decide which paid check to buy:

- About to pay an x402 endpoint: use the prepay trust check.
- About to sign EVM calldata: use the EVM transaction risk decoder.
- About to sign EIP-712 / Permit2 typed data: use the EIP-712 signature risk decoder.
- Reviewing existing approvals: use the approval risk auditor.

The example pack and TypeScript router are public copy-paste assets. They do not sign, broadcast, custody funds, or send private keys.

```bash
curl -i https://gpt55.558686.xyz/v1/chat/completions \
  -H 'content-type: application/json' \
  -d '{"model":"gpt-5.5","messages":[{"role":"user","content":"Say hi"}],"max_tokens":8}'

curl -i https://gpt55.558686.xyz/v1/chat/completions/long \
  -H 'content-type: application/json' \
  -d '{"model":"gpt-5.5","messages":[{"role":"user","content":"Summarize x402 in one paragraph"}],"max_tokens":256}'

curl -i "https://gpt55.558686.xyz/v1/paid/x402-seller-intel?url=https%3A%2F%2Fgpt55.558686.xyz&query=gpt-5.5%20x402"

curl -i "https://gpt55.558686.xyz/v1/paid/x402-growth-plan?url=https%3A%2F%2Fgpt55.558686.xyz&goal=increase%20paid%20x402%20buyer%20conversions"
```

## Merchant Readiness

- Merchant readiness overview: https://gpt55.558686.xyz/x402/merchant-readiness
- Seller intelligence report: https://gpt55.558686.xyz/v1/paid/x402-seller-intel
- Seller action plan: https://gpt55.558686.xyz/v1/paid/x402-growth-plan

Use these when reviewing whether an x402 or paid MCP API is buyer-ready: live quotes, pricing, OpenAPI, directory visibility, marketplace SEO, and copy-paste integration examples.
