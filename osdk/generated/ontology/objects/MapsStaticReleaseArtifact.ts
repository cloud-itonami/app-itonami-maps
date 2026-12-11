import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MapsDataSourcePin } from './MapsDataSourcePin.js';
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

export namespace MapsStaticReleaseArtifact {
  export type PropertyKeys =
    | 'appId'
    | 'credentialSource'
    | 'cspDerived'
    | 'dryRunVerified'
    | 'egressDefaultOff'
    | 'executionMode'
    | 'pinnedFileCount'
    | 'releaseId'
    | 'releaseManifestSha256'
    | 'runtimePinSha256'
    | 'status'
    | 'tauriVersion'
    | 'validationDigest'
    | 'verifiedAt'
    | 'version';

  export interface Links {
    readonly dataSourcePins: MapsDataSourcePin.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AppId'
     */
    readonly appId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CredentialSource'
     */
    readonly credentialSource: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CspDerived'
     */
    readonly cspDerived: $PropType['string'] | undefined;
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
     *   display name: 'PinnedFileCount'
     */
    readonly pinnedFileCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReleaseId'
     */
    readonly releaseId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ReleaseManifestSha256'
     */
    readonly releaseManifestSha256: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RuntimePinSha256'
     */
    readonly runtimePinSha256: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TauriVersion'
     */
    readonly tauriVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VerifiedAt'
     */
    readonly verifiedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Version'
     */
    readonly version: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MapsStaticReleaseArtifact, MapsStaticReleaseArtifact.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MapsStaticReleaseArtifact.Props = keyof MapsStaticReleaseArtifact.Props,
  > = $Osdk.Instance<MapsStaticReleaseArtifact, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MapsStaticReleaseArtifact.Props = keyof MapsStaticReleaseArtifact.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MapsStaticReleaseArtifact extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MapsStaticReleaseArtifact';
  primaryKeyApiName: 'releaseId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MapsStaticReleaseArtifact.ObjectSet;
    props: MapsStaticReleaseArtifact.Props;
    linksType: MapsStaticReleaseArtifact.Links;
    strictProps: MapsStaticReleaseArtifact.StrictProps;
    requiredProps: 'releaseId';
    apiName: 'MapsStaticReleaseArtifact';
    description: undefined;
    displayName: 'Maps Static Release Artifact';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      dataSourcePins: $ObjectMetadata.Link<MapsDataSourcePin, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'releaseId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AppId'
       */
      appId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CredentialSource'
       */
      credentialSource: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CspDerived'
       */
      cspDerived: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'PinnedFileCount'
       */
      pinnedFileCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReleaseId'
       */
      releaseId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReleaseManifestSha256'
       */
      releaseManifestSha256: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RuntimePinSha256'
       */
      runtimePinSha256: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TauriVersion'
       */
      tauriVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerifiedAt'
       */
      verifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Version'
       */
      version: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MapsStaticReleaseArtifact';
    status: 'ACTIVE';
    titleProperty: 'appId';
    type: 'object';
    visibility: undefined;
  };
}

export const MapsStaticReleaseArtifact = {
  type: 'object',
  apiName: 'MapsStaticReleaseArtifact',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'releaseId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MapsStaticReleaseArtifact',
  },
} satisfies MapsStaticReleaseArtifact & { internalDoNotUseMetadata: { rid: string } } as MapsStaticReleaseArtifact;
