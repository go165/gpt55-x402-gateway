# Workflow Template Checklist

Draft only. Do not submit workflow templates to n8n, Make, Pipedream, Zapier, or any public gallery without explicit approval.

Canonical service hub: https://gpt55.558686.xyz/x402/service

Prepared public templates:

- n8n: https://gpt55.558686.xyz/templates/n8n-x402-quote-workflow.json
- Make: https://gpt55.558686.xyz/templates/make-x402-quote-blueprint.json
- Pipedream: https://gpt55.558686.xyz/templates/pipedream-x402-quote-component.json

Template principle:

The default workflow must quote first and never spend by default. A buyer-owned wallet runtime should create X-PAYMENT only after amount, network, asset, payTo, and route are verified against buyer policy.

Checklist:

- Keep all secret values as placeholders.
- Confirm templates do not include private keys or bearer tokens.
- Confirm the first step fetches the route without X-PAYMENT.
- Confirm paid retry is gated by explicit approval.
- Do not submit templates to external galleries without approval.
