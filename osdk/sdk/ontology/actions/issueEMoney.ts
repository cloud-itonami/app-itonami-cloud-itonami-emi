import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueEMoney {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    amount: {
      displayName: 'Amount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currencyCode: {
      displayName: 'CurrencyCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    governorApproved: {
      displayName: 'GovernorApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuanceId: {
      displayName: 'IssuanceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    issuanceTimestamp: {
      displayName: 'IssuanceTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reserveRatio: {
      displayName: 'ReserveRatio';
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
   * Initiate a new e-money issuance event through the EMI-LLM actor pipeline, subject to EMIGovernor approval and reserve ratio validation.
   */
  export interface Params {
    readonly amount: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currencyCode: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuanceId: ActionParam.PrimitiveType<'string'>;

    readonly issuanceTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly operatorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly reserveRatio?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate a new e-money issuance event through the EMI-LLM actor pipeline, subject to EMIGovernor approval and reserve ratio validation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueEMoney.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueEMoney.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate a new e-money issuance event through the EMI-LLM actor pipeline, subject to EMIGovernor approval and reserve ratio validation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} amount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currencyCode
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorApproved]
 * @param {ActionParam.PrimitiveType<"string">} issuanceId
 * @param {ActionParam.PrimitiveType<"timestamp">} issuanceTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [operatorId]
 * @param {ActionParam.PrimitiveType<"double">} [reserveRatio]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueEMoney extends ActionDefinition<issueEMoney.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueEMoney';
    description: 'Initiate a new e-money issuance event through the EMI-LLM actor pipeline, subject to EMIGovernor approval and reserve ratio validation.';
    displayName: 'Issue E-Money';
    modifiedEntities: {
      EmoneyIssuance: {
        created: true;
        modified: false;
      };
    };
    parameters: issueEMoney.ParamsDefinition;
    rid: 'ri.action.issue-e-money';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-e-money';

    signatures: issueEMoney.Signatures;
  };
  apiName: 'issueEMoney';
  type: 'action';
  unsanitizedApiName: 'issue-e-money';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueEMoney: issueEMoney = {
  apiName: 'issueEMoney',
  type: 'action',
  unsanitizedApiName: 'issue-e-money',
  osdkMetadata: $osdkMetadata,
};
