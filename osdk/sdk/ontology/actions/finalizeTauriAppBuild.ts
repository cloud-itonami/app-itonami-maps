import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace finalizeTauriAppBuild {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    androidMinSdk: {
      displayName: 'AndroidMinSdk';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    buildId: {
      displayName: 'BuildId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    buildVersion: {
      displayName: 'BuildVersion';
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
    datasetId: {
      displayName: 'DatasetId';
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
    iconSetComplete: {
      displayName: 'IconSetComplete';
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
    rustToolchainVersion: {
      displayName: 'RustToolchainVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetPlatform: {
      displayName: 'TargetPlatform';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tauriVersion: {
      displayName: 'TauriVersion';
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
   * Marks a Tauri app build as finalized, verifying icon completeness and recording the build completion timestamp.
   */
  export interface Params {
    readonly androidMinSdk?: ActionParam.PrimitiveType<'integer'> | null;

    readonly artifactId?: ActionParam.PrimitiveType<'string'> | null;

    readonly buildId: ActionParam.PrimitiveType<'string'>;

    readonly buildVersion: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly datasetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly iconSetComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly rustToolchainVersion: ActionParam.PrimitiveType<'string'>;

    readonly targetPlatform: ActionParam.PrimitiveType<'string'>;

    readonly tauriVersion?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a Tauri app build as finalized, verifying icon completeness and recording the build completion timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: finalizeTauriAppBuild.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<finalizeTauriAppBuild.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a Tauri app build as finalized, verifying icon completeness and recording the build completion timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [androidMinSdk]
 * @param {ActionParam.PrimitiveType<"string">} [artifactId]
 * @param {ActionParam.PrimitiveType<"string">} buildId
 * @param {ActionParam.PrimitiveType<"string">} buildVersion
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [datasetId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [iconSetComplete]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} rustToolchainVersion
 * @param {ActionParam.PrimitiveType<"string">} targetPlatform
 * @param {ActionParam.PrimitiveType<"string">} [tauriVersion]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface finalizeTauriAppBuild extends ActionDefinition<finalizeTauriAppBuild.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'finalizeTauriAppBuild';
    description: 'Marks a Tauri app build as finalized, verifying icon completeness and recording the build completion timestamp.';
    displayName: 'Finalize Tauri App Build';
    modifiedEntities: {
      MapsTauriAppBuild: {
        created: true;
        modified: false;
      };
    };
    parameters: finalizeTauriAppBuild.ParamsDefinition;
    rid: 'ri.action.finalize-tauri-app-build';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'finalize-tauri-app-build';

    signatures: finalizeTauriAppBuild.Signatures;
  };
  apiName: 'finalizeTauriAppBuild';
  type: 'action';
  unsanitizedApiName: 'finalize-tauri-app-build';
  osdkMetadata: typeof $osdkMetadata;
}

export const finalizeTauriAppBuild: finalizeTauriAppBuild = {
  apiName: 'finalizeTauriAppBuild',
  type: 'action',
  unsanitizedApiName: 'finalize-tauri-app-build',
  osdkMetadata: $osdkMetadata,
};
