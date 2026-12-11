import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MapsStaticReleaseArtifact } from './MapsStaticReleaseArtifact.js';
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

export namespace MapsDataSourcePin {
  export type PropertyKeys =
    | 'artifactSha256'
    | 'capability'
    | 'cid'
    | 'consentMode'
    | 'egressDefaultOff'
    | 'endpointOrigin'
    | 'endpointPath'
    | 'maxBytes'
    | 'operationName'
    | 'pinId'
    | 'recordedAt'
    | 'releaseId'
    | 'service'
    | 'status'
    | 'upstreamSha256';

  export interface Links {
    readonly staticRelease: $SingleLinkAccessor<MapsStaticReleaseArtifact>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArtifactSha256'
     */
    readonly artifactSha256: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Capability'
     */
    readonly capability: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Cid'
     */
    readonly cid: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConsentMode'
     */
    readonly consentMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressDefaultOff'
     */
    readonly egressDefaultOff: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EndpointOrigin'
     */
    readonly endpointOrigin: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EndpointPath'
     */
    readonly endpointPath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaxBytes'
     */
    readonly maxBytes: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationName'
     */
    readonly operationName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PinId'
     */
    readonly pinId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RecordedAt'
     */
    readonly recordedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReleaseId'
     */
    readonly releaseId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Service'
     */
    readonly service: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpstreamSha256'
     */
    readonly upstreamSha256: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MapsDataSourcePin, MapsDataSourcePin.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MapsDataSourcePin.Props = keyof MapsDataSourcePin.Props,
  > = $Osdk.Instance<MapsDataSourcePin, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MapsDataSourcePin.Props = keyof MapsDataSourcePin.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MapsDataSourcePin extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MapsDataSourcePin';
  primaryKeyApiName: 'pinId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MapsDataSourcePin.ObjectSet;
    props: MapsDataSourcePin.Props;
    linksType: MapsDataSourcePin.Links;
    strictProps: MapsDataSourcePin.StrictProps;
    requiredProps: 'pinId';
    apiName: 'MapsDataSourcePin';
    description: undefined;
    displayName: 'Maps Data Source Pin';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      staticRelease: $ObjectMetadata.Link<MapsStaticReleaseArtifact, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'pinId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArtifactSha256'
       */
      artifactSha256: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Capability'
       */
      capability: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Cid'
       */
      cid: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsentMode'
       */
      consentMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressDefaultOff'
       */
      egressDefaultOff: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EndpointOrigin'
       */
      endpointOrigin: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EndpointPath'
       */
      endpointPath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaxBytes'
       */
      maxBytes: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationName'
       */
      operationName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PinId'
       */
      pinId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecordedAt'
       */
      recordedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReleaseId'
       */
      releaseId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Service'
       */
      service: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpstreamSha256'
       */
      upstreamSha256: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MapsDataSourcePin';
    status: 'ACTIVE';
    titleProperty: 'operationName';
    type: 'object';
    visibility: undefined;
  };
}

export const MapsDataSourcePin = {
  type: 'object',
  apiName: 'MapsDataSourcePin',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'pinId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MapsDataSourcePin',
  },
} satisfies MapsDataSourcePin & { internalDoNotUseMetadata: { rid: string } } as MapsDataSourcePin;
