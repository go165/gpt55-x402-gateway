# Wallet Signing Safety Router Example Pack for x402 Agents

Copy-paste routing pack for wallets, MCP tools, Flowise agents, and DeFi automations that need to choose the right x402 paid safety check before paying, signing calldata, signing EIP-712 typed data, or reviewing standing approvals.

## Live Assets
- Public page: https://gpt55.558686.xyz/x402/wallet-signing-risk-kit
- Source kit JSON: https://gpt55.558686.xyz/x402/wallet-signing-risk-kit.json
- Example pack JSON: https://gpt55.558686.xyz/x402/wallet-signing-risk-kit/example-pack.json
- MCP router TypeScript: https://gpt55.558686.xyz/x402/wallet-signing-risk-kit/mcp-wallet-safety-router.ts
- Pay-to address: 0x1f0130669ca6fd02e025a984cc038f139df19a2f
- Network: eip155:8453

## Routing Rules
### prepay-quote-guard
- Trigger: Before an agent pays any x402 endpoint.
- Endpoint: https://gpt55.558686.xyz/v1/tools/x402-prepay-trust-check
- Price: $0.004 USDC on eip155:8453
- Required inputs: url, method, max_price_usd, expected_network, expected_asset
- Output signals: decision, riskLevel, amountAtomic, payTo, network, asset, latencyMs, warnings

### evm-calldata-risk
- Trigger: Before a wallet or agent signs transaction calldata.
- Endpoint: https://gpt55.558686.xyz/v1/paid/evm-transaction-risk-decoder
- Price: $0.01 USDC on eip155:8453
- Required inputs: to, data, value, chain
- Output signals: riskLevel, riskFlags, selector, method, decoded, warnings, checklist

### eip712-typed-data-risk
- Trigger: Before a wallet or agent signs eth_signTypedData, Permit, Permit2, or transferWithAuthorization payloads.
- Endpoint: https://gpt55.558686.xyz/v1/paid/eip712-signature-risk-decoder
- Price: $0.01 USDC on eip155:8453
- Required inputs: typed_data, chain
- Output signals: riskLevel, riskFlags, primaryType, domain, decoded, warnings, checklist

### standing-approval-risk
- Trigger: After wallet connection, before treasury actions, or before preparing revoke transactions.
- Endpoint: https://gpt55.558686.xyz/approval-risk-auditor/entrypoints/audit_approvals/invoke
- Price: $0.01 USDC on eip155:8453
- Required inputs: wallet, chains, stale_days
- Output signals: riskLevel, summary, riskFlags, approvals, unsignedRevokeCalldata, warnings

## Quote-Only Curl Checks
These commands intentionally omit X-PAYMENT so the caller can inspect the live 402 quote before spending.

```bash
curl -i "https://gpt55.558686.xyz/v1/tools/x402-prepay-trust-check?url=https%3A%2F%2Fgpt55.558686.xyz%2Fv1%2Fx402-ping&method=GET&expected_network=eip155%3A8453&expected_asset=USDC&max_price_usd=0.01"
curl -i "https://gpt55.558686.xyz/v1/paid/eip712-signature-risk-decoder?typed_data=%7B%22domain%22%3A%7B%22chainId%22%3A8453%7D%2C%22primaryType%22%3A%22Permit%22%2C%22message%22%3A%7B%22spender%22%3A%220x1111111111111111111111111111111111111111%22%7D%2C%22types%22%3A%7B%22Permit%22%3A%5B%7B%22name%22%3A%22spender%22%2C%22type%22%3A%22address%22%7D%5D%7D%7D&chain=base"
curl -i "https://gpt55.558686.xyz/v1/paid/evm-transaction-risk-decoder?to=0x0000000000000000000000000000000000000000&data=0x&chain=base"
curl -i "https://gpt55.558686.xyz/approval-risk-auditor/entrypoints/audit_approvals/invoke?wallet=0x0000000000000000000000000000000000000001&chains=base&stale_days=90"
```

## Buyer Checklist
- Never send private keys, seed phrases, or wallet secrets to any safety check.
- Quote without X-PAYMENT first; pay only after amount, network, asset, and payTo match policy.
- Use calldata decoder for transaction data and EIP-712 decoder for typed data; do not treat them as interchangeable.
- Treat unsigned revoke calldata as review material only; signing and broadcasting must happen in the buyer wallet.
- Log quote, endpoint, requestId, riskLevel, riskFlags, and receipt URL when your client pays.

## Directory Copy
Title: x402 Wallet Signing Safety Router

Category: wallet-security / agent-payment-safety

Copy-paste x402 wallet safety router for agents and MCP tools: quote-first prepay guard, EVM calldata risk decoder, EIP-712/Permit2 typed-data risk decoder, and approval-risk auditor. Uses Base USDC x402 paid checks with no custody, no private keys, and no transaction broadcast.

Tags: wallet-security, wallet-risk, signing-safety, agent-payment-safety, x402-prepay, eip712, permit2, evm-calldata, approval-risk, mcp, flowise, base-usdc
