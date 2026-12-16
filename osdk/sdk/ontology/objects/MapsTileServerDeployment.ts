import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MapsPlaceDataset } from './MapsPlaceDataset.js';
import type { MapsBasemapArtifact } from './MapsBasemapArtifact.js';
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

export namespace MapsTileServerDeployment {
  export type PropertyKeys =
    | 'artifactId'
    | 'cacheTtlSeconds'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'deploymentId'
    | 'egressPermitted'
    | 'executionMode'
    | 'fqdn'
    | 'governanceStatus'
    | 'kotobaIngressPending'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'runtimeTarget'
    | 'tileFormat'
    | 'updatedAt'
    | 'validationDigest'
    | 'workerName';

  export interface Links {
    readonly basemapArtifacts: $SingleLinkAccessor<MapsBasemapArtifact>;
    readonly servedDatasets: MapsPlaceDataset.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly artifactId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CacheTtlSeconds'
     */
    readonly cacheTtlSeconds: $PropType['integer'] | undefined;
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
     *   display name: 'DeploymentId'
     */
    readonly deploymentId: $PropType['string'];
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
     *   display name: 'Fqdn'
     */
    readonly fqdn: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'KotobaIngressPending'
     */
    readonly kotobaIngressPending: $PropType['boolean'] | undefined;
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
     *   display name: 'RuntimeTarget'
     */
    readonly runtimeTarget: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TileFormat'
     */
    readonly tileFormat: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'WorkerName'
     */
    readonly workerName: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MapsTileServerDeployment, MapsTileServerDeployment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MapsTileServerDeployment.Props = keyof MapsTileServerDeployment.Props,
  > = $Osdk.Instance<MapsTileServerDeployment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MapsTileServerDeployment.Props = keyof MapsTileServerDeployment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MapsTileServerDeployment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MapsTileServerDeployment';
  primaryKeyApiName: 'deploymentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MapsTileServerDeployment.ObjectSet;
    props: MapsTileServerDeployment.Props;
    linksType: MapsTileServerDeployment.Links;
    strictProps: MapsTileServerDeployment.StrictProps;
    requiredProps: 'deploymentId';
    apiName: 'MapsTileServerDeployment';
    description: 'A Cloudflare Worker deployment serving map tiles from the maps-tile-server subsystem, migrated to ClojureScript per ADR-2606290000.';
    displayName: 'Maps Tile Server Deployment';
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
      basemapArtifacts: $ObjectMetadata.Link<MapsBasemapArtifact, false>;
      servedDatasets: $ObjectMetadata.Link<MapsPlaceDataset, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'deploymentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      artifactId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CacheTtlSeconds'
       */
      cacheTtlSeconds: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'DeploymentId'
       */
      deploymentId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'Fqdn'
       */
      fqdn: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'KotobaIngressPending'
       */
      kotobaIngressPending: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'RuntimeTarget'
       */
      runtimeTarget: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TileFormat'
       */
      tileFormat: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'WorkerName'
       */
      workerName: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MapsTileServerDeployment';
    status: 'ACTIVE';
    titleProperty: 'deploymentId';
    type: 'object';
    visibility: undefined;
  };
}

export const MapsTileServerDeployment = {
  type: 'object',
  apiName: 'MapsTileServerDeployment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'deploymentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MapsTileServerDeployment',
  },
} satisfies MapsTileServerDeployment & { internalDoNotUseMetadata: { rid: string } } as MapsTileServerDeployment;
