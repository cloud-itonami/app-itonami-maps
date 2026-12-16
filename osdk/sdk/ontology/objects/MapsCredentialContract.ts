import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MapsBulkIngestDumper } from './MapsBulkIngestDumper.js';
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

export namespace MapsCredentialContract {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'contractId'
    | 'createdAt'
    | 'credentialSource'
    | 'dumperId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'keychainProhibited'
    | 'namespace'
    | 'ontologyVerificationState'
    | 'redactionEnforced'
    | 'repositoryAnchorId'
    | 'requiredKeys'
    | 'secretName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly dumpers: $SingleLinkAccessor<MapsBulkIngestDumper>;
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
     *   display name: 'ContractId'
     */
    readonly contractId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CredentialSource'
     */
    readonly credentialSource: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DumperId'
     */
    readonly dumperId: $PropType['string'] | undefined;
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
     *   display name: 'KeychainProhibited'
     */
    readonly keychainProhibited: $PropType['boolean'] | undefined;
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
     *   display name: 'RedactionEnforced'
     */
    readonly redactionEnforced: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiredKeys'
     */
    readonly requiredKeys: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SecretName'
     */
    readonly secretName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MapsCredentialContract, MapsCredentialContract.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MapsCredentialContract.Props = keyof MapsCredentialContract.Props,
  > = $Osdk.Instance<MapsCredentialContract, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MapsCredentialContract.Props = keyof MapsCredentialContract.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MapsCredentialContract extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MapsCredentialContract';
  primaryKeyApiName: 'contractId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MapsCredentialContract.ObjectSet;
    props: MapsCredentialContract.Props;
    linksType: MapsCredentialContract.Links;
    strictProps: MapsCredentialContract.StrictProps;
    requiredProps: 'contractId';
    apiName: 'MapsCredentialContract';
    description: 'A governed contract defining which secrets a subsystem may consume, enforcing redaction and prohibiting keychain storage.';
    displayName: 'Maps Credential Contract';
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
      dumpers: $ObjectMetadata.Link<MapsBulkIngestDumper, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'contractId';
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
       *   display name: 'ContractId'
       */
      contractId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CredentialSource'
       */
      credentialSource: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DumperId'
       */
      dumperId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'KeychainProhibited'
       */
      keychainProhibited: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'RedactionEnforced'
       */
      redactionEnforced: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiredKeys'
       */
      requiredKeys: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SecretName'
       */
      secretName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.MapsCredentialContract';
    status: 'ACTIVE';
    titleProperty: 'contractId';
    type: 'object';
    visibility: undefined;
  };
}

export const MapsCredentialContract = {
  type: 'object',
  apiName: 'MapsCredentialContract',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'contractId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MapsCredentialContract',
  },
} satisfies MapsCredentialContract & { internalDoNotUseMetadata: { rid: string } } as MapsCredentialContract;
