# x402 Payment Evidence Center

This example checks whether a buyer can safely consider a first x402 payment.

It is quote-only. It does not use a private key, does not sign, does not register, does not do KYC, and does not send payment.

## Run

```bash
npm run payment-evidence:quote
```

Check one route:

```bash
ROUTE_ID=wallet-signing-safety-pack npm run payment-evidence:quote
```

## What It Verifies

- The live paid URL returns HTTP `402`.
- `network` is `eip155:8453`.
- `payTo` is `0x1f0130669ca6fd02e025a984cc038f139df19a2f`.
- The amount matches the route's published first-purchase amount.
- The quote stays under the buyer spend cap.

## After A Real Buyer Pays

Save the paid JSON response plus these headers:

- `x-x402-receipt-id`
- `x-x402-receipt-url`

Then fetch the receipt URL and verify route, amount, network, payTo, transaction, actionRef, and receiptHash.

Quote-only runs are not revenue. Only externally settled x402 payments from non-self buyers count as revenue.
