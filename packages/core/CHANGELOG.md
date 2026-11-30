# @aave/core

## 1.2.1

### Patch Changes

- 4d6d201: **fix:** `network-only` queries resolve with the network response instead of a graphcache re-read of the same key, which also aborted the request

## 1.2.0

### Minor Changes

- 5f74824: **feat:** wait for Smart Account transactions (e.g. Safe) to execute on-chain and return the real tx hash; transactions not on-chain after 30 minutes, including dropped EOA transactions that previously failed after 180s with `UnexpectedError`, now fail with `SubmissionUnresolvedError` (a `TimeoutError`, now part of `SendWithError`), so check `SubmissionUnresolvedError.is(error)` before resending; removes the optional `@safe-global/safe-apps-sdk` peer dependency
- ef6e2d6: **feat:** fill in schema defaults for omitted request fields so equivalent queries share one operation key and network request

### Patch Changes

- Updated dependencies [5f74824]
  - @aave/types@1.1.0

## 1.1.2

### Patch Changes

- 03a23d7: **fix:** coalesce same-key query operations onto in-flight network requests instead of issuing duplicates, in both the batched (`batchFetchExchange`) and non-batched (`inFlightDedupExchange` + `fetchExchange`) pipelines

## 1.1.1

### Patch Changes

- 3850316: **fix:** preserve `content-type` and custom `headers` on batched GraphQL requests

## 1.1.0

### Minor Changes

- 7e21fc6: **feat:** add SSR cache hand-off via the new `ssr` option on `AaveClient.create()` and `client.extractData()` / `client.restoreData()` methods

## 1.0.1

### Patch Changes

- 5eb65e6: **fix:** optimistically remove claimed reward IDs from `UserClaimableRewards` cache before Merkl propagates

## 1.0.0

- Aave V4.
