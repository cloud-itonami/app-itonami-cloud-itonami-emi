import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WalletCustody } from './WalletCustody.js';
import type { RegulatoryCompliance } from './RegulatoryCompliance.js';
import type { OperatorRegistry } from './OperatorRegistry.js';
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

export namespace EmoneyIssuance {
  export type PropertyKeys =
    | 'amount'
    | 'createdAt'
    | 'currencyCode'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorApproved'
    | 'issuanceId'
    | 'issuanceTimestamp'
    | 'operatorId'
    | 'reserveRatio'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly issuanceEvent: $SingleLinkAccessor<OperatorRegistry>;
    readonly issuanceRecords: WalletCustody.ObjectSet;
    readonly issuanceRecordsViaIssuanceToCompliance: RegulatoryCompliance.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Amount'
     */
    readonly amount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrencyCode'
     */
    readonly currencyCode: $PropType['string'] | undefined;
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
     *   display name: 'GovernorApproved'
     */
    readonly governorApproved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssuanceId'
     */
    readonly issuanceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'IssuanceTimestamp'
     */
    readonly issuanceTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperatorId'
     */
    readonly operatorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReserveRatio'
     */
    readonly reserveRatio: $PropType['double'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<EmoneyIssuance, EmoneyIssuance.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EmoneyIssuance.Props = keyof EmoneyIssuance.Props,
  > = $Osdk.Instance<EmoneyIssuance, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EmoneyIssuance.Props = keyof EmoneyIssuance.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EmoneyIssuance extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EmoneyIssuance';
  primaryKeyApiName: 'issuanceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EmoneyIssuance.ObjectSet;
    props: EmoneyIssuance.Props;
    linksType: EmoneyIssuance.Links;
    strictProps: EmoneyIssuance.StrictProps;
    requiredProps: 'issuanceId';
    apiName: 'EmoneyIssuance';
    description: 'A single e-money issuance event tracked through the EMI-LLM actor pipeline, representing the creation of digital monetary units backed by fiat reserves.';
    displayName: 'E-Money Issuance Record';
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
      issuanceEvent: $ObjectMetadata.Link<OperatorRegistry, false>;
      issuanceRecords: $ObjectMetadata.Link<WalletCustody, true>;
      issuanceRecordsViaIssuanceToCompliance: $ObjectMetadata.Link<RegulatoryCompliance, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'issuanceId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Amount'
       */
      amount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrencyCode'
       */
      currencyCode: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GovernorApproved'
       */
      governorApproved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssuanceId'
       */
      issuanceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssuanceTimestamp'
       */
      issuanceTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperatorId'
       */
      operatorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReserveRatio'
       */
      reserveRatio: $PropertyDef<'double', 'nullable', 'single'>;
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
    };
    rid: 'ri.EmoneyIssuance';
    status: 'ACTIVE';
    titleProperty: 'issuanceId';
    type: 'object';
    visibility: undefined;
  };
}

export const EmoneyIssuance = {
  type: 'object',
  apiName: 'EmoneyIssuance',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'issuanceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EmoneyIssuance',
  },
} satisfies EmoneyIssuance & { internalDoNotUseMetadata: { rid: string } } as EmoneyIssuance;
