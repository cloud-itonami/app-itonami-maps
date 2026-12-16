import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace prepareBasemapArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    artifactName: {
      displayName: 'ArtifactName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    preparedByScript: {
      displayName: 'PreparedByScript';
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
    sourceProjection: {
      displayName: 'SourceProjection';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tileSizePx: {
      displayName: 'TileSizePx';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    zoomLevelMax: {
      displayName: 'ZoomLevelMax';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    zoomLevelMin: {
      displayName: 'ZoomLevelMin';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Marks a basemap artifact as prepared and ready for offline bundling, computing and storing the SHA-256 digest.
   */
  export interface Params {
    readonly artifactId: ActionParam.PrimitiveType<'string'>;

    readonly artifactName: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly preparedByScript?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceProjection: ActionParam.PrimitiveType<'string'>;

    readonly tileSizePx?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly zoomLevelMax?: ActionParam.PrimitiveType<'integer'> | null;

    readonly zoomLevelMin: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a basemap artifact as prepared and ready for offline bundling, computing and storing the SHA-256 digest.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: prepareBasemapArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<prepareBasemapArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a basemap artifact as prepared and ready for offline bundling, computing and storing the SHA-256 digest.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactId
 * @param {ActionParam.PrimitiveType<"string">} artifactName
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [preparedByScript]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sourceProjection
 * @param {ActionParam.PrimitiveType<"integer">} [tileSizePx]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [zoomLevelMax]
 * @param {ActionParam.PrimitiveType<"integer">} zoomLevelMin
 */
export interface prepareBasemapArtifact extends ActionDefinition<prepareBasemapArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'prepareBasemapArtifact';
    description: 'Marks a basemap artifact as prepared and ready for offline bundling, computing and storing the SHA-256 digest.';
    displayName: 'Prepare Basemap Artifact';
    modifiedEntities: {
      MapsBasemapArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: prepareBasemapArtifact.ParamsDefinition;
    rid: 'ri.action.prepare-basemap-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'prepare-basemap-artifact';

    signatures: prepareBasemapArtifact.Signatures;
  };
  apiName: 'prepareBasemapArtifact';
  type: 'action';
  unsanitizedApiName: 'prepare-basemap-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const prepareBasemapArtifact: prepareBasemapArtifact = {
  apiName: 'prepareBasemapArtifact',
  type: 'action',
  unsanitizedApiName: 'prepare-basemap-artifact',
  osdkMetadata: $osdkMetadata,
};
