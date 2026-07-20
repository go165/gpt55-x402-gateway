# Public Channel Maintenance Ledger

Last updated: 2026-07-20T15:10:00+08:00

This ledger records public external channel links for the five Beijing x402 projects: the older main model project `gpt55.558686.xyz` plus the four split projects. No secrets, payment headers, private keys, cookies, mailbox codes, or bearer tokens are stored here.

## Scope

- Projects: 5
- Split routes: 44 routes
- Domains: gpt55.558686.xyz, x402-utils.558686.xyz, x402-wallet.558686.xyz, x402-seller.558686.xyz, x402-key.558686.xyz
- Canonical main model public URL: https://gpt55.558686.xyz/x402/service

## Public Channel Metadata Audit

- Current service: GPT55 Model Gateway
- Default model: GPT-5.6 Luna Standard
- MCP tools: 32
- Primary offer: api-codex-key-pack-100 at $11.1112 for $100 quota

| ID | Current status | Service ID | Read back | URL | Evidence |
| --- | --- | --- | --- | --- | --- |
| github-repository | updated_and_current | n/a | 2026-07-20T15:00:00+08:00 | https://github.com/go165/gpt55-x402-gateway | Commit e7f8566 updates README, docs home, server.json, and 402index submission copy; repository description and topics now use GPT-5.6 and Key Pack 100. |
| github-pages | blocked_platform_build_stale_404 | n/a | 2026-07-20T15:25:58+08:00 | https://go165.github.io/gpt55-x402-gateway/ | Public URL returns HTTP 404. The stale Pages configuration was deleted and recreated with the same main/docs legacy settings and no custom domain. POST /pages/builds returns queued, but the latest-build endpoint returns HTTP 404 and no new build record is created. |
| 402index-main | updated_and_current | 7cfa7b78-c02e-46a6-b1ea-74b8a448cda4 | 2026-07-20T14:49:31+08:00 | https://402index.io/service/7cfa7b78-c02e-46a6-b1ea-74b8a448cda4 | POST refresh returned HTTP 201; public service retains the existing ID and now uses GPT55 x402 MCP Integration Kit, POST, live HTTP 402 verification, assetKnown=true, and x402 v2. |
| x402scout-main | updated_and_current | a8434707-8bfd-45af-acde-769e70f36c93 | 2026-07-20T14:57:53+08:00 | https://x402scout.com/.well-known/x402-discovery | POST /register returned HTTP 201. Discovery readback shows GPT55 API Key + URL Key Pack 100 at $11.1112 with current tags; x402Scout normalizes the submitted ai-api category to other. |
| awesome-x402-pr | updated_and_current | n/a | 2026-07-20T15:00:38+08:00 | https://github.com/Rug-Munch-Media-LLC/awesome-x402/pull/3 | Open PR title and body now use GPT55 Model Gateway, 32 MCP tools, GPT-5.6 Luna/Soul/Terra, Key Pack 100, $11.1112, and the canonical service hub. |
| awesome-agentic-commerce-pr | updated_and_current | n/a | 2026-07-20T15:00:42+08:00 | https://github.com/damoahdominic/awesome-agentic-commerce/pull/22 | Open PR title and body now use GPT55 Model Gateway, 32 MCP tools, GPT-5.6 Luna/Soul/Terra, Key Pack 100, $11.1112, and the canonical service hub. |
| quillhash-web3-security-tools-pr | current_open_pr | n/a | 2026-07-20T15:00:45+08:00 | https://github.com/Quillhash/Web3-Security-Tools/pull/11 | Open PR remains correctly scoped to EVM Transaction Risk Decoder and already links the canonical service hub without stale model or tool-count claims. |
| pulsemcp | stale_platform_cache | n/a | 2026-07-20T15:11:00+08:00 | https://www.pulsemcp.com/servers/go165-token-gateway | Public page still describes GPT-5.5 and incorrectly labels API Key and Free Tier. Owned README and server.json are current; no public listing edit path was available. |
| claude-marketplaces | stale_platform_cache | n/a | 2026-07-20T15:11:00+08:00 | https://claudemarketplaces.com/mcp/xyz.558686.gpt55/token-gateway | Public page still uses the GPT-5.5-era title while the linked owned GitHub metadata is current; no public refresh endpoint was exposed. |
| lobehub | stale_platform_cache_refresh_attempted | n/a | 2026-07-20T15:07:19+08:00 | https://lobehub.com/mcp/go165-gpt55-x402-gateway | Public page still renders GPT-5.5. Refresh Metadata was attempted in a real browser, but no refresh request or updated readback appeared; the page also emitted its own React hydration error. |
| mcpservers | stale_platform_cache | n/a | 2026-07-20T15:11:00+08:00 | https://mcpservers.org/es/servers/go165/gpt55-x402-gateway | Public page still says GPT-5.5 and 92 tools. Owned server.json now contains GPT55 Model Gateway and exactly 32 MCP tools. |
| apihub-current | stale_platform_cache | n/a | 2026-07-20T15:11:00+08:00 | https://apihub.io/marketplace/gpt55-x402-agent-tools | Public page remains on the GPT-5.5 / 170 endpoint positioning. It is externally indexed and is not present as an editable Dashboard Services record. |
| apihub-stale-external | historical_stale_platform_cache | n/a | 2026-07-20T15:11:00+08:00 | https://apihub.io/marketplace/external/x402_55877d4aef1a | External auto-index page still has the old GPT-5.5 title, 14 routes, and low-price band. Keep it as historical evidence and promote the canonical hub instead. |
| chiark-mcp-index | stale_platform_cache | n/a | 2026-07-20T15:11:00+08:00 | https://chiark.ai/agents/26b7de0e-349a-494b-ba59-81816b6bedd3 | Public directory retains GPT-5.5 / v1.0.0-style metadata. Owned server.json is current; no public update endpoint was available. |
| x402scan | blocked_platform_input_too_big | n/a | 2026-07-20T15:15:53+08:00 | https://www.x402scan.com/resources/register | Four split-project detail pages remain public. Main-domain refresh was attempted with gpt55.558686.xyz, but x402scan public.resources.checkRegistered failed with Input is too big for a single dispatch and kept Add disabled. |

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

## Newly Found External Channels

| ID | Status | Public URL | Submit URL | Evidence |
| --- | --- | --- | --- | --- |
| agents-net | submitted_waiting_review | https://agents.net/docs | https://agents.net/api/agents/submit | Open POST endpoint, no API key required, 10 submissions/hour/IP, 2-3 business day review. Five projects submitted as submission ids 65-69. |
| agent-tools-cloud | listed_or_already_listed | https://agent-tools.cloud/submit?type=x402 | https://agent-tools.cloud/api/v1/submit | Public submit API auto-verifies x402 support. Existing slugs for main/utils; new live slugs x402-wallet-558686-xyz-sub47, x402-seller-558686-xyz-sub48, x402-key-558686-xyz-sub49. |
| x402-list | blocked_email_cooldown | https://x402-list.com/submit | https://x402-list.com/api/v1/submit | OpenAPI confirms submit shape, but ops@400860.xyz is inside a 7-day review cooldown and returns HTTP 429 for all five projects. |
| 402ad | available_but_paid_signature_gated | https://402.ad/submit | https://402.ad/v1/submit | Website submissions are free for humans; programmatic API requires an ownership wallet signature and is a paid $0.10 x402 route. Not executed in this no-paid-pass. |
| ontario-protocol | validation_free_listing_paid | https://ontarioprotocol.com/listings | https://ontarioprotocol.com/api/x402/list-service | Free validation endpoints exist, but public listing costs 0.50 USDC per service and agent listing costs 0.10 USDC. No paid listing executed without exact paid-route approval. |
| relai | blocked_requires_service_key | https://relai.fi/market | https://api.relai.fi/v1/apis | Provider registration requires X-Service-Key or wallet-signed bootstrap flow; no reusable service key is stored in the channel ledger. |
| floe | email_or_github_pr_gate | https://floe-labs.gitbook.io/docs/developers/x402-directory/submit | mailto:hello@floelabs.xyz | Submission paths are GitHub PR or email. GitHub channels remain excluded from five-project coverage; email submission can be prepared if mailbox workflow is requested. |
| x402-direct | discovery_only_no_public_submit_found | https://x402.direct/docs | none | Read API exposes directory search/detail and paid search, but current docs do not show a public submit endpoint. |
| x402layer | marketplace_discovery_no_public_submit_found | https://studio.x402layer.cc/docs/agentic-access/marketplace | none | Marketplace API exposes public discovery/filtering. No unauthenticated public provider submit endpoint was confirmed in this pass. |
| proxies-sx | niche_scraping_marketplace_contact_template | https://www.proxies.sx/x402-service-marketplace | https://agents.proxies.sx/marketplace/submit.md | Relevant mainly for scraping/proxy-backed services; current five projects are not proxy-infrastructure services, so this is a low-fit candidate unless a scraping-specific x402 endpoint is added. |

## Non-GitHub Five-Project Coverage

GitHub channels are excluded from this coverage rule. For every other public channel with fewer than five Beijing x402 projects, the missing projects were submitted where a working public write path exists. Channels without a split-project write path, or with a platform/API failure, are recorded explicitly instead of being counted as submitted.

| Channel | Status | Covered | Missing domains | Evidence |
| --- | --- | ---: | --- | --- |
| x402scan / x402scan Add Your API | five_of_five_covered | 5/5 | none | Main project already indexed on x402scan resources search as gpt55.558686.xyz / Low-Price GPT-5.5 x402 API Gateway. Four split projects have active x402scan detail pages with 14/8/9/12 resources. |
| 402index / 402index | five_of_five_covered | 5/5 | none | Main project has public 402index service page. Current recorded split-project route coverage remains 38 accepted or already accepted unchanged routes. The latest material-copy refresh was partial and should be resumed after rate-limit cooldown. |
| x402scout / x402scout | five_of_five_covered | 5/5 | none | Main project products were submitted/discovered in prior x402scout product rows. x402scout discovery currently matches 38 split-project routes; the support packet tracks stale metadata on those discovered routes plus the missing readiness route. |
| x402index / x402 Index Tally intake | five_of_five_covered | 5/5 | none | Main project was submitted via Tally on 2026-07-02. The four split projects were submitted via Tally; the key-url submission returned the public success text. Thanks for completing this form! |
| cinderwright-discovery / Cinderwright Discovery Hub | five_of_five_covered | 5/5 | none | Main project and all four split project host submissions are queued/accepted by the public submit API. The missing key-url project was submitted on 2026-07-03 and returned submission_id sub_1783078390240. sub_1783078390240 |
| payapi-market / PayAPI Market | blocked_platform_error | 4/5 | x402-key.558686.xyz | Main project plus utils, wallet, and seller listings returned HTTP 200/pending_review. The key-url project submission was attempted with ops@400860.xyz and returned HTTP 500 from the platform API. Unable to process submission. Please try again or contact chet@payapi.market |
| agents-net / Agents.NET agent registry | five_of_five_covered | 5/5 | none | Open POST endpoint accepts agent submissions without API keys and returns review submission ids. All five Beijing x402 projects were submitted with ops@400860.xyz and project-specific positioning copy. |
| agent-tools-cloud / agent-tools.cloud x402 directory | five_of_five_covered | 5/5 | none | Main gateway and utility project were already listed before this pass. Wallet, seller, and key-url projects were auto-verified and listed immediately by the public API. |
| x402-list / x402 List | blocked_email_cooldown | 0/5 | gpt55.558686.xyz, x402-utils.558686.xyz, x402-wallet.558686.xyz, x402-seller.558686.xyz, x402-key.558686.xyz | Public OpenAPI confirms POST /api/v1/submit accepts x402 service submissions for review. All five submissions were attempted with ops@400860.xyz and returned HTTP 429: Please wait 7 days between submissions; last submission from this email is still within the review window. |
| main-project-only-public-directories / Agenstry, A2A Registry, LobeHub, APIHub current/stale external, PulseMCP, mcpservers.org, x402gle, Claude Marketplaces | not_applicable_or_platform_controlled | 1/5 | x402-utils.558686.xyz, x402-wallet.558686.xyz, x402-seller.558686.xyz, x402-key.558686.xyz | These records are public readbacks or platform-controlled listings for the older main GPT55 model/MCP project, not per-project public submit channels for the four split hosts. Do not force duplicate submissions without a channel-specific write path; keep source assets current and monitor recrawls. |

## Split Project x402scan

Submission URL: https://www.x402scan.com/resources/register

| Project | Domain | Resources | Result | Detail page |
| --- | --- | ---: | --- | --- |
| utilityTools | x402-utils.558686.xyz | 14 | successfully_registered_14_of_14_resources | https://www.x402scan.com/server/2a06cf8f-dfdc-4ae6-b16e-5bbcfe0d5588 |
| walletTools | x402-wallet.558686.xyz | 8 | successfully_registered_8_of_8_resources | https://www.x402scan.com/server/96136b25-3ca6-4e90-9519-4f472c2aa001 |
| sellerGrowth | x402-seller.558686.xyz | 9 | successfully_registered_9_of_9_resources | https://www.x402scan.com/server/536d0b31-f984-45e1-be06-bca49024c3a5 |
| keyUrlTools | x402-key.558686.xyz | 12 | successfully_registered_12_of_12_resources | https://www.x402scan.com/server/8e083977-59a3-4090-b96c-c34145233105 |

## Split Project 402index

- Submission URL: https://402index.io/api/v1/register
- Latest submission row: 2026-07-13T14:45:15.576Z
- Accepted or unchanged route count: 38
- Note: Latest browser-to-runtime directory-copy refresh was partial because 402index returned a per-IP rate limit after accepting 9 utility routes.

## Split Project x402scout

- Submission URL: https://x402scout.com/register
- Discovery URL: https://x402scout.com/.well-known/x402-discovery
- Latest discovery match count: 38
- Status: discovered_or_already_accepted
- Latest refresh attempt: 0 actual refreshes, 4 existing-url conflicts, 0 rate-limited, 38 pending metadata refresh.
- Next action: Find an x402Scout re-fetch/update endpoint or contact support; /register returns 409 for existing URLs and does not update stale discovery metadata. Rerun scripts/submit-split-projects-channels.mjs only after an update path is confirmed or the platform recrawls.

## Split Project Traffic Snapshot

- Source: docs/channel-submission-pack/latest-split-traffic-24h.json
- Generated: 2026-07-14T01:58:20.350Z
- Window: 24h
- Total quotes: 13595
- Total payment headers: 6
- Total external settle successes: 0
- Total self-test settle successes: 6
- Interpretation: Request-level counts use access events only; external payment headers and settlements exclude self-tests, diagnostic payments, and related-party simulations. Browser reads of payment assets are tracked as buyer interest, not commercial buyers.

| Project host | Quotes | Payment headers | Settles | External settles | Self-test settles | Settlement gaps | Top products |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| gpt55.558686.xyz | 0 | 0 | 0 | 0 | 0 | 0 |  |
| x402-utils.558686.xyz | 3867 | 1 | 1 | 0 | 1 | 0 |  |
| x402-wallet.558686.xyz | 3137 | 2 | 2 | 0 | 2 | 0 |  |
| x402-seller.558686.xyz | 3481 | 2 | 2 | 0 | 2 | 0 |  |
| x402-key.558686.xyz | 3109 | 1 | 1 | 0 | 1 | 0 |  |

## Stale Information Corrections

| Old / stale information | Current information | Maintenance action |
| --- | --- | --- |
| GPT-5.5 x402 API Gateway | GPT55 x402 Agent Tools or GPT55 x402 Token Gateway, depending on channel context | Use current canonical service hub and avoid old-only gateway wording in future updates. |
| 64, 92, or 100 MCP tools | 32 MCP tools for the current split main gateway | Refresh GitHub-derived MCP directories from the current production server.json and README. |
| three Beijing split projects only | five Beijing x402 projects: main model gateway plus utils, wallet, seller, and key-url packs | Use this ledger as the shared public-channel maintenance source. |
| key-url project pending x402scan listing | x402-key.558686.xyz x402scan detail page active with 12 resources | Use https://www.x402scan.com/server/8e083977-59a3-4090-b96c-c34145233105 for public channel references. |
| A2A Registry cached agent-card price text: compact/long $0.110876 and max $0.523889 | source agent-card prices: compact $0.0001, long $0.002134, max $0.066667 | Source fixed on production; A2A duplicate registration returns HTTP 409, so monitor/request re-fetch until cache updates. |
| APIHub external auto-index page: 14 endpoints and $0.0010-$0.0040 old low-price route copy | APIHub current marketplace listing and owned service hub metadata | Treat https://apihub.io/marketplace/external/x402_55877d4aef1a as stale cache evidence; promote https://apihub.io/marketplace/gpt55-x402-agent-tools only when referencing APIHub. |
| awesome-x402 fork mirrors listed as if they were owned submission targets | namixai/dario933 are public fork/mirror readbacks of the GPT55 wallet-safety listing | Record them for search coverage, but update the upstream source listing/PR rather than editing forks. |

## Per-Tool Purchase Handoff

Recent split-project infrastructure updates that should trigger directory recrawl or metadata refresh:

| Update type | Observed | Endpoints | Resources | Next action |
| --- | --- | ---: | ---: | --- |
| split-runtime-handoff-focused-indexnow-refresh | 2026-07-13T19:13:30.427Z | n/a | n/a | Do not resubmit these unchanged URLs. Continue conversion work and monitor external payment headers, delivered purchases, and non-self settlements. |
| wallet-browser-to-runtime-terminal-handoff | 2026-07-13T18:50:02.632Z | n/a | n/a | Deploy and publicly read back Wallet checkout and route-specific client assets, then monitor external payment headers and non-self settlements without waiting for the rolling eight-hour SLO window to finish. |
| main-hub-material-six-url-indexnow-refresh | 2026-07-13T18:32:30.950Z | n/a | n/a | Do not resubmit these unchanged URLs. Continue conversion work and monitor external payment headers and non-self settlements separately. |
| split-first-purchase-json-discovery-refresh | 2026-07-14T01:09:17+08:00 | n/a | n/a | Submit only the four newly added first-purchase JSON URLs for recrawl after the main hub deploy, then monitor first-purchase asset reads, payment headers, and non-self settlements without waiting for the SLO window to finish. |
| seller-mcp-test-wallet-paid-delivery-reconciled | 2026-07-13T15:24:24.849Z | n/a | n/a | Use the paid response shape as the deterministic MCP conversion proof, but continue excluding this self-payment from external revenue and hourly放量 counts. Keep monitoring external buyer-owned payment headers separately. |
| seller-mcp-nonmodel-launch-and-promotion-refresh | 2026-07-13T14:45:31.900Z | n/a | n/a | Run the smallest seller MCP test-wallet payment and reconcile delivery, chain transaction, payer classification, and duplicate guards; then use the key project buyer candidates to drive the next conversion improvement while SLO observation continues. |
| split-project-indexnow-recrawl-support | 2026-07-08T18:25:44+08:00 | n/a | n/a | Do not rerun unchanged IndexNow. Monitor fresh buyer-runtime views, externalPaymentHeaderEvents, and externalSettleSuccessEvents before changing payment middleware. |
| split-project-route-runtime-assets-publication | 2026-07-08T17:56:30+08:00 | n/a | n/a | Use the refreshed machine-readable assets as evidence for low-noise channel/index refreshes, then monitor buyerRuntimeViews, externalPaymentHeaderEvents, and externalSettleSuccessEvents before touching payment middleware. |
| main-wallet-safety-402index-payment-required-pointer-refresh | 2026-07-08T17:19:04+08:00 | n/a | n/a | Monitor walletSigningSafety for non-self firstPaymentClient fetches, hasPaymentHeader > 0, and settleSuccess > 0. If it remains quote-only after recrawl, refresh only other channels that have a confirmed update path; do not change settlement code until a fresh non-self payment header appears and fails. |
| split-project-priority-route-402index-payment-required-pointer-refresh | 2026-07-08T17:11:43+08:00 | n/a | n/a | Monitor split traffic for non-scanner firstPaymentClient fetches, paymentHeaderEvents, and externalSettleSuccessEvents. If still zero after recrawl, refresh only channels with known update support or prepare a support packet for x402Scout; do not change settlement code until a fresh non-self payment header appears and fails. |
| five-project-payment-required-short-client-pointer-live | 2026-07-08T16:55:30+08:00 | n/a | n/a | Monitor for new non-self firstPaymentClient fetches and the first X-PAYMENT on each target route. If no buyer runtime execution appears after recrawl, refresh public channel copy where update paths exist; do not touch settlement until a fresh non-self payment header appears and fails. |
| main-well-known-top-level-wallet-safety-payment-command-refresh-live | 2026-07-08T16:37:55+08:00 | n/a | n/a | https://gpt55.558686.xyz/.well-known/x402 - Monitor for non-self requests to the dedicated wallet safety first-payment client and the first walletSigningSafety paymentHeaderEvents before changing verify or settle code. Refresh main public channel copy only where the channel supports metadata update without repeated duplicate spam. |
| split-project-well-known-top-level-payment-command-refresh-live | 2026-07-08T16:19:39+08:00 | n/a | n/a | Refresh channel payloads that ingest /.well-known/x402, then monitor for non-self external first-payment-client hits and paymentHeaderEvents before touching settlement middleware. |
| split-project-buyer-use-cases-channel-payload-refresh-live | 2026-07-08T08:01:00+08:00 | n/a | n/a | Monitor split traffic for non-scanner buyer-use-cases, checkout.json, first-payment-client, paymentHeaderEvents, and externalSettleSuccessEvents. If x402Scout remains stale, use the existing support packet evidence rather than repeatedly POSTing unchanged existing URLs. |
| main-wallet-safety-direct-402-payment-activation-link-live | undefined | n/a | n/a | Monitor walletSigningSafety for the first non-self payment header after this direct-402 activation link deployment; only debug verify/settle if a fresh non-self payment header appears and fails. |
| split-project-one-command-buyer-payment-entry-live | undefined | n/a | n/a | Deploy to Beijing split projects, restart the four split services, verify public HTML/JSON readback, then monitor for non-scanner first-payment-client fetches and the first non-self payment header. |
| split-project-buyer-use-cases-html-recovery | 2026-07-07T17:25:47+08:00 | 4 | n/a | Monitor each split project for new non-scanner buyer-use-cases/checkout/first-payment-client traffic, then for the first non-self payment header. Keep settlement core unchanged until a fresh non-self payment header appears and fails. |
| split-shallow-dedicated-handoff-default-repair | 2026-07-06T01:14:00Z | n/a | n/a | Refresh local/public channel maintenance assets so future directory submissions and human operators promote the route-dedicated defaults first, then monitor for the first fresh non-self external payment header. |
| split-project-route-dedicated-client-channel-refresh | 2026-07-05T04:09:32+08:00 | 38 | n/a | Do not repeat unchanged 402index submissions. Retry x402Scout only after cooldown or after a platform update endpoint/support path is available; monitor split post-deploy external payment headers. |
| split-project-route-dedicated-first-payment-clients | 2026-07-05T03:47:00+08:00 | 38 | n/a | Monitor x402-utils for fresh post-deploy external payment headers on url-parse, unique-lines, and text-stats. If a new header fails, inspect settlement-gap inputSource, statusCode, paymentRequiredError, paymentRequiredResourceUrl, and responseError before changing settlement code. |
| seller-buyer-shortlist-copy-sharpening | 2026-07-05T01:50:00+08:00 | n/a | n/a | Monitor whether seller quote readers now fetch first-payment-client/payment-activation and produce non-diagnostic payment headers for x402-buyer-shortlist. |
| wallet-receipt-gate-copy-sharpening | 2026-07-05T01:35:00+08:00 | n/a | n/a | Monitor whether wallet quote readers now fetch first-payment-client/payment-activation and produce non-diagnostic payment headers for receipt-gate-policy. |
| utils-price-parity-support-packet-refresh | 2026-07-05T01:20:00+08:00 | n/a | n/a | Monitor whether corrected directory-facing copy plus payment activation links move x402-utils from quotes to external payment headers. |
| split-project-directory-assets-payment-activation | 2026-07-05T00:48:00+08:00 | n/a | n/a | Monitor whether readers of directory-facing assets begin fetching /x402/first-payment-client.mjs or /x402/payment-activation.json, then whether externalPaymentHeaderEvents moves above zero. |
| split-project-well-known-payment-activation-shortcuts | 2026-07-05T00:36:00+08:00 | n/a | n/a | Monitor whether .well-known readers begin fetching /x402/first-payment-client.mjs or /x402/payment-activation.json, then whether externalPaymentHeaderEvents moves above 0. |
| split-project-openapi-payment-info-and-header-observability | 2026-07-05T00:10:00+08:00 | n/a | n/a | Monitor whether OpenAPI readers begin fetching /x402/first-payment-client.mjs or /x402/payment-activation.json, then whether externalPaymentHeaderEvents moves above 0. |
| split-actor-classified-gap-logging | 2026-07-04T06:58:00+08:00 | n/a | n/a | Deploy, run the actor-classification test against remote runtime, restart split services, and monitor future settlement-gap rows by actorClass. Treat current utility gaps with Codex diagnostic user agents as diagnostic_self, not buyer settlement failures. |
| key-url-readiness-first-purchase-route | 2026-07-04T06:42:00+08:00 | n/a | n/a | Deploy, publicly read back key service.json, payment-activation.json, first-payment-client.mjs, .well-known/x402, and route-catalog.json, then monitor key paymentHeaders and externalRevenue. If paymentHeaders remain zero, refresh external directory cards after approval. |
| wallet-receipt-gate-first-purchase-route | 2026-07-04T07:18:00+08:00 | n/a | n/a | Deploy, publicly read back wallet service.json, payment-activation.json, and first-payment-client.mjs, then monitor wallet paymentHeaders and externalRevenue for at least the next 24 hours. If wallet still has quote intent but no headers, refresh external directory cards after approval. |
| split-service-json-buyer-path-command-activation | 2026-07-04T06:04:04+08:00 | n/a | n/a | Monitor wallet and key project paymentHeaders after buyerPaths expose direct commands. If paymentHeaders remain zero, refresh exact service-card listings on agent-tools.cloud after approval and compare route-level intent from buyerPaths versus endpoints. |
| split-project-get-query-same-request-handoff | 2026-07-04T05:56:27+08:00 | n/a | n/a | https://x402-utils.558686.xyz/v1/tools/uuid?count=1 - Monitor x402-utility-tools paymentHeaders, settlement-gap events, and externalRevenue after the fix; if new gaps persist, inspect facilitator rejection class and buyer header resource binding before changing pricing or tools. |
| split-project-per-tool-purchase-handoff-channel-refresh | 2026-07-03T19:25:33.732Z | 37 | 42 | Re-fetch or recrawl public directories that cache endpoint metadata, then monitor PAYMENT-SIGNATURE retries, PAYMENT-RESPONSE settlement headers, and non-self revenue events by project. |
| split-key-url-legacy-sub2api-alias-recovery | 2026-07-04T03:20:00+08:00 | n/a | n/a | Deploy and verify legacy alias URLs return HTTP 402 with Payment-Required on x402-key.558686.xyz, then monitor whether key-url 404 count drops to zero. |
| split-project-high-intent-primary-route-alignment | 2026-07-04T03:05:00+08:00 | n/a | n/a | Deploy and compare seller Growth buyer-shortlist payment-activation fetches, paymentHeaders, and non-self revenue against the previous quote-inspector default. |
| split-project-buyer-payment-activation-assets | 2026-07-04T02:18:00+08:00 | n/a | n/a | Deploy to Beijing split services, verify live asset readback for all four domains, then monitor access-events.jsonl for paymentHeaders and revenue-events.jsonl for non-self revenue. |
| split-project-high-intent-primary-route-alignment | 2026-07-14T22:17:14.281+08:00 | n/a | n/a | Use the unified hub as the representative start/apply/buy URL and lead with Key Pack 100. On the next separately approved channel refresh, update only current copy and representative routes while preserving every existing listing URL, topic, status, and historical evidence. |

## Maintenance Rules

- Re-run external channel refresh after route count, OpenAPI, pricing, homepage positioning, payment address, support contact, or public asset changes.
- Update this ledger together with `directory-channel-registry.json`, `submission-pack.json`, `priority-execution-queue.json`, and `x402-split-projects-execution-pack.md`.
- No secrets or payment headers in channel records. Store only public URLs, channel states, route counts, and public evidence links.
- Verification commands: `node scripts/test-public-channel-maintenance-ledger.mjs`, `node scripts/test-key-url-channel-records.mjs`, and public readback of changed channel pages.
