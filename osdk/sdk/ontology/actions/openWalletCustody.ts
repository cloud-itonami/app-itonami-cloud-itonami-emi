import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openWalletCustody {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    balance: {
      displayName: 'Balance';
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
    custodianEntity: {
      displayName: 'CustodianEntity';
      multiplicity: false;
      nullable: true;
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
    isActive: {
      displayName: 'IsActive';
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
    openedAt: {
      displayName: 'OpenedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    safeguardingStatus: {
      displayName: 'SafeguardingStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    walletId: {
      displayName: 'WalletId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Create a new e-money wallet custody account with safeguarding classification and assign it to a licensed custodian entity.
   */
  export interface Params {
    readonly balance: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly custodianEntity?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuanceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly openedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly safeguardingStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly walletId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new e-money wallet custody account with safeguarding classification and assign it to a licensed custodian entity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openWalletCustody.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openWalletCustody.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new e-money wallet custody account with safeguarding classification and assign it to a licensed custodian entity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} balance
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [custodianEntity]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} [issuanceId]
 * @param {ActionParam.PrimitiveType<"timestamp">} openedAt
 * @param {ActionParam.PrimitiveType<"string">} safeguardingStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} walletId
 */
export interface openWalletCustody extends ActionDefinition<openWalletCustody.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openWalletCustody';
    description: 'Create a new e-money wallet custody account with safeguarding classification and assign it to a licensed custodian entity.';
    displayName: 'Open Wallet Custody';
    modifiedEntities: {
      WalletCustody: {
        created: true;
        modified: false;
      };
    };
    parameters: openWalletCustody.ParamsDefinition;
    rid: 'ri.action.open-wallet-custody';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-wallet-custody';

    signatures: openWalletCustody.Signatures;
  };
  apiName: 'openWalletCustody';
  type: 'action';
  unsanitizedApiName: 'open-wallet-custody';
  osdkMetadata: typeof $osdkMetadata;
}

export const openWalletCustody: openWalletCustody = {
  apiName: 'openWalletCustody',
  type: 'action',
  unsanitizedApiName: 'open-wallet-custody',
  osdkMetadata: $osdkMetadata,
};
