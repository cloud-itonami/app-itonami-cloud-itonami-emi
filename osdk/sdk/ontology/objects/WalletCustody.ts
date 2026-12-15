import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EmoneyIssuance } from './EmoneyIssuance.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace WalletCustody {
  export type PropertyKeys =
    | 'balance'
    | 'createdAt'
    | 'custodianEntity'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'issuanceId'
    | 'openedAt'
    | 'safeguardingStatus'
    | 'updatedAt'
    | 'validationDigest'
    | 'walletId';

  export interface Links {
    readonly walletAccount: $SingleLinkAccessor<EmoneyIssuance>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Balance'
     */
    readonly balance: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CustodianEntity'
     */
    readonly custodianEntity: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssuanceId'
     */
    readonly issuanceId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OpenedAt'
     */
    readonly openedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SafeguardingStatus'
     */
    readonly safeguardingStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WalletId'
     */
    readonly walletId: $PropType['string'];
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<WalletCustody, WalletCustody.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WalletCustody.Props = keyof WalletCustody.Props,
  > = $Osdk.Instance<WalletCustody, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WalletCustody.Props = keyof WalletCustody.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WalletCustody extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WalletCustody';
  primaryKeyApiName: 'walletId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WalletCustody.ObjectSet;
    props: WalletCustody.Props;
    linksType: WalletCustody.Links;
    strictProps: WalletCustody.StrictProps;
    requiredProps: 'walletId';
    apiName: 'WalletCustody';
    description: 'A custody record for an e-money wallet, tracking balance, safeguarding status, and lifecycle state within the EMI actor graph.';
    displayName: 'Wallet Custody Account';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      walletAccount: $ObjectMetadata.Link<EmoneyIssuance, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'walletId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Balance'
       */
      balance: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CustodianEntity'
       */
      custodianEntity: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssuanceId'
       */
      issuanceId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OpenedAt'
       */
      openedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SafeguardingStatus'
       */
      safeguardingStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WalletId'
       */
      walletId: $PropertyDef<'string', 'non-nullable', 'single'>;
    };
    rid: 'ri.WalletCustody';
    status: 'ACTIVE';
    titleProperty: 'walletId';
    type: 'object';
    visibility: undefined;
  };
}

export const WalletCustody = {
  type: 'object',
  apiName: 'WalletCustody',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'walletId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WalletCustody',
  },
} satisfies WalletCustody & { internalDoNotUseMetadata: { rid: string } } as WalletCustody;
