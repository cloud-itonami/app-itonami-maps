import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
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

export namespace MapsBulkIngestDumper {
  export type PropertyKeys =
    | 'credentialSource'
    | 'deploymentName'
    | 'dryRunVerified'
    | 'dumperId'
    | 'dumperName'
    | 'egressDefaultOff'
    | 'executionMode'
    | 'imageRef'
    | 'manifestPath'
    | 'namespace'
    | 'recordedAt'
    | 'serviceFqdn'
    | 'status'
    | 'validationDigest';

  export type Links = {};

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CredentialSource'
     */
    readonly credentialSource: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeploymentName'
     */
    readonly deploymentName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DryRunVerified'
     */
    readonly dryRunVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DumperId'
     */
    readonly dumperId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'DumperName'
     */
    readonly dumperName: $PropType['string'] | undefined;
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
     *   display name: 'ManifestPath'
     */
    readonly manifestPath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Namespace'
     */
    readonly namespace: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecordedAt'
     */
    readonly recordedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ServiceFqdn'
     */
    readonly serviceFqdn: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MapsBulkIngestDumper, MapsBulkIngestDumper.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MapsBulkIngestDumper.Props = keyof MapsBulkIngestDumper.Props,
  > = $Osdk.Instance<MapsBulkIngestDumper, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MapsBulkIngestDumper.Props = keyof MapsBulkIngestDumper.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MapsBulkIngestDumper extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MapsBulkIngestDumper';
  primaryKeyApiName: 'dumperId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MapsBulkIngestDumper.ObjectSet;
    props: MapsBulkIngestDumper.Props;
    linksType: MapsBulkIngestDumper.Links;
    strictProps: MapsBulkIngestDumper.StrictProps;
    requiredProps: 'dumperId';
    apiName: 'MapsBulkIngestDumper';
    description: undefined;
    displayName: 'Maps Bulk-Ingest Dumper';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {};
    pluralDisplayName: '';
    primaryKeyApiName: 'dumperId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CredentialSource'
       */
      credentialSource: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeploymentName'
       */
      deploymentName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DryRunVerified'
       */
      dryRunVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DumperId'
       */
      dumperId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DumperName'
       */
      dumperName: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ManifestPath'
       */
      manifestPath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Namespace'
       */
      namespace: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecordedAt'
       */
      recordedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ServiceFqdn'
       */
      serviceFqdn: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MapsBulkIngestDumper';
    status: 'ACTIVE';
    titleProperty: 'dumperName';
    type: 'object';
    visibility: undefined;
  };
}

export const MapsBulkIngestDumper = {
  type: 'object',
  apiName: 'MapsBulkIngestDumper',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'dumperId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MapsBulkIngestDumper',
  },
} satisfies MapsBulkIngestDumper & { internalDoNotUseMetadata: { rid: string } } as MapsBulkIngestDumper;
