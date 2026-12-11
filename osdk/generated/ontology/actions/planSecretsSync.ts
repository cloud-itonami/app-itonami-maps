import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace planSecretsSync {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contractId: {
      displayName: 'ContractId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    credentialSource: {
      displayName: 'CredentialSource';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dryRunVerified: {
      displayName: 'DryRunVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    egressDefaultOff: {
      displayName: 'EgressDefaultOff';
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
    keychainProhibited: {
      displayName: 'KeychainProhibited';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    namespace: {
      displayName: 'Namespace';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    redactionEnforced: {
      displayName: 'RedactionEnforced';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    requiredKeys: {
      displayName: 'RequiredKeys';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    secretName: {
      displayName: 'SecretName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Validate and plan an ADR-0093 Credential-Card secret sync for maps-bulk-ingest without macOS Keychain access or secret leakage.
   */
  export interface Params {
    readonly contractId: ActionParam.PrimitiveType<'string'>;

    readonly credentialSource: ActionParam.PrimitiveType<'string'>;

    readonly dryRunVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly egressDefaultOff: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly keychainProhibited: ActionParam.PrimitiveType<'boolean'>;

    readonly namespace: ActionParam.PrimitiveType<'string'>;

    readonly redactionEnforced: ActionParam.PrimitiveType<'boolean'>;

    readonly requiredKeys: ActionParam.PrimitiveType<'string'>;

    readonly secretName: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Validate and plan an ADR-0093 Credential-Card secret sync for maps-bulk-ingest without macOS Keychain access or secret leakage.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: planSecretsSync.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<planSecretsSync.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Validate and plan an ADR-0093 Credential-Card secret sync for maps-bulk-ingest without macOS Keychain access or secret leakage.
 * @param {ActionParam.PrimitiveType<"string">} contractId
 * @param {ActionParam.PrimitiveType<"string">} credentialSource
 * @param {ActionParam.PrimitiveType<"boolean">} dryRunVerified
 * @param {ActionParam.PrimitiveType<"boolean">} egressDefaultOff
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} keychainProhibited
 * @param {ActionParam.PrimitiveType<"string">} namespace
 * @param {ActionParam.PrimitiveType<"boolean">} redactionEnforced
 * @param {ActionParam.PrimitiveType<"string">} requiredKeys
 * @param {ActionParam.PrimitiveType<"string">} secretName
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} verifiedAt
 */
export interface planSecretsSync extends ActionDefinition<planSecretsSync.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'planSecretsSync';
    description: 'Validate and plan an ADR-0093 Credential-Card secret sync for maps-bulk-ingest without macOS Keychain access or secret leakage.';
    displayName: 'Plan Secrets Sync';
    modifiedEntities: {
      MapsCredentialContract: {
        created: true;
        modified: false;
      };
    };
    parameters: planSecretsSync.ParamsDefinition;
    rid: 'ri.action.plan-secrets-sync';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'plan-secrets-sync';

    signatures: planSecretsSync.Signatures;
  };
  apiName: 'planSecretsSync';
  type: 'action';
  unsanitizedApiName: 'plan-secrets-sync';
  osdkMetadata: typeof $osdkMetadata;
}

export const planSecretsSync: planSecretsSync = {
  apiName: 'planSecretsSync',
  type: 'action',
  unsanitizedApiName: 'plan-secrets-sync',
  osdkMetadata: $osdkMetadata,
};
