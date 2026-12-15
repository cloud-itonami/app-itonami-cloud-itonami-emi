import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runComplianceCheck {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checklistVersion: {
      displayName: 'ChecklistVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    complianceId: {
      displayName: 'ComplianceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCompliant: {
      displayName: 'IsCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuanceId: {
      displayName: 'IssuanceId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    jurisdiction: {
      displayName: 'Jurisdiction';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    passedAt: {
      displayName: 'PassedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    riskScore: {
      displayName: 'RiskScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Execute a jurisdictional compliance checkpoint using the LLM advisor to draft and validate the evidence checklist.
   */
  export interface Params {
    readonly checklistVersion: ActionParam.PrimitiveType<'string'>;

    readonly complianceId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuanceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly jurisdiction: ActionParam.PrimitiveType<'string'>;

    readonly passedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly riskScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute a jurisdictional compliance checkpoint using the LLM advisor to draft and validate the evidence checklist.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runComplianceCheck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runComplianceCheck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Execute a jurisdictional compliance checkpoint using the LLM advisor to draft and validate the evidence checklist.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} checklistVersion
 * @param {ActionParam.PrimitiveType<"string">} complianceId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompliant]
 * @param {ActionParam.PrimitiveType<"string">} [issuanceId]
 * @param {ActionParam.PrimitiveType<"string">} jurisdiction
 * @param {ActionParam.PrimitiveType<"timestamp">} passedAt
 * @param {ActionParam.PrimitiveType<"double">} [riskScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runComplianceCheck extends ActionDefinition<runComplianceCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runComplianceCheck';
    description: 'Execute a jurisdictional compliance checkpoint using the LLM advisor to draft and validate the evidence checklist.';
    displayName: 'Run Compliance Check';
    modifiedEntities: {
      RegulatoryCompliance: {
        created: true;
        modified: false;
      };
    };
    parameters: runComplianceCheck.ParamsDefinition;
    rid: 'ri.action.run-compliance-check';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-compliance-check';

    signatures: runComplianceCheck.Signatures;
  };
  apiName: 'runComplianceCheck';
  type: 'action';
  unsanitizedApiName: 'run-compliance-check';
  osdkMetadata: typeof $osdkMetadata;
}

export const runComplianceCheck: runComplianceCheck = {
  apiName: 'runComplianceCheck',
  type: 'action',
  unsanitizedApiName: 'run-compliance-check',
  osdkMetadata: $osdkMetadata,
};
