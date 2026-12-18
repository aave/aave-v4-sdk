import type {
  AnySelectionSet,
  AnyVariables,
  BigDecimal,
  BlockchainData,
  ChainId,
  Cursor,
  EvmAddress,
  JsonObject,
  Signature,
  TxHash,
  TypedSelectionSet,
  Void,
} from '@aave/types';
import {
  type DocumentDecoration,
  initGraphQLTada,
  type TadaDocumentNode,
} from 'gql.tada';
import type {
  ActivityType,
  ApyMetric,
  BorrowSwapKind,
  ChainsFilter,
  CollateralMetric,
  Currency,
  ExternalCuratorDetailKind,
  IconFormat,
  IconSize,
  OperationType,
  OrderClass,
  OrderDirection,
  OrderStatusFilter,
  PageSize,
  PositionSwapType,
  QuoteAccuracy,
  RepayWithSupplyKind,
  ReserveHoldersFilter,
  ReserveOracleKind,
  ReserveOracleOwnerKind,
  ReservesRequestFilter,
  RewardAccrualBasis,
  SupplySwapKind,
  SwapActivityStatus,
  SwapOrderClass,
  SwapStatusFilter,
  TimeWindow,
  TokenCategory,
  TokenCategoryGroup,
  TokenSwapKind,
  UserPositionConditionsUpdate,
  WithdrawSwapKind,
} from './enums';
import type { introspection } from './graphql-env';
import type {
  AssetId,
  HubAssetId,
  HubId,
  ID,
  OnChainHubAssetId,
  OnChainReserveId,
  OrderId,
  OrderQuoteId,
  ReserveId,
  RewardId,
  SpokeId,
  SwapId,
  SwapQuoteId,
  TokenId,
  TokenInfoId,
  UserBalanceId,
  UserBorrowItemId,
  UserPositionId,
  UserSupplyItemId,
} from './id';

export type { FragmentOf, ResultOf, VariablesOf } from 'gql.tada';

export const graphql = initGraphQLTada<{
  disableMasking: true;
  introspection: introspection;
  scalars: {
    ActivityType: ActivityType;
    AlwaysTrue: true;
    ApyMetric: ApyMetric;
    AssetId: AssetId;
    BigDecimal: BigDecimal;
    BigInt: bigint;
    BlockchainData: BlockchainData;
    Boolean: boolean;
    BorrowSwapKind: BorrowSwapKind;
    ChainId: ChainId;
    ChainsFilter: ChainsFilter;
    CollateralMetric: CollateralMetric;
    Currency: Currency;
    RepayWithSupplyKind: RepayWithSupplyKind;
    Cursor: Cursor;
    DateTime: Date;
    EvmAddress: EvmAddress;
    ExternalCuratorDetailKind: ExternalCuratorDetailKind;
    Float: number;
    HealthFactor: BigDecimal;
    HubAssetId: HubAssetId;
    HubId: HubId;
    IconFormat: IconFormat;
    IconSize: IconSize;
    ID: ID;
    Int: number;
    JSON: JsonObject;
    OnChainHubAssetId: OnChainHubAssetId;
    OnChainReserveId: OnChainReserveId;
    OperationType: OperationType;
    OrderClass: OrderClass;
    OrderDirection: OrderDirection;
    OrderId: OrderId;
    OrderQuoteId: OrderQuoteId;
    OrderStatusFilter: OrderStatusFilter;
    PageSize: PageSize;
    PositionSwapType: PositionSwapType;
    QuoteAccuracy: QuoteAccuracy;
    ReserveHoldersFilter: ReserveHoldersFilter;
    ReserveId: ReserveId;
    ReserveOracleKind: ReserveOracleKind;
    ReserveOracleOwnerKind: ReserveOracleOwnerKind;
    ReservesRequestFilter: ReservesRequestFilter;
    RewardAccrualBasis: RewardAccrualBasis;
    RewardId: RewardId;
    Signature: Signature;
    SpokeId: SpokeId;
    String: string;
    SupplySwapKind: SupplySwapKind;
    SwapActivityStatus: SwapActivityStatus;
    SwapId: SwapId;
    SwapOrderClass: SwapOrderClass;
    SwapQuoteId: SwapQuoteId;
    SwapStatusFilter: SwapStatusFilter;
    TimeWindow: TimeWindow;
    TokenCategory: TokenCategory;
    TokenCategoryGroup: TokenCategoryGroup;
    TokenId: TokenId;
    TokenInfoId: TokenInfoId;
    TokenSwapKind: TokenSwapKind;
    TxHash: TxHash;
    UserBalanceId: UserBalanceId;
    UserBorrowItemId: UserBorrowItemId;
    UserPositionConditionsUpdate: UserPositionConditionsUpdate;
    UserPositionId: UserPositionId;
    UserSupplyItemId: UserSupplyItemId;
    Void: Void;
    WithdrawSwapKind: WithdrawSwapKind;
  };
}>();

/**
 * @internal
 */
export type RequestOf<Document> = Document extends DocumentDecoration<
  unknown,
  infer Variables
>
  ? Variables extends { request: infer Request }
    ? Request
    : never
  : never;

/**
 * @internal
 */
export type FragmentDocumentFor<
  TGqlNode extends AnySelectionSet,
  TTypename extends string = TGqlNode extends TypedSelectionSet<infer TTypename>
    ? TTypename
    : never,
  TFragmentName extends string = TTypename,
> = TadaDocumentNode<
  TGqlNode,
  AnyVariables,
  {
    fragment: TFragmentName;
    on: TTypename;
    masked: false;
  }
>;

/**
 * @internal
 */
export type QueryDocumentFor<
  TValue,
  TVariables extends AnyVariables,
> = TadaDocumentNode<{ value: TValue }, TVariables>;
