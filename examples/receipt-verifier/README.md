# x402 Receipt Verifier

This verifies the evidence a buyer receives after a real x402 payment.

It does not use a private key, does not sign, and does not send payment. It only audits a receipt JSON that already exists.

## Run With The Sample

```bash
npm run receipt:verify
```

## Run With A Real Receipt URL

After a buyer-owned payment, copy the `x-x402-receipt-url` response header:

```bash
npm run receipt:verify -- --receipt-url https://gpt55.558686.xyz/x402/receipts/{receiptId}
```

Optional policy:

```bash
EXPECTED_ROUTE=/v1/paid/wallet-signing-safety-pack MAX_USDC=0.02 npm run receipt:verify -- --receipt-url https://gpt55.558686.xyz/x402/receipts/{receiptId}
```

## What It Checks

- `receiptHash` recomputes from stable JSON.
- `actionRef` recomputes from `verification.actionPreimage`.
- `verification.digest` matches `actionRef`.
- `network` is `eip155:8453`.
- `asset` is `USDC`.
- `payTo` is `0x1f0130669ca6fd02e025a984cc038f139df19a2f`.
- `amountUsd` is above zero and under the local cap.
- `transaction` and `receiptUrl` are present.

Only externally settled x402 payments from non-self buyers count as revenue.
