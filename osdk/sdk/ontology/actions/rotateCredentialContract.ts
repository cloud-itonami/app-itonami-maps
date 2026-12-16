import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace rotateCredentialContract {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    contractId: {
      displayName: 'ContractId';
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
    credentialSource: {
      displayName: 'CredentialSource';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dumperId: {
      displayName: 'DumperId';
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
    keychainProhibited: {
      displayName: 'KeychainProhibited';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    namespace: {
      displayName: 'Namespace';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    redactionEnforced: {
      displayName: 'RedactionEnforced';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requiredKeys: {
      displayName: 'RequiredKeys';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    secretName: {
      displayName: 'SecretName';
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
  };

  /**
   * Records a credential rotation event, updating the lastRotatedAt timestamp and resetting the rotation interval counter.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly contractId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly credentialSource: ActionParam.PrimitiveType<'string'>;

    readonly dumperId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly keychainProhibited?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly namespace: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly redactionEnforced?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requiredKeys?: ActionParam.PrimitiveType<'string'> | null;

    readonly secretName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a credential rotation event, updating the lastRotatedAt timestamp and resetting the rotation interval counter.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: rotateCredentialContract.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<rotateCredentialContract.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a credential rotation event, updating the lastRotatedAt timestamp and resetting the rotation interval counter.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} contractId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} credentialSource
 * @param {ActionParam.PrimitiveType<"string">} [dumperId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [keychainProhibited]
 * @param {ActionParam.PrimitiveType<"string">} namespace
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"boolean">} [redactionEnforced]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [requiredKeys]
 * @param {ActionParam.PrimitiveType<"string">} secretName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface rotateCredentialContract extends ActionDefinition<rotateCredentialContract.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rotateCredentialContract';
    description: 'Records a credential rotation event, updating the lastRotatedAt timestamp and resetting the rotation interval counter.';
    displayName: 'Rotate Credential Contract';
    modifiedEntities: {
      MapsCredentialContract: {
        created: true;
        modified: false;
      };
    };
    parameters: rotateCredentialContract.ParamsDefinition;
    rid: 'ri.action.rotate-credential-contract';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'rotate-credential-contract';

    signatures: rotateCredentialContract.Signatures;
  };
  apiName: 'rotateCredentialContract';
  type: 'action';
  unsanitizedApiName: 'rotate-credential-contract';
  osdkMetadata: typeof $osdkMetadata;
}

export const rotateCredentialContract: rotateCredentialContract = {
  apiName: 'rotateCredentialContract',
  type: 'action',
  unsanitizedApiName: 'rotate-credential-contract',
  osdkMetadata: $osdkMetadata,
};
