# @aave/react

## 7.2.0

### Minor Changes

- 9e8cb88: **feat:** add `TokenCategory.BtcDerived` and `TokenCategory.YieldBearingStable` from the API schema
- cd6ef2b: **feat:** `minMultiplier` on `LeverageApprovalsRequired`, where the position stands before the order; a requested `multiplier` must be above it. The leverage `multiplier` now measures the whole position, total collateral over net equity after the order, so bound a leverage input between `minMultiplier` and `maxSafeMultiplier`.
- 997b287: **feat:** `pendingOrders` and `usePendingOrders` take `chainIds` and return orders across those chains, each with its own explorer URL; `chainId` is deprecated
- e9f1b22: **feat:** `reserveOracle` action and `useReserveOracle` hook (polled) for `Reserve.oracle`, the reserve's price source with its kind (market, fixed or manual), price, CoinGecko market price, provider, administration, feeds with heartbeat, deviation and latest answer, `cappedRates` such as `wstETH / stETH` with their cap, Pendle maturity and creation
- 18eece0: **feat:** `useOrderStatus` takes an optional `user` and refreshes that user's supplies, borrows and balances once the watched order is fulfilled, on any chain; `useUserSuppliesAction` and `useUserBorrowsAction` accept `requestPolicy`
- 7673b6c: **feat:** support `AmountTooSmallError` on token swap, position swap and leverage quotes, returned as a `ValidationError` when the amount does not cover the swap fees

### Patch Changes

- 4d6d201: **fix:** `network-only` queries resolve with the network response instead of a graphcache re-read of the same key, which also aborted the request
- 0f8c742: **fix:** a settled order, a collateral toggle, a conditions update, a claim and an order cancel now refresh everything the position shows (`useUserPosition`, `useUserPositions`, `useUserSummary`, `useUserSummaryHistory`, `useUserRiskPremiumBreakdown`, `useActivities`, the user's reserves and hubs, the wallet), and a position that did not exist before the action appears in `useUserPositions`
- Updated dependencies [9e8cb88]
- Updated dependencies [cd6ef2b]
- Updated dependencies [4d6d201]
- Updated dependencies [997b287]
- Updated dependencies [e9f1b22]
- Updated dependencies [7673b6c]
  - @aave/graphql@4.2.0
  - @aave/client@7.2.0
  - @aave/core@1.2.1

## 7.1.0

### Minor Changes

- 331c30f: **feat:** send multi-step execution plans (approval + action) as one atomic EIP-5792 `wallet_sendCalls` prompt when the wallet is batch-capable, opt-in via `sendWith(walletClient, plan, { batch: true })` and the `{ batch: batchCapability(walletClient) }` option on `useSupply`, `useRepay`, `useBorrow`, `useWithdraw` and `useLiquidatePosition`; adds `canBatch`, `useCanBatch` and `TransactionBatch` support in the viem and Privy `useSendTransaction`; `sendWith` (viem) now fails before sending when the wallet client is not on the plan's chain
- cd2940a: **feat:** add `adjusted` to `PreviewRewardOutcome` for rewards that stay eligible but change effective APY.
- cd2940a: **feat:** expose net campaign metadata and user-effective supply and borrow reward APYs.

### Patch Changes

- a0cd8f9: **fix:** `usePendingOrders` polls only while an order is open or awaiting signature, refreshes after an order is submitted or cancelled, and refreshes the user's positions when a filled order drops out of a status-filtered list
- Updated dependencies [331c30f]
- Updated dependencies [cd2940a]
- Updated dependencies [cd2940a]
  - @aave/client@7.1.0
  - @aave/graphql@4.1.0

## 7.0.0

### Major Changes

- 9051fdf: **feat:** remove stable vaults (`stableVault*` actions and hooks, `StableVaultClaimStatus`, `TokenMovementStatus` and vault ids) and `TimeWindow.LastHour`, which the API no longer serves

### Minor Changes

- 746fb0a: **feat:** earn & borrow surface: collateral-scoped position fields, hub-asset scoped reads, reserve and hub-asset history, and `multiStepPreview` for plans of one or more actions folded through the protocol state
- 9051fdf: **feat:** sync schema with the staging API: adds `TokenCategory.TokenizedStock` and `TokenizedStocksRequest` defaults
- 9051fdf: **feat:** `externalCurator` and `externalCurators` actions, `useExternalCurator` and `useExternalCurators` hooks, and `Hub.externalCurator`
- 5f74824: **feat:** wait for Smart Account transactions (e.g. Safe) to execute on-chain and return the real tx hash; transactions not on-chain after 30 minutes, including dropped EOA transactions that previously failed after 180s with `UnexpectedError`, now fail with `SubmissionUnresolvedError` (a `TimeoutError`, now part of `SendWithError`), so check `SubmissionUnresolvedError.is(error)` before resending; removes the optional `@safe-global/safe-apps-sdk` peer dependency
- ef6e2d6: **feat:** fill in schema defaults for omitted request fields so equivalent queries share one operation key and network request
- bc5c980: **feat:** position swap availability on `Reserve`: `canSwapTo`, and per swap `canSwapSupplyFrom`/`canSwapSupplyTo`, `canSwapBorrowFrom`/`canSwapBorrowTo`, `canRepayWithSupply`/`canRepayWithThisSupply` and `canLeverage`/`canLeverageWith`; `canSwapFrom` on `UserSupplyItem` and `UserBorrowItem`; and the `PositionSwapType` enum for passing the swap as a variable
- 746fb0a: **feat:** `SupplyRequest.useAsCollateral` lets a supply enable or disable the reserve's collateral flag; `enableCollateral` is deprecated
- 746fb0a: **feat:** support `useNetworkFee` plan estimates with summed action budgets and approval allowances.

### Patch Changes

- 9051fdf: **fix:** key cache resolvers on the `V4Query` root type so `hub`, `reserve`, `userPosition` and `activities` lookups resolve from cache again
- da86de0: **fix:** explicit types for order and swap status documents to avoid `TS7056` in declaration emit
- Updated dependencies [9051fdf]
- Updated dependencies [746fb0a]
- Updated dependencies [9051fdf]
- Updated dependencies [9051fdf]
- Updated dependencies [da86de0]
- Updated dependencies [5f74824]
- Updated dependencies [ef6e2d6]
- Updated dependencies [bc5c980]
- Updated dependencies [746fb0a]
- Updated dependencies [9051fdf]
  - @aave/client@7.0.0
  - @aave/graphql@4.0.0
  - @aave/types@1.1.0
  - @aave/core@1.2.0

## 6.7.0

### Minor Changes

- 83bac7e: **feat:** `reserveIds` action, returning each reserve's id, chain, spoke, hub and underlying token without rates, caps or user state, for looking reserves up by name or linking to them without fetching the full `Reserve`

### Patch Changes

- Updated dependencies [83bac7e]
  - @aave/graphql@3.6.0
  - @aave/client@6.7.0

## 6.6.0

### Minor Changes

- 41678e8: **feat:** expose `Chain.nativeAsset`, return the richer `ChainDetails` from `chain`/`chains`, gate the wrapped-native display transform on chains that actually have a wrapped native asset, and add `collapseNativeErc20Balances` so a chain whose native token is itself an ERC20 is neither transformed nor counted twice

### Patch Changes

- 03a23d7: **fix:** coalesce same-key query operations onto in-flight network requests instead of issuing duplicates, in both the batched (`batchFetchExchange`) and non-batched (`inFlightDedupExchange` + `fetchExchange`) pipelines
- Updated dependencies [41678e8]
- Updated dependencies [03a23d7]
  - @aave/graphql@3.5.0
  - @aave/client@6.6.0
  - @aave/core@1.1.2

## 6.5.0

### Minor Changes

- 97aaf27: **feat:** sync schema with staging: `OrderErc20Approval` joins the `OrderApproval` union (server-built ERC-20 top-up permit, handled by `useLeverage`), `ActivityType.Leverage`, leverage `quoteId` inputs typed as `OrderQuoteId`, and `MarketLeverageQuoteInput.multiplier` is optional
- bd2bdf3: **feat:** add the Order API (`submitOrder`, `cancelOrder`, `prepareOrder`, `orderStatus`, `pendingOrders`, `prepareCancelOrder`) and leverage support (`leverageQuote`, `Leverage`, `LeverageActivity`), with matching `useLeverage`, `useLeverageQuote`, `useOrderStatus`, `usePendingOrders`, and `useCancelOrder` hooks
- 1f0c2fd: **feat:** add Order-API execute hooks for swaps so position and token swaps run through `submitOrder`/`prepareOrder` alongside `useLeverage`:

  - `useSupplySwapOrder`, `useBorrowSwapOrder`, `useRepayWithSupplyOrder`, `useWithdrawSwapOrder` — position swaps via a new `PositionOrderHandler` and `processPositionOrderApprovals`, which maps the `PositionSwap*Approval` nodes onto the same `PrepareOrderRequest` signature fields and seeds the order id from `SwapQuote.orderQuoteId`.
  - `useTokenSwapOrder` — token swaps through `prepareOrder`/`submitOrder`, handling the by-transaction, by-intent, and ERC-20-pre-approval quote variants.

  Each execute hook mirrors its `useXSwapQuote` counterpart (`useSupplySwapQuote` ↔ `useSupplySwapOrder`).

  Deprecate the swap-verb hooks (`useSupplySwap`, `useBorrowSwap`, `useRepayWithSupply`, `useWithdrawSwap`, `useTokenSwap`, `useSwapStatus`, `useUserSwaps`, `useCancelSwap`) in favour of their Order equivalents. They remain fully functional and will be removed in a later release.

  Add `OrderTypedData` to the signer `TypedData` union so order typed data can be signed through the viem, ethers, thirdweb, and privy adapters (previously only `SwapTypedData`/`PermitTypedData` were accepted, which also blocked signing the final leverage order).

### Patch Changes

- 9947bdc: **fix:** read hooks keep presenting the previous error while a re-execution after a rejected request is in flight, instead of handing a `null` result to selectors
- Updated dependencies [97aaf27]
- Updated dependencies [bd2bdf3]
- Updated dependencies [1f0c2fd]
  - @aave/graphql@3.4.0
  - @aave/client@6.5.0

## 6.4.0

### Minor Changes

- 9164edd: **feat:** expose `ReserveSummary.underlyingApy`, the yield an asset earns outside the pool rate

### Patch Changes

- Updated dependencies [9164edd]
  - @aave/graphql@3.3.0
  - @aave/client@6.4.0

## 6.3.1

### Patch Changes

- 3850316: **fix:** preserve `content-type` and custom `headers` on batched GraphQL requests
- Updated dependencies [3850316]
  - @aave/core@1.1.1
  - @aave/client@6.3.1

## 6.3.0

### Minor Changes

- 2dde326: **feat:** support multichain user claimable rewards queries

### Patch Changes

- Updated dependencies [2dde326]
  - @aave/graphql@3.2.0
  - @aave/client@6.3.0

## 6.2.1

### Patch Changes

- c28989b: **fix:** `useSignTypedData` (viem adapter) now switches the wallet to the typed data's `domain.chainId` before signing, preventing `Provided chainId must match the active chainId` errors
  - @aave/client@6.2.1

## 6.2.0

### Minor Changes

- f353446: **feat:** Added `includeRewards` to borrow and supply APY history requests.
- db2bc7b: protocolHistory: replace single `chainId` with `chainIds: [ChainId!]` to filter protocol history across multiple chain
- 1b6ee19: **feat:** add `multichainAsset` query, action, and `useMultichainAsset` hook for fetching an asset aggregated across chains, plus `tokenInfo`/`symbol` query variants for `reserves` and `userTokenInfo`/`userSymbol` query variants for `userSupplies` and `userBorrows`

### Patch Changes

- a76557e: **fix:** re-create viem wallet client with correct chain after switching in `useSendTransaction` to prevent stale chain reference errors
- d39f1e2: **feat:** expose `liquidatorReceived`, `liquidationFee`, and `liquidationHealthFactor` on `LiquidatedActivity`, plus `canonicalSymbol` on `TokenInfo`
- ff75357: **feat:** Add `chainId` to `protocolHistory` request types
- Updated dependencies [a76557e]
- Updated dependencies [f353446]
- Updated dependencies [db2bc7b]
- Updated dependencies [1b6ee19]
- Updated dependencies [d39f1e2]
- Updated dependencies [ff75357]
  - @aave/client@6.2.0
  - @aave/graphql@3.1.0

## 6.1.0

### Patch Changes

- Updated dependencies [0ebdca4]
- Updated dependencies [1d8269d]
- Updated dependencies [0ebdca4]
  - @aave/client@6.1.0
  - @aave/graphql@3.0.1

## 6.0.0

### Patch Changes

- Updated dependencies [68eb092]
  - @aave/graphql@3.0.0
  - @aave/client@6.0.0

## 5.0.0

### Patch Changes

- Updated dependencies [8fc4e62]
  - @aave/graphql@2.0.0
  - @aave/client@5.0.0

## 4.2.0

### Minor Changes

- cfceb7e: **feat:** add `reservesCount` and `activeReservesCount` to `AssetSummary`
- 7e21fc6: **feat:** add SSR cache hand-off via the new `ssr` option on `AaveClient.create()` and `client.extractData()` / `client.restoreData()` methods
- c4dc4b1: **feat:** add `SpokeSummary`, `SpokeConnectedHub`, `HubSpokeConfig`, and `SpokeSummarySample` types; extend `Spoke` fragment with `summary` and `connectedHubs` fields; add `spokeSummaryHistory` and `hubSpokeConfigs` queries, actions, and hooks (`useHubSpokeConfigs`)

### Patch Changes

- Updated dependencies [cfceb7e]
- Updated dependencies [7e21fc6]
- Updated dependencies [c4dc4b1]
  - @aave/graphql@1.2.0
  - @aave/client@4.2.0
  - @aave/core@1.1.0

## 4.1.1

### Patch Changes

- 5eb65e6: **fix:** optimistically remove claimed reward IDs from `UserClaimableRewards` cache before Merkl propagates
- a5eb3c1: **feat:** add `SpokeLiquidationConfig` type and `liquidationConfig` field to `Spoke` fragment
- Updated dependencies [5eb65e6]
- Updated dependencies [a5eb3c1]
  - @aave/core@1.0.1
  - @aave/client@4.1.1
  - @aave/graphql@1.1.1

## 4.1.0

### Minor Changes

- cdb2f23: **feat:** add `reserveHolders` query, `ReserveHoldersFilter` enum, `useReserveHolders` hook, and `reserves holders` CLI command

### Patch Changes

- 7b4beb6: **fix:** handle Merkl non-tracked claims in `useClaimRewards` and refresh `UserClaimableRewards` cache after successful claim
- Updated dependencies [cdb2f23]
  - @aave/graphql@1.1.0
  - @aave/client@4.1.0

## 4.0.4

### Patch Changes

- b8f65dd: **feat:** add `balance` field to `UserSupplyItem` fragment
- eca42da: **fix:** use fallback RPC transports in `useNetworkFee` for more reliable gas estimation on known chains
- f064787: Add PositionSwapSetCollateralApproval support for V4 adapter refactor

  - Add PositionSwapSetCollateralApproval fragment and union variant to graphql package
  - Add setCollateralSignature field to PreparePositionSwapRequest
  - Handle new approval type in signApprovals helper (spec) and processApprovals (react)
  - Update schema from backend with new V4 adapter types

- Updated dependencies [b8f65dd]
- Updated dependencies [f064787]
  - @aave/graphql@1.0.2
  - @aave/client@4.0.4

## 4.0.3

### Patch Changes

- 0e2969e: **fix:** use viem client defaults for transaction receipt polling and retries
- Updated dependencies [0e2969e]
  - @aave/client@4.0.3

## 4.0.2

### Patch Changes

- Updated dependencies [571ae62]
  - @aave/client@4.0.2

## 4.0.1

### Patch Changes

- 4736e30: Fix Safe wallet transaction flow by resolving safeTxHash to on-chain hash before waiting for receipt. Adds iframe detection and Safe Apps SDK integration with zero overhead for non-Safe users.
- cc2dc64: Support smart contract wallet (Safe) token swaps via presign flow. Adds SwapByTransactionWithApprovalRequired handling for SC wallets that need ERC20 approval before the presign transaction.
- Updated dependencies [4736e30]
- Updated dependencies [cc2dc64]
  - @aave/client@4.0.1
  - @aave/graphql@1.0.1

## 4.0.0

- Aave V4.
