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
