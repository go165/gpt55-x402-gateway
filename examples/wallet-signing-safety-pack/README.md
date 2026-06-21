# x402 Wallet Signing Safety Pack

Quote the bundled wallet signing safety pack without paying.

This first-purchase example is for wallets, agent runtimes, MCP clients, and Flowise nodes that need one paid decision pack for EIP-712, Permit2, calldata, approvals, and x402 prepay policy.

```bash
node examples/wallet-signing-safety-pack/check-wallet-signing-safety-pack.mjs
```

The check fetches public JSON and an unauthenticated HTTP 402 quote. It does not use private keys, sign, pay, broadcast, register, or do KYC.

Expected live policy:

- route: `wallet-signing-safety-pack`
- network: `eip155:8453`
- asset: `USDC`
- payTo: `0x1f0130669ca6fd02e025a984cc038f139df19a2f`
- advertised price: `$0.018`

After a real buyer pays with their own x402-capable client, the paid JSON should include `decision`, `riskLevel`, `riskFlags`, `checks.eip712`, `checks.transaction`, `checks.prepayPolicy`, `copyPastePolicy`, and `checklist`.

See [`paid-result-shape.json`](paid-result-shape.json) for the expected paid response fields before deciding whether to pay.

## Buyer-owned Payment Path

Quote-only checkout through the shared first-payment client:

```bash
ROUTE_ID=wallet-signing-safety-pack MAX_USDC=0.02 node ../x402-first-payment-client/first-payment-client.mjs
```

Real payment remains opt-in and must run only from a buyer-owned wallet environment:

```bash
PAY_REAL_X402=1 ROUTE_ID=wallet-signing-safety-pack MAX_USDC=0.02 EVM_PRIVATE_KEY=0x... node ../x402-first-payment-client/first-payment-client.mjs
```
