import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EmoneyIssuance } from './EmoneyIssuance.js';
import type { ActorPhase } from './ActorPhase.js';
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

export namespace RegulatoryCompliance {
  export type PropertyKeys =
    | 'checklistVersion'
    | 'complianceId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isCompliant'
    | 'issuanceId'
    | 'jurisdiction'
    | 'passedAt'
    | 'riskScore'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly complianceCheckpoint: $SingleLinkAccessor<EmoneyIssuance>;
    readonly complianceRecords: ActorPhase.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ChecklistVersion'
     */
    readonly checklistVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ComplianceId'
     */
    readonly complianceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsCompliant'
     */
    readonly isCompliant: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssuanceId'
     */
    readonly issuanceId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Jurisdiction'
     */
    readonly jurisdiction: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PassedAt'
     */
    readonly passedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RiskScore'
     */
    readonly riskScore: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RegulatoryCompliance, RegulatoryCompliance.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegulatoryCompliance.Props = keyof RegulatoryCompliance.Props,
  > = $Osdk.Instance<RegulatoryCompliance, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegulatoryCompliance.Props = keyof RegulatoryCompliance.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RegulatoryCompliance extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RegulatoryCompliance';
  primaryKeyApiName: 'complianceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RegulatoryCompliance.ObjectSet;
    props: RegulatoryCompliance.Props;
    linksType: RegulatoryCompliance.Links;
    strictProps: RegulatoryCompliance.StrictProps;
    requiredProps: 'complianceId';
    apiName: 'RegulatoryCompliance';
    description: 'A compliance checkpoint record produced by the EMIGovernor during the supervised superstep loop, validating jurisdictional requirements.';
    displayName: 'Regulatory Compliance Checkpoint';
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
      complianceCheckpoint: $ObjectMetadata.Link<EmoneyIssuance, false>;
      complianceRecords: $ObjectMetadata.Link<ActorPhase, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'complianceId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ChecklistVersion'
       */
      checklistVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ComplianceId'
       */
      complianceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsCompliant'
       */
      isCompliant: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssuanceId'
       */
      issuanceId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Jurisdiction'
       */
      jurisdiction: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PassedAt'
       */
      passedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RiskScore'
       */
      riskScore: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.RegulatoryCompliance';
    status: 'ACTIVE';
    titleProperty: 'complianceId';
    type: 'object';
    visibility: undefined;
  };
}

export const RegulatoryCompliance = {
  type: 'object',
  apiName: 'RegulatoryCompliance',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'complianceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RegulatoryCompliance',
  },
} satisfies RegulatoryCompliance & { internalDoNotUseMetadata: { rid: string } } as RegulatoryCompliance;
