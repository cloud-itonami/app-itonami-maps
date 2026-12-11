import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace planApplyRollout {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    credentialSource: {
      displayName: 'CredentialSource';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    deploymentName: {
      displayName: 'DeploymentName';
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
    dumperId: {
      displayName: 'DumperId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dumperName: {
      displayName: 'DumperName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    imageRef: {
      displayName: 'ImageRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    manifestPath: {
      displayName: 'ManifestPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    namespace: {
      displayName: 'Namespace';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordedAt: {
      displayName: 'RecordedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    serviceFqdn: {
      displayName: 'ServiceFqdn';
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
  };

  /**
   * Plan or record Kubernetes deployment apply and rollout verification for a Maps bulk-ingest dumper.
   */
  export interface Params {
    readonly credentialSource: ActionParam.PrimitiveType<'string'>;

    readonly deploymentName: ActionParam.PrimitiveType<'string'>;

    readonly dryRunVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly dumperId: ActionParam.PrimitiveType<'string'>;

    readonly dumperName: ActionParam.PrimitiveType<'string'>;

    readonly egressDefaultOff: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly imageRef: ActionParam.PrimitiveType<'string'>;

    readonly manifestPath: ActionParam.PrimitiveType<'string'>;

    readonly namespace: ActionParam.PrimitiveType<'string'>;

    readonly recordedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly serviceFqdn: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Plan or record Kubernetes deployment apply and rollout verification for a Maps bulk-ingest dumper.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: planApplyRollout.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<planApplyRollout.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Plan or record Kubernetes deployment apply and rollout verification for a Maps bulk-ingest dumper.
 * @param {ActionParam.PrimitiveType<"string">} credentialSource
 * @param {ActionParam.PrimitiveType<"string">} deploymentName
 * @param {ActionParam.PrimitiveType<"boolean">} dryRunVerified
 * @param {ActionParam.PrimitiveType<"string">} dumperId
 * @param {ActionParam.PrimitiveType<"string">} dumperName
 * @param {ActionParam.PrimitiveType<"boolean">} egressDefaultOff
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} imageRef
 * @param {ActionParam.PrimitiveType<"string">} manifestPath
 * @param {ActionParam.PrimitiveType<"string">} namespace
 * @param {ActionParam.PrimitiveType<"timestamp">} recordedAt
 * @param {ActionParam.PrimitiveType<"string">} serviceFqdn
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface planApplyRollout extends ActionDefinition<planApplyRollout.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'planApplyRollout';
    description: 'Plan or record Kubernetes deployment apply and rollout verification for a Maps bulk-ingest dumper.';
    displayName: 'Plan Apply Rollout';
    modifiedEntities: {
      MapsBulkIngestDumper: {
        created: true;
        modified: false;
      };
    };
    parameters: planApplyRollout.ParamsDefinition;
    rid: 'ri.action.plan-apply-rollout';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'plan-apply-rollout';

    signatures: planApplyRollout.Signatures;
  };
  apiName: 'planApplyRollout';
  type: 'action';
  unsanitizedApiName: 'plan-apply-rollout';
  osdkMetadata: typeof $osdkMetadata;
}

export const planApplyRollout: planApplyRollout = {
  apiName: 'planApplyRollout',
  type: 'action',
  unsanitizedApiName: 'plan-apply-rollout',
  osdkMetadata: $osdkMetadata,
};
