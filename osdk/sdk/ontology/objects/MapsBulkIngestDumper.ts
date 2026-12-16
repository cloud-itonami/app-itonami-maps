import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MapsCredentialContract } from './MapsCredentialContract.js';
import type { RepositoryAnchor } from './RepositoryAnchor.js';
import type { SekaiShushuDomain } from './SekaiShushuDomain.js';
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
    | 'canonicalTargetId'
    | 'createdAt'
    | 'deploymentName'
    | 'dumperId'
    | 'dumperName'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'imageRef'
    | 'manifestPath'
    | 'namespace'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'serviceFqdn'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly canonicalDomain: $SingleLinkAccessor<SekaiShushuDomain>;
    readonly credentialContracts: MapsCredentialContract.ObjectSet;
    readonly repositoryAnchor: $SingleLinkAccessor<RepositoryAnchor>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeploymentName'
     */
    readonly deploymentName: $PropType['string'] | undefined;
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
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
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
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ServiceFqdn'
     */
    readonly serviceFqdn: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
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
    description: 'A Python-based dumper/consumer pipeline that extracts spatial data from upstream sources and feeds it into the Itonami Maps tile-server subsystem.';
    displayName: 'Maps Bulk-Ingest Dumper';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      canonicalDomain: $ObjectMetadata.Link<SekaiShushuDomain, false>;
      credentialContracts: $ObjectMetadata.Link<MapsCredentialContract, true>;
      repositoryAnchor: $ObjectMetadata.Link<RepositoryAnchor, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'dumperId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeploymentName'
       */
      deploymentName: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ServiceFqdn'
       */
      serviceFqdn: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MapsBulkIngestDumper';
    status: 'ACTIVE';
    titleProperty: 'dumperId';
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
