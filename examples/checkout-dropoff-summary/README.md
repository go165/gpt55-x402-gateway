# Checkout Drop-off Summary

Read-only x402 checkout diagnosis for the public GPT-5.5 gateway.

It answers one operational question:

> Are buyers only asking for quotes, or are payment headers reaching verify and settle?

Run against a JSONL access log:

```bash
ACCESS_LOG=logs/access.jsonl npm run checkout:dropoff
```

The script never signs, pays, submits directories, or calls a facilitator. It only parses local log rows and prints JSON.
