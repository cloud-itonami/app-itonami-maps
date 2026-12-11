import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace planBuildPush {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    command: {
      displayName: 'Command';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    imageRef: {
      displayName: 'ImageRef';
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
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    planSummary: {
      displayName: 'PlanSummary';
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
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetDumper: {
      displayName: 'TargetDumper';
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
   * Plan or record a multi-pod maps-bulk-ingest OCI image build/push under ADR-2608130100 Green-Cross Security.
   */
  export interface Params {
    readonly command: ActionParam.PrimitiveType<'string'>;

    readonly contractId: ActionParam.PrimitiveType<'string'>;

    readonly credentialSource: ActionParam.PrimitiveType<'string'>;

    readonly dryRunVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly egressDefaultOff: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly imageRef: ActionParam.PrimitiveType<'string'>;

    readonly namespace: ActionParam.PrimitiveType<'string'>;

    readonly operationId: ActionParam.PrimitiveType<'string'>;

    readonly planSummary: ActionParam.PrimitiveType<'string'>;

    readonly recordedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly targetDumper: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Plan or record a multi-pod maps-bulk-ingest OCI image build/push under ADR-2608130100 Green-Cross Security.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: planBuildPush.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<planBuildPush.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Plan or record a multi-pod maps-bulk-ingest OCI image build/push under ADR-2608130100 Green-Cross Security.
 * @param {ActionParam.PrimitiveType<"string">} command
 * @param {ActionParam.PrimitiveType<"string">} contractId
 * @param {ActionParam.PrimitiveType<"string">} credentialSource
 * @param {ActionParam.PrimitiveType<"boolean">} dryRunVerified
 * @param {ActionParam.PrimitiveType<"boolean">} egressDefaultOff
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} imageRef
 * @param {ActionParam.PrimitiveType<"string">} namespace
 * @param {ActionParam.PrimitiveType<"string">} operationId
 * @param {ActionParam.PrimitiveType<"string">} planSummary
 * @param {ActionParam.PrimitiveType<"timestamp">} recordedAt
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"string">} targetDumper
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface planBuildPush extends ActionDefinition<planBuildPush.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'planBuildPush';
    description: 'Plan or record a multi-pod maps-bulk-ingest OCI image build/push under ADR-2608130100 Green-Cross Security.';
    displayName: 'Plan Build & Push';
    modifiedEntities: {
      MapsDeployOperation: {
        created: true;
        modified: false;
      };
    };
    parameters: planBuildPush.ParamsDefinition;
    rid: 'ri.action.plan-build-push';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'plan-build-push';

    signatures: planBuildPush.Signatures;
  };
  apiName: 'planBuildPush';
  type: 'action';
  unsanitizedApiName: 'plan-build-push';
  osdkMetadata: typeof $osdkMetadata;
}

export const planBuildPush: planBuildPush = {
  apiName: 'planBuildPush',
  type: 'action',
  unsanitizedApiName: 'plan-build-push',
  osdkMetadata: $osdkMetadata,
};
