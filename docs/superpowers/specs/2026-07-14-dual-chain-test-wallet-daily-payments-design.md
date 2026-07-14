# Dual-Chain Test-Wallet Daily Payments Design

**Status:** Approved in conversation on 2026-07-14

## Goal

Run authorized self-payments to the owned GPT55 x402 service every Asia/Shanghai calendar day with two independent, confirmed targets:

- Base test payer: 3.000000 USDC per day.
- Solana test payer: 1.000000 USDC per day.
- Combined target: 4.000000 USDC per day.

Payment timing and batch sizes are randomized. Daily chain totals are fixed targets, not random expectations.

## Current State

The existing scheduler only invokes the Base/EVM runner. The GPT55 resource server already advertises Solana exact-payment alternatives and the generic first-payment client can sign SVM payments, but there is no hardened Solana daily runner and neither server currently has a Solana seed credential.

The Singapore timer has been disabled since 2026-07-10. The Beijing project contains the payment code, the Base test-wallet working secret, the gateway runtime, and the payment logs. Beijing is therefore the only scheduler host. Singapore must remain disabled to prevent duplicate cycles.

The current observed balances are operationally limited:

- Base payer: about 7.964722 USDC, or about 2.65 target days.
- Solana payer: 4.648 USDC and 0.00591644 SOL, or about 4.65 target days.

The scheduler does not fund wallets, sweep merchant funds, or recycle self-payments. Low balance must stop payments and produce an explicit status.

## Wallet And Settlement Policy

Public identifiers are pinned in code and deployment configuration:

- Base payer: `0x2f71C92945cA36cFC10c4c1d19A8d0389dC20e8F`.
- Base merchant: `0x1f0130669ca6fd02e025a984cc038f139df19a2f`.
- Base network: `eip155:8453`.
- Base USDC: `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`.
- Solana payer: `5aTLCXGkhjdC5Dtr8epVjSCsJ8wZzBzRnK5rX2qF79CA`.
- Solana merchant: `85uMvNfi3rueiM6B8SWLuRRVbAP85wmKAg1fToabmgwx`.
- Solana network: `solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp`.
- Solana USDC mint: `EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v`.
- Solana payer ATA: `Cm9iU224pwSNMJDteqVqfFERBvtmvBRzigcAyb3au64E`.
- Solana merchant ATA: `DmSBPAvBwEDbUrzjeUuMggPpDFMuAZEZ2NV9jcL7diUW`.

Only finalized or sufficiently confirmed USDC transfers from the pinned payer to the pinned owned merchant count toward a daily target. HTTP 200, facilitator success, receipt IDs, local logs, and local state are supporting evidence but do not replace chain confirmation.

Self-payments remain classified as `test_wallet` or `self_wallet`. They must never be included in external-revenue metrics.

## Architecture

### Single Scheduler

A Beijing-local systemd timer wakes the controller every 10 minutes. The controller uses a non-blocking OS file lock so a manual run, a delayed timer, and a retry cannot overlap. The Singapore service and timer remain disabled.

The timer is persistent across reboot. Missed windows from the current day are resumed gradually, with no more than five payment attempts per invocation. Missed prior days are never backfilled.

### Daily Controller

`scripts/run-test-wallet-external-revenue-cycle.mjs` remains the compatible entry point and becomes the dual-chain orchestrator. It delegates pure scheduling and budget decisions to a focused helper module.

At the start of every invocation the controller:

1. Determines the current Asia/Shanghai calendar day.
2. Reconciles confirmed Base and finalized Solana USDC transfers for that day.
3. Loads the persisted random plan and any pending transaction signatures.
4. Rechecks pending transactions before authorizing a new payment.
5. Stops a chain when its target is met, its wallet is underfunded, its circuit breaker is open, or no eligible quote fits the remaining budget.
6. Executes only due work and atomically persists the updated state.

The chain is the budget source of truth. Payments made by another authorized script or manual test reduce the remaining daily amount automatically.

### Random Plan

Each day receives a cryptographically random plan that is persisted before payments begin:

- Base: 6 to 10 execution windows.
- Solana: 4 to 8 execution windows.
- Windows are distributed between 00:15 and 22:30 Asia/Shanghai.
- A final reconciliation window runs after 23:30.
- Bulk calls are assigned to windows in random batch sizes while retaining the fixed daily targets.

The initial allowlist contains exactly four deterministic, stateless GPT55 routes:

- `POST /v1/tools/sub2api-balance-ledger-simulator` at 0.10 USDC for bulk progress.
- `POST /v1/paid/wallet-signing-safety-pack` at 0.018 USDC for randomized route variety and remainder fitting.
- `POST /v1/tools/x402-agent-spend-recurrence-guard` at 0.012 USDC for randomized route variety and remainder fitting.
- `GET /v1/x402-ping` at 0.0001 USDC as the final remainder filler and settlement canary.

All four routes are deterministic, have no model call, create no entitlement, and write no external business balance. Every other route is denied unless a later reviewed configuration change adds it to the allowlist.

The controller always obtains and validates a live quote. A route is rejected when its network, asset, payTo, scheme, or amount differs from the pinned policy. A price change invalidates the affected unexecuted plan entries and causes the remaining budget to be replanned.

The controller never selects call packs, key packs, deposits, top-ups, subscriptions, model routes, or any route with persistent business side effects.

Solana payments are limited to `https://gpt55.558686.xyz` because the split-project deployments do not currently register the SVM server scheme. Adding Solana to split projects is outside this change.

### Chain Runners

The Base runner continues to use the existing hardened EVM x402 client, with explicit route selection, live balance checks, quote policy validation, receipt capture, and Base USDC transfer confirmation.

A new Solana runner uses `@x402/svm`, `@solana/kit`, and `@scure/base`. It:

- Reads a seed only from a file or systemd credential path.
- Derives and verifies the exact approved payer address before quoting or paying.
- Defaults to dry-run and requires explicit real-payment opt-in.
- Validates Solana network, USDC mint, merchant address, amount, and remaining daily cap.
- Records the payment response, receipt ID, and transaction signature without recording secret material.
- Polls Solana RPC until the transfer is finalized and validates payer ATA, merchant ATA, mint, owner/authority, and amount.

`@solana/kit` and `@scure/base` become direct dependencies rather than relying on transitive installation.

## Secret Deployment

The approved local timestamped seed and all verified backups remain untouched. The seed is streamed to Beijing and encrypted with `systemd-creds`; plaintext is not stored in the project tree or environment variables. The service receives it through `LoadCredentialEncrypted` and reads it from `$CREDENTIALS_DIRECTORY`.

The encrypted credential is root-managed and usable only by the payment service. Deployment verification derives the public address from the loaded credential and requires an exact match with `5aTLCXGkhjdC5Dtr8epVjSCsJ8wZzBzRnK5rX2qF79CA`. The seed, seed bytes, private key, and credential contents must never appear in command output, logs, process arguments, commits, or summaries.

## Budget Rules

Budget arithmetic uses integer USDC atomic units.

- Base target and hard cap: 3,000,000 atomic units.
- Solana target and hard cap: 1,000,000 atomic units.
- A payment is never signed when its quote exceeds the chain's confirmed remaining amount.
- If the remaining amount is below the smallest safe live quote, the day is recorded as complete within a maximum shortfall of 99 atomic units (0.000099 USDC).
- One chain cannot compensate for a shortfall or excess on the other chain.
- There is no automatic carryover or prior-day catch-up.

## Failure Handling

- **Stale in-flight state:** On startup, recheck recorded transaction hashes/signatures and chain totals, then clear or finalize the stale state. Never trust an `inFlight` flag by itself.
- **Process termination:** State writes use a temporary file plus atomic rename and a `finally` path. A killed child cannot permanently block the next cycle.
- **Facilitator exhaustion:** `free_tier_exhausted` and equivalent permanent settlement errors open a six-hour chain-specific circuit breaker after one failed canary. Do not repeat the error across every route.
- **Transient failures:** Retry quote or delivery failures with bounded exponential backoff. Do not create a second authorization while a prior transaction is pending confirmation.
- **Balance shortage:** Fail closed, write `insufficient_balance`, and avoid rapid systemd restart loops.
- **RPC disagreement:** Require a successful primary or fallback RPC result. A pruned provider's not-found response is not proof of non-settlement; pending evidence is retained and checked through the fallback.
- **Quote drift:** Reject and replan. Never relax payTo, network, asset, or amount checks.

## Observability

Each invocation writes JSONL evidence and a compact summary containing:

- Calendar day and timezone.
- Chain, target, confirmed amount, remaining amount, and wallet balance.
- Planned and completed windows.
- Route, quote amount, receipt ID, transaction hash/signature, and confirmation status.
- Circuit-breaker, retry, throttle, and stop reasons.

No secret values or raw payment headers are logged. A separate self-test health summary may be shown in operations views, but external-revenue calculations remain unchanged.

## Testing And Rollout

Implementation follows test-driven development.

Automated tests cover:

- Asia/Shanghai day boundaries.
- Deterministic tests for injected randomness and persisted plans.
- Independent Base and Solana target accounting.
- Manual/other-process payments reducing the remaining amount.
- Hard-cap and 99-atomic tolerance behavior.
- Stale in-flight recovery and atomic state updates.
- File-lock exclusion.
- Quote policy validation for both chains.
- Low-balance and facilitator circuit breakers.
- Mock Base and Solana chain confirmation.
- Secret redaction and exact payer-address verification.

Rollout order:

1. Run all unit and contract tests.
2. Install the encrypted Solana credential and verify the derived address.
3. Run both chains in dry-run mode against live quotes.
4. Execute one 0.0001 USDC Base canary and one 0.0001 USDC Solana canary.
5. Confirm both transfers independently on chain.
6. Enable the Beijing systemd timer and verify its next trigger, lock, state, and journal output.
7. Confirm the Singapore timer remains disabled.

## Non-Goals

- Funding either payer wallet.
- Sweeping merchant funds back to a payer.
- Treating self-payments as external revenue.
- Adding SVM support to split-project deployments.
- Changing public product prices or adding a dedicated donation route.
- Moving, deleting, rotating, or replacing any existing Solana seed or backup.
