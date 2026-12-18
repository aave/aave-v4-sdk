import type { Tagged } from 'type-fest';

type EnumValues<E> = E[keyof E];

export type OpaqueEnumVariant = Tagged<string, 'OpaqueEnumVariant'>;

/**
 * Adds an opaque value to an enum-union.
 *
 * @internal
 */
export type ExtendWithOpaqueVariant<E> = EnumValues<E> | OpaqueEnumVariant;

/**
 * The order direction for sorting results.
 */
export enum OrderDirection {
  Asc = 'ASC',
  Desc = 'DESC',
}

/**
 * The page size for paginated results.
 */
export enum PageSize {
  Ten = 'TEN',
  Fifty = 'FIFTY',
}

/**
 * The time window for the historical data.
 */
export enum TimeWindow {
  LastDay = 'LAST_DAY',
  LastWeek = 'LAST_WEEK',
  LastMonth = 'LAST_MONTH',
  LastThreeMonths = 'LAST_THREE_MONTHS',
  LastSixMonths = 'LAST_SIX_MONTHS',
  LastYear = 'LAST_YEAR',
  All = 'ALL',
}

/**
 * The operation type for transactions, used for tracking transaction processing.
 */
export enum OperationType {
  SpokeBorrow = 'SPOKE_BORROW',
  SpokeRepay = 'SPOKE_REPAY',
  SpokeSupply = 'SPOKE_SUPPLY',
  SpokeWithdraw = 'SPOKE_WITHDRAW',
  SpokeUpdateUserRiskPremium = 'SPOKE_UPDATE_USER_RISK_PREMIUM',
  SpokeUpdateUserDynamicConfig = 'SPOKE_UPDATE_USER_DYNAMIC_CONFIG',
  SpokeSetUserUsingAsCollateral = 'SPOKE_SET_USER_USING_AS_COLLATERAL',
  SpokeSetUserPositionManager = 'SPOKE_SET_USER_POSITION_MANAGER',
  RenounceSpokeUserPositionManager = 'RENOUNCE_SPOKE_USER_POSITION_MANAGER',
  Liquidation = 'LIQUIDATION',
}

/**
 * The filter for chains.
 */
export enum ChainsFilter {
  TESTNET_ONLY = 'TESTNET_ONLY',
  MAINNET_ONLY = 'MAINNET_ONLY',
  ALL = 'ALL',
}

/**
 * The activity type for user history.
 */
export enum ActivityType {
  Borrow = 'BORROW',
  Supply = 'SUPPLY',
  Withdraw = 'WITHDRAW',
  Repay = 'REPAY',
  Liquidated = 'LIQUIDATED',
  SetAsCollateral = 'SET_AS_COLLATERAL',
  UpdatedDynamicConfig = 'UPDATED_DYNAMIC_CONFIG',
  UpdatedRiskPremium = 'UPDATED_RISK_PREMIUM',
  TokenToTokenSwap = 'TOKEN_TO_TOKEN_SWAP',
  SupplySwap = 'SUPPLY_SWAP',
  BorrowSwap = 'BORROW_SWAP',
  RepayWithSupply = 'REPAY_WITH_SUPPLY',
  WithdrawSwap = 'WITHDRAW_SWAP',
  Leverage = 'LEVERAGE',
  /**
   * A reserve's collateral factor, max liquidation bonus or liquidation fee changed.
   * Has no user, and is not returned when filtering by user or user position.
   */
  UpdatedReserveDynamicConfig = 'UPDATED_RESERVE_DYNAMIC_CONFIG',
  /**
   * A reserve's price source changed.
   * Has no user, and is not returned when filtering by user or user position.
   */
  UpdatedReservePriceSource = 'UPDATED_RESERVE_PRICE_SOURCE',
  /**
   * A spoke's liquidation config changed.
   * Has no user, and is not returned when filtering by user or user position.
   */
  UpdatedSpokeLiquidationConfig = 'UPDATED_SPOKE_LIQUIDATION_CONFIG',
}

/**
 * The APY metric for comparing rates.
 */
export enum ApyMetric {
  Highest = 'HIGHEST',
  Lowest = 'LOWEST',
  Average = 'AVERAGE',
}

/**
 * The collateral metric for comparing collateral factors.
 */
export enum CollateralMetric {
  Highest = 'HIGHEST',
  Lowest = 'LOWEST',
}

/**
 * The currency for fiat amounts.
 */
export enum Currency {
  Usd = 'USD',
  Eur = 'EUR',
  Gbp = 'GBP',
}

/**
 * The filter for reserve holders.
 */
export enum ReserveHoldersFilter {
  /**
   * Filter by wallets that have supplied to this reserve.
   */
  Supplied = 'SUPPLIED',
  /**
   * Filter by wallets that have borrowed from this reserve.
   */
  Borrowed = 'BORROWED',
}

/**
 * How a reserve's price source prices the asset.
 */
export enum ReserveOracleKind {
  /**
   * The price follows one or more market feeds.
   */
  Market = 'MARKET',
  /**
   * The price is a constant set in the source contract.
   */
  Fixed = 'FIXED',
  /**
   * The price is set by hand by an admin.
   */
  Manual = 'MANUAL',
}

/**
 * What kind of account owns an oracle or feed contract.
 */
export enum ReserveOracleOwnerKind {
  /**
   * A Safe multisig.
   */
  Safe = 'SAFE',
  /**
   * An externally owned account, with no code.
   */
  Eoa = 'EOA',
  /**
   * A contract that is not a Safe.
   */
  Contract = 'CONTRACT',
}

/**
 * The filter for reserves request.
 */
export enum ReservesRequestFilter {
  Supply = 'SUPPLY',
  Borrow = 'BORROW',
  Collateral = 'COLLATERAL',
  All = 'ALL',
}

/**
 * The balance on which a reward accrues.
 */
export enum RewardAccrualBasis {
  /** The account's whole balance on the rewarded leg. */
  Gross = 'GROSS',
  /** The balance less the holdings specified by `nettedBy`, floored at zero. */
  Net = 'NET',
}

/**
 * The borrow swap kind for debt swaps.
 */
export enum BorrowSwapKind {
  Current = 'CURRENT',
  New = 'NEW',
}

/**
 * The repay with supply kind for repay swaps.
 */
export enum RepayWithSupplyKind {
  Repay = 'REPAY',
  Supply = 'SUPPLY',
}

/**
 * The supply swap kind for supply swaps.
 */
export enum SupplySwapKind {
  Current = 'CURRENT',
  New = 'NEW',
}

/**
 * The withdraw swap kind for withdraw swaps.
 */
export enum WithdrawSwapKind {
  Withdraw = 'WITHDRAW',
  Buy = 'BUY',
}

/**
 * A position swap, for asking whether a reserve can be its source (`canSwapFrom`)
 * or its destination (`canSwapTo`). Each side is the one its quote names.
 */
export enum PositionSwapType {
  /**
   * From the current supply to the new one.
   */
  SupplySwap = 'SUPPLY_SWAP',
  /**
   * From the current debt to the new one.
   */
  BorrowSwap = 'BORROW_SWAP',
  /**
   * From the debt being repaid to the supply that repays it.
   */
  RepayWithSupply = 'REPAY_WITH_SUPPLY',
  /**
   * From the debt borrowed to the collateral it buys.
   */
  Leverage = 'LEVERAGE',
}

/**
 * Order class indicating market or limit order type.
 */
export enum OrderClass {
  /**
   * Market order - executed immediately at current market price
   */
  Market = 'MARKET',
  /**
   * Limit order - executed at specified price or better
   */
  Limit = 'LIMIT',
}

/**
 * The filter for order status.
 */
export enum OrderStatusFilter {
  Cancelled = 'CANCELLED',
  Expired = 'EXPIRED',
  Fulfilled = 'FULFILLED',
  Open = 'OPEN',
  PendingSignature = 'PENDING_SIGNATURE',
}

/**
 * The filter for swap status.
 */
export enum SwapStatusFilter {
  Cancelled = 'CANCELLED',
  Expired = 'EXPIRED',
  Fulfilled = 'FULFILLED',
  Open = 'OPEN',
  PendingSignature = 'PENDING_SIGNATURE',
}

/**
 * The category for tokens.
 */
export enum TokenCategory {
  Stablecoin = 'STABLECOIN',
  EthCorrelated = 'ETH_CORRELATED',
  TokenizedStock = 'TOKENIZED_STOCK',
  BtcDerived = 'BTC_DERIVED',
  YieldBearingStable = 'YIELD_BEARING_STABLE',
  Commodity = 'COMMODITY',
  ProjectToken = 'PROJECT_TOKEN',
}

/**
 * The heading a token is listed under.
 */
export enum TokenCategoryGroup {
  /**
   * Crypto assets, including every token in no category.
   */
  Crypto = 'CRYPTO',
  /**
   * Tokenized stocks.
   */
  Stocks = 'STOCKS',
  /**
   * Commodities.
   */
  Commodities = 'COMMODITIES',
}

/**
 * The width of a square token icon, in pixels.
 */
export enum IconSize {
  /**
   * 16 pixels wide.
   */
  W16 = 'W16',
  /**
   * 32 pixels wide.
   */
  W32 = 'W32',
  /**
   * 64 pixels wide.
   */
  W64 = 'W64',
  /**
   * 128 pixels wide.
   */
  W128 = 'W128',
  /**
   * 256 pixels wide.
   */
  W256 = 'W256',
}

/**
 * The encoding of a token icon.
 */
export enum IconFormat {
  /**
   * PNG image.
   */
  Png = 'PNG',
  /**
   * WebP image.
   */
  Webp = 'WEBP',
}

/**
 * The update type for user position conditions.
 */
export enum UserPositionConditionsUpdate {
  AllDynamicConfig = 'ALL_DYNAMIC_CONFIG',
  JustRiskPremium = 'JUST_RISK_PREMIUM',
}

/**
 * Quote accuracy level for swap quotes.
 */
export enum QuoteAccuracy {
  /**
   * Fast price quality - faster response, potentially less accurate price
   */
  Fast = 'FAST',
  /**
   * Verified price quality - more accurate price, potentially slower response
   */
  Accurate = 'ACCURATE',
}

/**
 * Order class indicating market or limit order type.
 */
export enum SwapOrderClass {
  /**
   * Market order - executed immediately at current market price
   */
  Market = 'MARKET',
  /**
   * Limit order - executed at specified price or better
   */
  Limit = 'LIMIT',
}

/**
 * The status of a swap activity.
 */
export enum SwapActivityStatus {
  /**
   * The swap was fulfilled successfully
   */
  Fulfilled = 'FULFILLED',
  /**
   * The swap was cancelled
   */
  Cancelled = 'CANCELLED',
  /**
   * The swap expired before being fulfilled
   */
  Expired = 'EXPIRED',
}

/**
 * The swap kind for token swaps.
 */
export enum TokenSwapKind {
  /**
   * Buy a specific amount of the target token
   */
  Buy = 'BUY',
  /**
   * Sell a specific amount of the source token
   */
  Sell = 'SELL',
}

/**
 * The kind of link or fact shown on an external curator's profile.
 */
export enum ExternalCuratorDetailKind {
  /**
   * The curator's X (Twitter) profile.
   */
  X = 'X',
  /**
   * The curator's website.
   */
  Website = 'WEBSITE',
}
