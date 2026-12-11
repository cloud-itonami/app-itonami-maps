import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MapsCredentialContract } from './MapsCredentialContract.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace MapsDeployOperation {
  export type PropertyKeys =
    | 'command'
    | 'contractId'
    | 'credentialSource'
    | 'dryRunVerified'
    | 'egressDefaultOff'
    | 'executionMode'
    | 'imageRef'
    | 'namespace'
    | 'operationId'
    | 'planSummary'
    | 'recordedAt'
    | 'status'
    | 'targetDumper'
    | 'validationDigest';

  export interface Links {
    readonly credentialContract: $SingleLinkAccessor<MapsCredentialContract>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Command'
     */
    readonly command: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContractId'
     */
    readonly contractId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CredentialSource'
     */
    readonly credentialSource: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DryRunVerified'
     */
    readonly dryRunVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressDefaultOff'
     */
    readonly egressDefaultOff: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ImageRef'
     */
    readonly imageRef: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Namespace'
     */
    readonly namespace: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationId'
     */
    readonly operationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PlanSummary'
     */
    readonly planSummary: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecordedAt'
     */
    readonly recordedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetDumper'
     */
    readonly targetDumper: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MapsDeployOperation, MapsDeployOperation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MapsDeployOperation.Props = keyof MapsDeployOperation.Props,
  > = $Osdk.Instance<MapsDeployOperation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MapsDeployOperation.Props = keyof MapsDeployOperation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MapsDeployOperation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MapsDeployOperation';
  primaryKeyApiName: 'operationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MapsDeployOperation.ObjectSet;
    props: MapsDeployOperation.Props;
    linksType: MapsDeployOperation.Links;
    strictProps: MapsDeployOperation.StrictProps;
    requiredProps: 'operationId';
    apiName: 'MapsDeployOperation';
    description: undefined;
    displayName: 'Maps Deploy Operation';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      credentialContract: $ObjectMetadata.Link<MapsCredentialContract, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'operationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Command'
       */
      command: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContractId'
       */
      contractId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CredentialSource'
       */
      credentialSource: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DryRunVerified'
       */
      dryRunVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressDefaultOff'
       */
      egressDefaultOff: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ImageRef'
       */
      imageRef: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Namespace'
       */
      namespace: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationId'
       */
      operationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlanSummary'
       */
      planSummary: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecordedAt'
       */
      recordedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetDumper'
       */
      targetDumper: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MapsDeployOperation';
    status: 'ACTIVE';
    titleProperty: 'command';
    type: 'object';
    visibility: undefined;
  };
}

export const MapsDeployOperation = {
  type: 'object',
  apiName: 'MapsDeployOperation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'operationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MapsDeployOperation',
  },
} satisfies MapsDeployOperation & { internalDoNotUseMetadata: { rid: string } } as MapsDeployOperation;
