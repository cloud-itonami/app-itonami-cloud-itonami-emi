import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerOperator {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    blueprintVersion: {
      displayName: 'BlueprintVersion';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deploymentRegion: {
      displayName: 'DeploymentRegion';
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
    isAuthorized: {
      displayName: 'IsAuthorized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    licenseNumber: {
      displayName: 'LicenseNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Register a qualified, licensed operator in the registry to authorize them to fork, deploy, and run the EMI business blueprint.
   */
  export interface Params {
    readonly blueprintVersion?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deploymentRegion: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAuthorized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly licenseNumber: ActionParam.PrimitiveType<'string'>;

    readonly operatorId: ActionParam.PrimitiveType<'string'>;

    readonly registeredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a qualified, licensed operator in the registry to authorize them to fork, deploy, and run the EMI business blueprint.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerOperator.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerOperator.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a qualified, licensed operator in the registry to authorize them to fork, deploy, and run the EMI business blueprint.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [blueprintVersion]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} deploymentRegion
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAuthorized]
 * @param {ActionParam.PrimitiveType<"string">} licenseNumber
 * @param {ActionParam.PrimitiveType<"string">} operatorId
 * @param {ActionParam.PrimitiveType<"timestamp">} registeredAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerOperator extends ActionDefinition<registerOperator.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerOperator';
    description: 'Register a qualified, licensed operator in the registry to authorize them to fork, deploy, and run the EMI business blueprint.';
    displayName: 'Register Operator';
    modifiedEntities: {
      OperatorRegistry: {
        created: true;
        modified: false;
      };
    };
    parameters: registerOperator.ParamsDefinition;
    rid: 'ri.action.register-operator';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-operator';

    signatures: registerOperator.Signatures;
  };
  apiName: 'registerOperator';
  type: 'action';
  unsanitizedApiName: 'register-operator';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerOperator: registerOperator = {
  apiName: 'registerOperator',
  type: 'action',
  unsanitizedApiName: 'register-operator',
  osdkMetadata: $osdkMetadata,
};
