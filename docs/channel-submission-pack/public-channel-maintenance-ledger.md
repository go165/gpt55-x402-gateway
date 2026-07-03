# Public Channel Maintenance Ledger

Last updated: 2026-07-03T15:55:00+08:00

This ledger records public external channel links for the five Beijing x402 projects: the older main model project `gpt55.558686.xyz` plus the four split projects. No secrets, payment headers, private keys, cookies, mailbox codes, or bearer tokens are stored here.

## Scope

- Projects: 5
- Split routes: 37 routes
- Domains: gpt55.558686.xyz, x402-utils.558686.xyz, x402-wallet.558686.xyz, x402-seller.558686.xyz, x402-key.558686.xyz
- Canonical main model public URL: https://gpt55.558686.xyz/x402/service

## Main Model Project Public Channels

| ID | Channel | Status | URL |
| --- | --- | --- | --- |
| github-repository | GitHub repository | current | https://github.com/go165/gpt55-x402-gateway |
| agenstry | Agenstry | current | https://agenstry.com/agents/gpt55.558686.xyz |
| a2a-registry-agent | A2A Registry agent card | source_fixed_registry_cache_pending | https://a2aregistry.org/agents/5acf7371-c956-40d3-ae37-ea7e0f7d42bb |
| claude-marketplaces | Claude Marketplaces / MCP Servers | needs_refresh | https://claudemarketplaces.com/mcp/xyz.558686.gpt55/token-gateway |
| lobehub | LobeHub MCP Servers | indexed_public | https://lobehub.com/mcp/go165-gpt55-x402-gateway |
| x402gle | x402gle | monitor | https://x402gle.com/servers/gpt55.558686.xyz |
| 402index-main | 402index main listing | indexed_public | https://402index.io/service/7cfa7b78-c02e-46a6-b1ea-74b8a448cda4 |
| awesome-x402-pr | Rug-Munch awesome-x402 PR #3 | open_pr | https://github.com/Rug-Munch-Media-LLC/awesome-x402/pull/3 |
| awesome-agentic-commerce-pr | awesome-agentic-commerce PR #22 | open_pr | https://github.com/damoahdominic/awesome-agentic-commerce/pull/22 |
| gold-402-pr | gold-402 PR #12 | closed_public_record | https://github.com/Haustorium12/gold-402/pull/12 |
| quillhash-web3-security-tools-pr | Quillhash Web3 Security Tools PR #11 | open_pr | https://github.com/Quillhash/Web3-Security-Tools/pull/11 |
| xpaysh-awesome-x402 | xpaysh awesome-x402 | current | https://github.com/xpaysh/awesome-x402 |
| namixai-awesome-x402 | namixai awesome-x402 fork | fork_mirror_indexed | https://github.com/namixai/awesome-x402 |
| dario933-awesome-x402 | dario933 awesome-x402 fork | fork_mirror_indexed | https://github.com/dario933/awesome-x402 |
| apihub-current | APIHub current marketplace listing | indexed_public | https://apihub.io/marketplace/gpt55-x402-agent-tools |
| apihub-stale-external | APIHub stale auto-indexed external page | stale_public_cache_not_updated | https://apihub.io/marketplace/external/x402_55877d4aef1a |
| pulsemcp | PulseMCP | monitor | https://www.pulsemcp.com/servers/go165-token-gateway |
| mcpservers | mcpservers.org / Awesome MCP Servers | monitor | https://mcpservers.org/es/servers/go165/gpt55-x402-gateway |
| github-pages | GitHub Pages | current | https://go165.github.io/gpt55-x402-gateway |

## Search Evidence

| Source | Query / item | Result | Evidence |
| --- | --- | --- | --- |
| Google direct request | gpt55 558686 | blocked_by_google_js_challenge | https://www.google.com/search?q=gpt55+558686&num=100&hl=en |
| Exa fallback | gpt55 558686 / "gpt55.558686.xyz" | screened 100 results per query | agent-reach Exa web_search_exa |
| Google top-result channel supplied by user | A2A Registry agent card | source_fixed_registry_cache_pending | https://a2aregistry.org/agents/5acf7371-c956-40d3-ae37-ea7e0f7d42bb |
| Newly added screened-in channel | Quillhash Web3 Security Tools PR #11 | open_pr | https://github.com/Quillhash/Web3-Security-Tools/pull/11 |

Screened-out examples include official GPT-5.5 model pages, unrelated #558686 color pages, unrelated Heytraction GPT55 product pages, and unrelated GPT55X profile spam pages.

## Split Project x402scan

Submission URL: https://www.x402scan.com/resources/register

| Project | Domain | Resources | Result | Detail page |
| --- | --- | ---: | --- | --- |
| utilityTools | x402-utils.558686.xyz | 14 | successfully_registered_14_of_14_resources | https://www.x402scan.com/server/2a06cf8f-dfdc-4ae6-b16e-5bbcfe0d5588 |
| walletTools | x402-wallet.558686.xyz | 8 | successfully_registered_8_of_8_resources | https://www.x402scan.com/server/96136b25-3ca6-4e90-9519-4f472c2aa001 |
| sellerGrowth | x402-seller.558686.xyz | 9 | successfully_registered_9_of_9_resources | https://www.x402scan.com/server/536d0b31-f984-45e1-be06-bca49024c3a5 |
| keyUrlTools | x402-key.558686.xyz | 6 | successfully_registered_6_of_6_resources | https://www.x402scan.com/server/8e083977-59a3-4090-b96c-c34145233105 |

## Split Project 402index

- Submission URL: https://402index.io/api/v1/register
- Latest submission row: 2026-07-03T07:30:16.761Z
- Accepted or unchanged route count: 37
- Note: api-codex-key-pack-500 accepted with HTTP 201 after earlier timeout

## Split Project x402scout

- Submission URL: https://x402scout.com/register
- Discovery URL: https://x402scout.com/.well-known/x402-discovery
- Latest discovery match count: 37

## Stale Information Corrections

| Old / stale information | Current information | Maintenance action |
| --- | --- | --- |
| GPT-5.5 x402 API Gateway | GPT55 x402 Agent Tools or GPT55 x402 Token Gateway, depending on channel context | Use current canonical service hub and avoid old-only gateway wording in future updates. |
| 64 tools | 100 MCP tools where the main gateway MCP facade is described | Claude Marketplaces style listings should be refreshed or annotated if the channel permits updates. |
| three Beijing split projects only | five Beijing x402 projects: main model gateway plus utils, wallet, seller, and key-url packs | Use this ledger as the shared public-channel maintenance source. |
| key-url project pending x402scan listing | x402-key.558686.xyz x402scan detail page active with 6 resources | Use https://www.x402scan.com/server/8e083977-59a3-4090-b96c-c34145233105 for public channel references. |
| A2A Registry cached agent-card price text: compact/long $0.110876 and max $0.523889 | source agent-card prices: compact $0.0001, long $0.002134, max $0.066667 | Source fixed on production; A2A duplicate registration returns HTTP 409, so monitor/request re-fetch until cache updates. |
| APIHub external auto-index page: 14 endpoints and $0.0010-$0.0040 old low-price route copy | APIHub current marketplace listing and owned service hub metadata | Treat https://apihub.io/marketplace/external/x402_55877d4aef1a as stale cache evidence; promote https://apihub.io/marketplace/gpt55-x402-agent-tools only when referencing APIHub. |
| awesome-x402 fork mirrors listed as if they were owned submission targets | namixai/dario933 are public fork/mirror readbacks of the GPT55 wallet-safety listing | Record them for search coverage, but update the upstream source listing/PR rather than editing forks. |

## Maintenance Rules

- Re-run external channel refresh after route count, OpenAPI, pricing, homepage positioning, payment address, support contact, or public asset changes.
- Update this ledger together with `directory-channel-registry.json`, `submission-pack.json`, `priority-execution-queue.json`, and `x402-split-projects-execution-pack.md`.
- No secrets or payment headers in channel records. Store only public URLs, channel states, route counts, and public evidence links.
- Verification commands: `node scripts/test-public-channel-maintenance-ledger.mjs`, `node scripts/test-key-url-channel-records.mjs`, and public readback of changed channel pages.
