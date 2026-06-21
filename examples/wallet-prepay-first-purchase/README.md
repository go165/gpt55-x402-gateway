# x402 Wallet and Prepay First Purchase

Quote the first wallet-safety and prepay-risk routes without paying.

This example is for buyers who need to inspect amount, payTo, network, asset, and paid-result shape before using their own x402-capable wallet/client.

```bash
node examples/wallet-prepay-first-purchase/check-wallet-prepay-first-purchase.mjs
```

It does not use private keys, sign, pay, broadcast, register, or do KYC.

Expected live policy:

- network: `eip155:8453`
- asset: `USDC`
- payTo: `0x1f0130669ca6fd02e025a984cc038f139df19a2f`
- first-purchase cap: `0.01` USDC

Use the result to decide which route a real buyer should pay with their own wallet:

- `buyer-prepay-risk-score` for agent payment policy.
- `wallet-signing-safety-pack` for one bundled sign/pay/manual-review decision.
- `eip712-signature-risk-decoder` for typed-data signing risk.
- `evm-transaction-risk-decoder` for calldata signing risk.
- `approval-risk-auditor` for existing approval exposure.

For the bundled route only:

```bash
node examples/wallet-signing-safety-pack/check-wallet-signing-safety-pack.mjs
```
