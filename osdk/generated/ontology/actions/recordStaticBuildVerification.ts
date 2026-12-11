import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordStaticBuildVerification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appId: {
      displayName: 'AppId';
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
    cspDerived: {
      displayName: 'CspDerived';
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
    pinnedFileCount: {
      displayName: 'PinnedFileCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    releaseId: {
      displayName: 'ReleaseId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    releaseManifestSha256: {
      displayName: 'ReleaseManifestSha256';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    runtimePinSha256: {
      displayName: 'RuntimePinSha256';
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
    tauriVersion: {
      displayName: 'TauriVersion';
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
    version: {
      displayName: 'Version';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Record verification of the @itonami/maps static dist/ release manifest, vendor runtime pins, and descriptor-derived CSP.
   */
  export interface Params {
    readonly appId: ActionParam.PrimitiveType<'string'>;

    readonly credentialSource: ActionParam.PrimitiveType<'string'>;

    readonly cspDerived: ActionParam.PrimitiveType<'string'>;

    readonly dryRunVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly egressDefaultOff: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly pinnedFileCount: ActionParam.PrimitiveType<'integer'>;

    readonly releaseId: ActionParam.PrimitiveType<'string'>;

    readonly releaseManifestSha256: ActionParam.PrimitiveType<'string'>;

    readonly runtimePinSha256: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly tauriVersion: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly version: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record verification of the @itonami/maps static dist/ release manifest, vendor runtime pins, and descriptor-derived CSP.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordStaticBuildVerification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordStaticBuildVerification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record verification of the @itonami/maps static dist/ release manifest, vendor runtime pins, and descriptor-derived CSP.
 * @param {ActionParam.PrimitiveType<"string">} appId
 * @param {ActionParam.PrimitiveType<"string">} credentialSource
 * @param {ActionParam.PrimitiveType<"string">} cspDerived
 * @param {ActionParam.PrimitiveType<"boolean">} dryRunVerified
 * @param {ActionParam.PrimitiveType<"boolean">} egressDefaultOff
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} pinnedFileCount
 * @param {ActionParam.PrimitiveType<"string">} releaseId
 * @param {ActionParam.PrimitiveType<"string">} releaseManifestSha256
 * @param {ActionParam.PrimitiveType<"string">} runtimePinSha256
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"string">} tauriVersion
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} verifiedAt
 * @param {ActionParam.PrimitiveType<"string">} version
 */
export interface recordStaticBuildVerification extends ActionDefinition<recordStaticBuildVerification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordStaticBuildVerification';
    description: 'Record verification of the @itonami/maps static dist/ release manifest, vendor runtime pins, and descriptor-derived CSP.';
    displayName: 'Record Static Build Verification';
    modifiedEntities: {
      MapsStaticReleaseArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: recordStaticBuildVerification.ParamsDefinition;
    rid: 'ri.action.record-static-build-verification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-static-build-verification';

    signatures: recordStaticBuildVerification.Signatures;
  };
  apiName: 'recordStaticBuildVerification';
  type: 'action';
  unsanitizedApiName: 'record-static-build-verification';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordStaticBuildVerification: recordStaticBuildVerification = {
  apiName: 'recordStaticBuildVerification',
  type: 'action',
  unsanitizedApiName: 'record-static-build-verification',
  osdkMetadata: $osdkMetadata,
};
