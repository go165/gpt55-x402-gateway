# x402 Split Projects Execution Pack

External-write status: the user authorized free external writes for this run. x402scan Add Your API submissions were executed on `2026-07-02 13:38-13:42 +08:00` for utils, wallet, and seller, then on `2026-07-03 15:27 +08:00` for `x402-key.558686.xyz`. Browser-driven x402scan metadata refreshes for the upgraded split-project tool sets returned `14/14`, `8/8`, `9/9`, and `6/6` registration success. Route-level external channel upload now covers all four Beijing split projects: `402index` accepted all `37` route payloads after retrying key-url pack-500, and `x402scout` discovery reports all `37` routes discovered or accepted. Real self-paid x402 settle evidence is recorded for utils UUID, wallet receipt-gate-policy, and seller quote-inspector; all three used the configured PayAI facilitator, not the CDP Facilitator, and do not count as external revenue.

Shared public-channel maintenance source: `docs/channel-submission-pack/public-channel-maintenance-ledger.md` covers the five Beijing x402 projects: main `gpt55.558686.xyz`, utils, wallet, seller, and `x402-key.558686.xyz`.

## Scope

This pack covers the four standalone split projects on `558686.xyz`:

- x402 Utility Tools: https://x402-utils.558686.xyz/
- x402 Agent Wallet Tools: https://x402-wallet.558686.xyz/
- x402 Seller Growth Tools: https://x402-seller.558686.xyz/
- x402 API Key + URL Packs: https://x402-key.558686.xyz/

Keep the project boundaries separate:

- Utility Tools is a low-price deterministic tool bench.
- Agent Wallet Tools is wallet signing safety and agent payment control.
- Seller Growth Tools is directory rank, buyer conversion, and seller action planning.
- API Key + URL Packs is a one-time x402 checkout for OpenAI-compatible base URL, models URL, quota metadata, and paid-response-only API key delivery.

## Required Public Asset Check

Before any external write, verify each project asset returns HTTP 200 and contains no secrets:

- `/`
- `/.well-known/x402`
- `/openapi.json`
- `/route-catalog`
- `/route-catalog.json`
- `/pricing.json`
- `/server.json`
- `/directory-listing.json`
- `/directory-submission.json`
- `/channel-kit.json`
- `/llms.txt`
- `/sitemap.xml`

Latest read-only evidence:

- `2026-07-02 13:11 +08:00`: `x402-utils.558686.xyz` and `x402-wallet.558686.xyz` returned HTTP 200 for all 10 required paths; JSON assets parsed.
- `2026-07-02 13:13 +08:00`: `x402-seller.558686.xyz` returned HTTP 200 for all 10 required paths; JSON assets parsed.
- `2026-07-02 13:37 +08:00`: three public `/openapi.json` assets exposed x402scan-usable input schema: POST routes have JSON `requestBody` schemas and GET routes have query parameter schemas.
- Strong sensitive-marker scans across the required public assets had no hits for secret-like `sk-` keys, bearer tokens, private-key blocks, payer private-key names, seed32 references, or Solana seed-format markers.
- Wallet retry note: a previous transient 502 on `/channel-kit.json` and `/llms.txt` recovered on retry; broad `sk-` matches were false positives and should not be treated as secret exposure without the strong-regex hit.
- `2026-07-02 13:11 +08:00`: `https://www.x402scan.com/resources` returned HTTP 200; the main GPT55 listing was present, but `x402-utils.558686.xyz`, `x402-wallet.558686.xyz`, and `x402-seller.558686.xyz` were not found.
- `2026-07-02 16:37 +08:00`: x402scan `/resources?search=gpt55` rendered page body included `gpt55.558686.xyz`, `x402-utils.558686.xyz`, `x402-wallet.558686.xyz`, and `x402-seller.558686.xyz`; each split-project x402scan detail page returned HTTP 200 with the expected project title/domain. TryPoncho merchant pages for the three split-project domains still returned HTTP 404.
- `2026-07-03 02:12-02:16 +08:00`: live browser checks through the x402scan register flow and detail pages discovered `14` utility routes, `8` wallet routes, and `9` seller routes from OpenAPI, then rendered the updated detail pages with the current resource counts and upgraded tool descriptions. Text-extraction mirrors may lag, but the browser-visible pages were current.
- `2026-07-03`: local route-catalog asset pass added a visible `/route-catalog` page and machine-readable `/route-catalog.json` for each split project, using live sample request/response examples generated from the current tool executors.
- `2026-07-03 13:06 +08:00`: `SPLIT_PROJECT_FORCE_RESUBMIT=1 node scripts/submit-split-projects-channels.mjs` forced a corrected 402index refresh after repairing utils price/canary copy back to `$0.0001`. 402index accepted all `31/31` split-project route payloads with HTTP 201, and `x402scout` skipped all `31` as already discovered.
- `2026-07-03 13:08-13:11 +08:00`: a third live browser pass reconfirmed x402scan registration after paid-settle evidence sync and the utils `$0.0001` copy repair. The register flow returned `Successfully registered 14 of 14 resources`, `Successfully registered 8 of 8 resources`, and `Successfully registered 9 of 9 resources`; detail page readback returned HTTP 200 with project names and key upgraded routes present.
- `2026-07-03 15:27-15:30 +08:00`: the fourth split project, `x402-key.558686.xyz`, was submitted through x402scan Add Your API. The browser register flow returned `Successfully registered 6 of 6 resources`, and detail page https://www.x402scan.com/server/8e083977-59a3-4090-b96c-c34145233105 rendered all six API key quota pack routes.
- `2026-07-03 15:30 +08:00`: `node scripts/submit-split-projects-channels.mjs` retried the only prior `402index` miss (`api-codex-key-pack-500`) and received HTTP 201. The latest log row covers all four projects and `37` routes; `x402scout` discovery match count is `37`.
- `2026-07-03`: the three split-project OpenAPI assets now publish `info.contact.email = ops@400860.xyz`, and `server.json`, `directory-submission.json`, `channel-kit.json`, and `route-catalog.json` expose the same support contact for reviewer workflows.

## Real Paid-Settle Evidence

- `2026-07-02 14:42:58 +08:00`: user-approved self-payment to `GET https://x402-utils.558686.xyz/v1/tools/uuid?count=1` returned HTTP 200 and paid tool output.
- Amount: `100` atomic USDC (`$0.0001`) on `eip155:8453`.
- Payer: `0x2f71C92945cA36cFC10c4c1d19A8d0389dC20e8F`.
- PayTo: `0x1f0130669ca6fd02e025a984cc038f139df19a2f`.
- Transaction: `0xd5857fe58cc7e3ca74c027aae5e40ca038b9eb4ec2b4f4b992effa10ae81ee2c`.
- Base receipt check: `status=0x1`, block `0x2ddd5c8`.
- Evidence file on the Beijing server: `/home/ubuntu/gpt55-token-gateway/logs/x402-self-pay/utils-uuid-self-pay-20260702T064248817Z.json`.
- Facilitator boundary: split projects currently use `https://facilitator.payai.network`; this is real paid-settle evidence but not CDP Facilitator evidence.
- Revenue boundary: self-payments and test payments do not count as external revenue.
- `2026-07-03 12:29:11 +08:00`: self-payment to `POST https://x402-wallet.558686.xyz/v1/tools/receipt-gate-policy` returned HTTP 200 and settled for `9000` atomic USDC (`$0.009`), tx `0x29748d3ccd0bf7ea954acf66503a535f7958924fe95c955a78fcb4c8a8ad47de`; evidence files are `logs/split-project-self-pay/wallet/all-services-test-wallet-20260703T042901169Z.jsonl` and `.summary.json`.
- `2026-07-03 12:20:49 +08:00`: self-payment to `GET https://x402-seller.558686.xyz/v1/tools/x402-quote-inspector` returned HTTP 200 and settled for `500` atomic USDC (`$0.0005`), tx `0xd56ecb0c7c12f7b2f827fa0fbd732013c4013006f67a83ce982b878d07b4634c`; evidence files are `logs/split-project-self-pay/seller/all-services-test-wallet-20260703T042038323Z.jsonl` and `.summary.json`.

## Executed x402scan Submissions

- `x402scan-register-utils-tools`: submitted `x402-utils.558686.xyz` at `2026-07-02 13:38:03 +08:00`; initial result `Successfully registered 9 of 9 resources`; detail page https://www.x402scan.com/server/2a06cf8f-dfdc-4ae6-b16e-5bbcfe0d5588; merchant page https://tryponcho.com/m/x402-utils.558686.xyz.
- `x402scan-register-wallet-tools`: submitted `x402-wallet.558686.xyz` at `2026-07-02 13:40:22 +08:00`; initial result `Successfully registered 5 of 5 resources`; detail page https://www.x402scan.com/server/96136b25-3ca6-4e90-9519-4f472c2aa001; merchant page https://tryponcho.com/m/x402-wallet.558686.xyz.
- `x402scan-register-seller-growth`: submitted `x402-seller.558686.xyz` at `2026-07-02 13:42:11 +08:00`; initial result `Successfully registered 5 of 5 resources`; detail page https://www.x402scan.com/server/536d0b31-f984-45e1-be06-bca49024c3a5; merchant page https://tryponcho.com/m/x402-seller.558686.xyz.
- `x402scan-register-utils-tools`: metadata refresh submitted at `2026-07-02 15:42:01 +08:00` after paid-settle evidence was added to public assets; result `Successfully registered 9 of 9 resources`; detail page remained https://www.x402scan.com/server/2a06cf8f-dfdc-4ae6-b16e-5bbcfe0d5588.
- `x402scan-register-utils-tools-upgrade-refresh`: browser-driven metadata refresh submitted at `2026-07-03 11:04 +08:00` after the deployed support-contact upgrade; the register flow returned `Successfully registered 14 of 14 resources`; detail page remained https://www.x402scan.com/server/2a06cf8f-dfdc-4ae6-b16e-5bbcfe0d5588.
- `x402scan-register-wallet-tools-upgrade-refresh`: browser-driven metadata refresh submitted at `2026-07-03 11:07 +08:00`; the register flow returned `Successfully registered 8 of 8 resources`; detail page remained https://www.x402scan.com/server/96136b25-3ca6-4e90-9519-4f472c2aa001.
- `x402scan-register-seller-growth-upgrade-refresh`: browser-driven metadata refresh submitted at `2026-07-03 11:08 +08:00`; the register flow returned `Successfully registered 9 of 9 resources`; detail page remained https://www.x402scan.com/server/536d0b31-f984-45e1-be06-bca49024c3a5.
- `x402scan-register-utils-tools-price-evidence-refresh`: browser-driven metadata refresh submitted at `2026-07-03 13:08 +08:00` after the utils `$0.0001` price/canary copy repair; the register flow returned `Successfully registered 14 of 14 resources`; detail page remained https://www.x402scan.com/server/2a06cf8f-dfdc-4ae6-b16e-5bbcfe0d5588.
- `x402scan-register-wallet-tools-paid-evidence-refresh`: browser-driven metadata refresh submitted at `2026-07-03 13:09 +08:00`; the register flow returned `Successfully registered 8 of 8 resources`; detail page remained https://www.x402scan.com/server/96136b25-3ca6-4e90-9519-4f472c2aa001.
- `x402scan-register-seller-growth-paid-evidence-refresh`: browser-driven metadata refresh submitted at `2026-07-03 13:11 +08:00`; the register flow returned `Successfully registered 9 of 9 resources`; detail page remained https://www.x402scan.com/server/536d0b31-f984-45e1-be06-bca49024c3a5.
- `x402scan-register-key-url-packs`: submitted `x402-key.558686.xyz` at `2026-07-03 15:27 +08:00`; result `Successfully registered 6 of 6 resources`; detail page https://www.x402scan.com/server/8e083977-59a3-4090-b96c-c34145233105; merchant page https://tryponcho.com/m/x402-key.558686.xyz.

## First Channel Drafts

Use these as remaining approval-gated targets:

- `agentic-market-utils-tools`
- `agentic-market-wallet-tools`
- `agentic-market-seller-growth`
- `coinbase-cdp-bazaar-utils-tools`
- `coinbase-cdp-bazaar-wallet-tools`
- `coinbase-cdp-bazaar-seller-growth`

Current evidence fit:

- `agentic-market-utils-tools`: real PayAI paid-settle evidence exists for the UUID route, but Agentic/Bazaar-style indexing still needs qualifying CDP/Bazaar indexing if that channel requires it.
- `coinbase-cdp-bazaar-utils-tools`: real PayAI paid-settle evidence exists but does not qualify as CDP Facilitator evidence.
- `agentic-market-wallet-tools` and `agentic-market-seller-growth`: real PayAI paid-settle evidence exists for the receipt-gate-policy and quote-inspector routes respectively, but Agentic/Bazaar-style indexing still needs qualifying CDP/Bazaar indexing if that channel requires it.
- `coinbase-cdp-bazaar-wallet-tools` and `coinbase-cdp-bazaar-seller-growth`: real PayAI paid-settle evidence exists but does not qualify as CDP Facilitator evidence.

## Approval Gate

- No paid submission or settlement for indexing without exact route and amount approval.
- No claim of CDP Facilitator evidence unless the route actually settles through the CDP Facilitator.
- No fake traffic, fake reviews, or duplicated unchanged submissions.
- No private keys, seeds, bearer tokens, or payment secrets in any listing.
