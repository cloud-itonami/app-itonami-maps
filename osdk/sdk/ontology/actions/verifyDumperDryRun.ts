import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyDumperDryRun {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    deploymentName: {
      displayName: 'DeploymentName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    imageRef: {
      displayName: 'ImageRef';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    manifestPath: {
      displayName: 'ManifestPath';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    serviceFqdn: {
      displayName: 'ServiceFqdn';
      multiplicity: false;
      nullable: true;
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
   * Marks a bulk-ingest dumper as dry-run verified after successful validation, updating the dryRunVerified flag and recording the validation digest.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deploymentName: ActionParam.PrimitiveType<'string'>;

    readonly dumperId: ActionParam.PrimitiveType<'string'>;

    readonly dumperName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly imageRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly manifestPath?: ActionParam.PrimitiveType<'string'> | null;

    readonly namespace: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly serviceFqdn?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a bulk-ingest dumper as dry-run verified after successful validation, updating the dryRunVerified flag and recording the validation digest.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyDumperDryRun.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyDumperDryRun.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a bulk-ingest dumper as dry-run verified after successful validation, updating the dryRunVerified flag and recording the validation digest.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} deploymentName
 * @param {ActionParam.PrimitiveType<"string">} dumperId
 * @param {ActionParam.PrimitiveType<"string">} dumperName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [imageRef]
 * @param {ActionParam.PrimitiveType<"string">} [manifestPath]
 * @param {ActionParam.PrimitiveType<"string">} namespace
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [serviceFqdn]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyDumperDryRun extends ActionDefinition<verifyDumperDryRun.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyDumperDryRun';
    description: 'Marks a bulk-ingest dumper as dry-run verified after successful validation, updating the dryRunVerified flag and recording the validation digest.';
    displayName: 'Verify Dumper Dry Run';
    modifiedEntities: {
      MapsBulkIngestDumper: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyDumperDryRun.ParamsDefinition;
    rid: 'ri.action.verify-dumper-dry-run';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-dumper-dry-run';

    signatures: verifyDumperDryRun.Signatures;
  };
  apiName: 'verifyDumperDryRun';
  type: 'action';
  unsanitizedApiName: 'verify-dumper-dry-run';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyDumperDryRun: verifyDumperDryRun = {
  apiName: 'verifyDumperDryRun',
  type: 'action',
  unsanitizedApiName: 'verify-dumper-dry-run',
  osdkMetadata: $osdkMetadata,
};
