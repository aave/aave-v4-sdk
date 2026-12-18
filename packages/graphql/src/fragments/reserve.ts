import type { FragmentOf } from 'gql.tada';
import { graphql } from '../graphql';
import { HubAssetFragment } from './assets';
import {
  ChainFragment,
  DecimalNumberFragment,
  Erc20AmountFragment,
  Erc20TokenFragment,
  PercentNumberFragment,
} from './common';
import { RewardFragment } from './rewards';
import { SpokeFragment } from './spoke';

export const ReserveSettingsFragment = graphql(
  `fragment ReserveSettings on ReserveSettings {
    __typename
    collateralFactor {
      ...PercentNumber
    }
    maxLiquidationBonus {
      ...PercentNumber
    }
    liquidationFee {
      ...PercentNumber
    }
    collateralRisk {
      ...PercentNumber
    }
    borrowable
    collateral
    suppliable
    receiveSharesEnabled
    latestDynamicConfigKey
    borrowCap {
      ...Erc20Amount
    }
    supplyCap {
      ...Erc20Amount
    }
  }`,
  [PercentNumberFragment, Erc20AmountFragment],
);
export type ReserveSettings = FragmentOf<typeof ReserveSettingsFragment>;

export const ReserveStatusFragment = graphql(
  `fragment ReserveStatus on ReserveStatus {
    __typename
    frozen
    paused
    active
  }`,
);
export type ReserveStatus = FragmentOf<typeof ReserveStatusFragment>;

export const ReserveOracleAdministrationFragment = graphql(
  `fragment ReserveOracleAdministration on ReserveOracleAdministration {
    __typename
    label
    owner
    ownerKind
    threshold
    signers
  }`,
);
export type ReserveOracleAdministration = FragmentOf<
  typeof ReserveOracleAdministrationFragment
>;

export const ReserveOracleFeedFragment = graphql(
  `fragment ReserveOracleFeed on ReserveOracleFeed {
    __typename
    address
    description
    lastUpdatedAt
    answer {
      ...DecimalNumber
    }
    heartbeatSeconds
    deviationThreshold {
      ...PercentNumber
    }
    administration {
      ...ReserveOracleAdministration
    }
  }`,
  [
    DecimalNumberFragment,
    PercentNumberFragment,
    ReserveOracleAdministrationFragment,
  ],
);
export type ReserveOracleFeed = FragmentOf<typeof ReserveOracleFeedFragment>;

export const ReserveOracleCappedRateFragment = graphql(
  `fragment ReserveOracleCappedRate on ReserveOracleCappedRate {
    __typename
    address
    description
    rate {
      ...DecimalNumber
    }
    maxRate {
      ...DecimalNumber
    }
    maxYearlyGrowth {
      ...PercentNumber
    }
    lastChangedAt
  }`,
  [DecimalNumberFragment, PercentNumberFragment],
);
export type ReserveOracleCappedRate = FragmentOf<
  typeof ReserveOracleCappedRateFragment
>;

export const ReserveOracleProviderFragment = graphql(
  `fragment ReserveOracleProvider on ReserveOracleProvider {
    __typename
    name
    url
  }`,
);
export type ReserveOracleProvider = FragmentOf<
  typeof ReserveOracleProviderFragment
>;

export const ReserveOracleMarketPriceFragment = graphql(
  `fragment ReserveOracleMarketPrice on ReserveOracleMarketPrice {
    __typename
    price
    lastUpdatedAt
  }`,
);
export type ReserveOracleMarketPrice = FragmentOf<
  typeof ReserveOracleMarketPriceFragment
>;

export const ReserveOracleFragment = graphql(
  `fragment ReserveOracle on ReserveOracle {
    __typename
    address
    kind
    description
    price {
      ...DecimalNumber
    }
    lastUpdatedAt
    maturity
    marketPrice {
      ...ReserveOracleMarketPrice
    }
    provider {
      ...ReserveOracleProvider
    }
    administration {
      ...ReserveOracleAdministration
    }
    createdAt
    creationTx
    feeds {
      ...ReserveOracleFeed
    }
    cappedRates {
      ...ReserveOracleCappedRate
    }
  }`,
  [
    DecimalNumberFragment,
    ReserveOracleAdministrationFragment,
    ReserveOracleFeedFragment,
    ReserveOracleMarketPriceFragment,
    ReserveOracleProviderFragment,
    ReserveOracleCappedRateFragment,
  ],
);
export type ReserveOracle = FragmentOf<typeof ReserveOracleFragment>;

export const ReserveSummaryFragment = graphql(
  `fragment ReserveSummary on ReserveSummary {
    __typename
    supplied {
      ...Erc20Amount
    }
    borrowed {
      ...Erc20Amount
    }
    suppliable {
      ...Erc20Amount
    }
    borrowable {
      ...Erc20Amount
    }
    supplyApy {
      ...PercentNumber
    }
    borrowApy {
      ...PercentNumber
    }
    underlyingApy {
      ...PercentNumber
    }
    rewards {
      ...Reward
    }
  }`,
  [Erc20AmountFragment, PercentNumberFragment, RewardFragment],
);
export type ReserveSummary = FragmentOf<typeof ReserveSummaryFragment>;

export const ReserveUserStateFragment = graphql(
  `fragment ReserveUserState on ReserveUserState {
    __typename
    balance {
      ...Erc20Amount
    }
    suppliable {
      ...Erc20Amount
    }
    borrowable {
      ...Erc20Amount
    }
    borrowApy {
      ...PercentNumber
    }
    collateralFactor {
      ...PercentNumber
    }
    maxLiquidationBonus {
      ...PercentNumber
    }
    liquidationFee {
      ...PercentNumber
    }
    dynamicConfigKey
  }`,
  [Erc20AmountFragment, PercentNumberFragment],
);
export type ReserveUserState = FragmentOf<typeof ReserveUserStateFragment>;

export const ReserveFragment = graphql(
  `fragment Reserve on Reserve {
    __typename
    id
    onChainId
    spoke {
      ...Spoke
    }
    chain {
      ...Chain
    }
    summary {
      ...ReserveSummary
    }
    settings {
      ...ReserveSettings
    }
    status {
      ...ReserveStatus
    }
    canBorrow
    canSupply
    canUseAsCollateral
    canSwapFrom
    canSwapTo
    canSwapSupplyFrom: canSwapFrom(type: SUPPLY_SWAP)
    canSwapSupplyTo: canSwapTo(type: SUPPLY_SWAP)
    canSwapBorrowFrom: canSwapFrom(type: BORROW_SWAP)
    canSwapBorrowTo: canSwapTo(type: BORROW_SWAP)
    canRepayWithSupply: canSwapFrom(type: REPAY_WITH_SUPPLY)
    canRepayWithThisSupply: canSwapTo(type: REPAY_WITH_SUPPLY)
    canLeverage: canSwapFrom(type: LEVERAGE)
    canLeverageWith: canSwapTo(type: LEVERAGE)
    userState {
      ...ReserveUserState
    }
    asset {
      ...HubAsset
    }
  }`,
  [
    SpokeFragment,
    ChainFragment,
    ReserveSummaryFragment,
    ReserveSettingsFragment,
    ReserveStatusFragment,
    ReserveUserStateFragment,
    HubAssetFragment,
  ],
);
export type Reserve = FragmentOf<typeof ReserveFragment>;

export const ReserveHolderFragment = graphql(
  `fragment ReserveHolder on ReserveHolder {
    __typename
    address
    amount {
      ...Erc20Amount
    }
    weight {
      ...PercentNumber
    }
    lastActivityAt
  }`,
  [Erc20AmountFragment, PercentNumberFragment],
);
export type ReserveHolder = FragmentOf<typeof ReserveHolderFragment>;

export const ReserveInfoFragment = graphql(
  `fragment ReserveInfo on ReserveInfo {
    __typename
    id
    asset {
      ...HubAsset
    }
  }`,
  [HubAssetFragment],
);
export type ReserveInfo = FragmentOf<typeof ReserveInfoFragment>;

export const ReserveIdentityFragment = graphql(
  `fragment ReserveIdentity on Reserve {
    __typename
    id
    onChainId
    chain {
      ...Chain
    }
    spoke {
      __typename
      id
      name
      address
    }
    asset {
      __typename
      id
      onchainAssetId
      hub {
        __typename
        id
        name
        address
      }
      underlying {
        ...Erc20Token
      }
    }
  }`,
  [ChainFragment, Erc20TokenFragment],
);
export type ReserveIdentity = FragmentOf<typeof ReserveIdentityFragment>;
