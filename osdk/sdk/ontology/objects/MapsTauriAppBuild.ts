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

export namespace MapsTauriAppBuild {
  export type PropertyKeys =
    | 'androidMinSdk'
    | 'artifactId'
    | 'buildId'
    | 'buildVersion'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'datasetId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'iconSetComplete'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'rustToolchainVersion'
    | 'targetPlatform'
    | 'tauriVersion'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly basemapArtifacts: $SingleLinkAccessor<MapsBasemapArtifact>;
    readonly datasets: $SingleLinkAccessor<MapsPlaceDataset>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AndroidMinSdk'
     */
    readonly androidMinSdk: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly artifactId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BuildId'
     */
    readonly buildId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'BuildVersion'
     */
    readonly buildVersion: $PropType['string'] | undefined;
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
     *   display name: 'DatasetId'
     */
    readonly datasetId: $PropType['string'] | undefined;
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
     *   display name: 'IconSetComplete'
     */
    readonly iconSetComplete: $PropType['boolean'] | undefined;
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
     *   display name: 'RustToolchainVersion'
     */
    readonly rustToolchainVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetPlatform'
     */
    readonly targetPlatform: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TauriVersion'
     */
    readonly tauriVersion: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MapsTauriAppBuild, MapsTauriAppBuild.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MapsTauriAppBuild.Props = keyof MapsTauriAppBuild.Props,
  > = $Osdk.Instance<MapsTauriAppBuild, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MapsTauriAppBuild.Props = keyof MapsTauriAppBuild.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MapsTauriAppBuild extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MapsTauriAppBuild';
  primaryKeyApiName: 'buildId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MapsTauriAppBuild.ObjectSet;
    props: MapsTauriAppBuild.Props;
    linksType: MapsTauriAppBuild.Links;
    strictProps: MapsTauriAppBuild.StrictProps;
    requiredProps: 'buildId';
    apiName: 'MapsTauriAppBuild';
    description: 'A build record for the Tauri v3 desktop and mobile application, tracking platform targets, icon generation, and Rust/Tauri configuration.';
    displayName: 'Maps Tauri App Build';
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
      datasets: $ObjectMetadata.Link<MapsPlaceDataset, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'buildId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AndroidMinSdk'
       */
      androidMinSdk: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      artifactId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BuildId'
       */
      buildId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BuildVersion'
       */
      buildVersion: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'DatasetId'
       */
      datasetId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IconSetComplete'
       */
      iconSetComplete: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'RustToolchainVersion'
       */
      rustToolchainVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetPlatform'
       */
      targetPlatform: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TauriVersion'
       */
      tauriVersion: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.MapsTauriAppBuild';
    status: 'ACTIVE';
    titleProperty: 'buildId';
    type: 'object';
    visibility: undefined;
  };
}

export const MapsTauriAppBuild = {
  type: 'object',
  apiName: 'MapsTauriAppBuild',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'buildId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MapsTauriAppBuild',
  },
} satisfies MapsTauriAppBuild & { internalDoNotUseMetadata: { rid: string } } as MapsTauriAppBuild;
