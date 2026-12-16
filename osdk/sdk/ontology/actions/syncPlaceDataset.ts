import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace syncPlaceDataset {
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
    datasetId: {
      displayName: 'DatasetId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    datasetName: {
      displayName: 'DatasetName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    deploymentId: {
      displayName: 'DeploymentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    digestSha256: {
      displayName: 'DigestSha256';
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
    featureCount: {
      displayName: 'FeatureCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    filePath: {
      displayName: 'FilePath';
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
    offlineBundled: {
      displayName: 'OfflineBundled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    resolution: {
      displayName: 'Resolution';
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
   * Records a dataset synchronization event, updating the lastSyncedAt timestamp and verifying the digest against the pinned value.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly datasetId: ActionParam.PrimitiveType<'string'>;

    readonly datasetName: ActionParam.PrimitiveType<'string'>;

    readonly deploymentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly digestSha256?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly featureCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly filePath: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly offlineBundled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly resolution: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a dataset synchronization event, updating the lastSyncedAt timestamp and verifying the digest against the pinned value.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: syncPlaceDataset.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<syncPlaceDataset.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a dataset synchronization event, updating the lastSyncedAt timestamp and verifying the digest against the pinned value.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} datasetId
 * @param {ActionParam.PrimitiveType<"string">} datasetName
 * @param {ActionParam.PrimitiveType<"string">} [deploymentId]
 * @param {ActionParam.PrimitiveType<"string">} [digestSha256]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [featureCount]
 * @param {ActionParam.PrimitiveType<"string">} filePath
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [offlineBundled]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} resolution
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface syncPlaceDataset extends ActionDefinition<syncPlaceDataset.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'syncPlaceDataset';
    description: 'Records a dataset synchronization event, updating the lastSyncedAt timestamp and verifying the digest against the pinned value.';
    displayName: 'Sync Place Dataset';
    modifiedEntities: {
      MapsPlaceDataset: {
        created: true;
        modified: false;
      };
    };
    parameters: syncPlaceDataset.ParamsDefinition;
    rid: 'ri.action.sync-place-dataset';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sync-place-dataset';

    signatures: syncPlaceDataset.Signatures;
  };
  apiName: 'syncPlaceDataset';
  type: 'action';
  unsanitizedApiName: 'sync-place-dataset';
  osdkMetadata: typeof $osdkMetadata;
}

export const syncPlaceDataset: syncPlaceDataset = {
  apiName: 'syncPlaceDataset',
  type: 'action',
  unsanitizedApiName: 'sync-place-dataset',
  osdkMetadata: $osdkMetadata,
};
