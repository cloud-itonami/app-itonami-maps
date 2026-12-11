declare module "*/vendor/kotoba-client-runtime.js" {
  export interface ClientOperationEndpoint {
    origin: string;
    method: string;
    path: string;
  }
  export interface ClientArtifactDeclaration {
    revision: string;
    sha256: string;
    "max-bytes": number;
  }
  export interface ClientOperationDescriptor {
    capability: string;
    service: string;
    operation: string;
    consent: string;
    "data-categories": string[];
    endpoint: ClientOperationEndpoint;
    artifact: ClientArtifactDeclaration;
    "redirect-origins"?: string[];
  }
  export interface ClientRuntimeDescriptor {
    schema: string;
    target: string;
    profile: string;
    entry: string;
    "local-state": {
      adapter: string;
      schema: string;
      version: number;
    };
    workers: unknown[];
    operations: ClientOperationDescriptor[];
  }
  export interface ClientOperationBroker {
    invoke(
      selector: { capability: string; service: string; operation: string },
      request: { input: string },
    ): Promise<unknown>;
  }
  export function clientRuntimeProblems(
    runtime: ClientRuntimeDescriptor,
    requestedCapabilities?: string[],
    appOrigins?: string[] | string,
  ): string[];
  export function clientRuntimeConnectSrc(
    runtime: ClientRuntimeDescriptor,
    requestedCapabilities?: string[],
    additionalSources?: string[],
    appOrigins?: string[] | string,
  ): string;
  export function createClientConsentHost(options?: { document?: unknown }): unknown;
  export function createClientOperationBroker(options: {
    runtime: ClientRuntimeDescriptor;
    requestedCapabilities: string[];
    approvedOperations: ClientOperationDescriptor[];
    hostSupportedOperations: Array<[string, string, string]>;
    consentHost: unknown;
  }): ClientOperationBroker;
  export function verifyClientArtifact(
    bytes: Uint8Array,
    declaration: ClientArtifactDeclaration,
  ): Promise<{ verified: boolean; sha256: string }>;
}

declare module "*/src/geo.js" {
  export const BASEMAP_SCHEMA: string;
  export const MAX_LAT: number;
  export const MIN_ZOOM: number;
  export const MAX_ZOOM: number;
  export interface BasemapSource {
    name: string;
    license: string;
    repository: string;
    revision: string;
    path: string;
    sha256: string;
    mirror?: { sha256: string };
  }
  export interface CountryRecord {
    a3: string;
    a2?: string;
    en?: string;
    ja?: string;
    bbox: [number, number, number, number];
    rings: unknown[];
  }
  export interface CompactBasemap {
    schema: string;
    scale: number;
    source: BasemapSource;
    countries: CountryRecord[];
  }
  export interface MapView {
    x: number;
    y: number;
    z: number;
  }
  export function project(lon: number, lat: number): [number, number];
  export function unproject(x: number, y: number): [number, number];
  export function compactFromGeoJSON(
    geojson: unknown,
    options?: { scale?: number; source?: BasemapSource | null },
  ): CompactBasemap;
  export function basemapProblems(map: unknown): string[];
  export function countryContains(
    country: CountryRecord,
    lon: number,
    lat: number,
    scale: number,
  ): boolean;
  export function countryAt(map: CompactBasemap, lon: number, lat: number): CountryRecord | null;
  export function searchCountries(
    map: CompactBasemap,
    query: string,
    limit?: number,
  ): CountryRecord[];
  export function focusBBox(
    country: CountryRecord,
    scale: number,
  ): [number, number, number, number];
  export function clampView(view: MapView, height: number): MapView;
  export function fitView(
    bbox: [number, number, number, number],
    width: number,
    height: number,
    padding?: number,
  ): MapView;
  export function screenToWorld(
    view: MapView,
    width: number,
    height: number,
    sx: number,
    sy: number,
  ): [number, number];
  export function zoomAt(
    view: MapView,
    width: number,
    height: number,
    sx: number,
    sy: number,
    factor: number,
  ): MapView;
  export function panBy(view: MapView, height: number, dx: number, dy: number): MapView;
}

declare module "*/src/route.js" {
  export const GRAPH_SCHEMA: string;
  export const PLACES_SCHEMA: string;
  export const STITCH_METERS: number;
  export interface PlacesSource {
    name: string;
    license: string;
    repository: string;
    revision: string;
    path: string;
    sha256: string;
  }
  export interface PlaceRecord {
    name: string;
    ja?: string;
    country: string;
    lon: number;
    lat: number;
  }
  export interface CompactPlaces {
    schema: string;
    source: PlacesSource;
    places: PlaceRecord[];
  }
  export interface RoadGraph {
    schema: string;
    target: Int32Array;
    [key: string]: unknown;
  }
  export interface RouteStep {
    name: string;
    kind: string;
    meters: number;
  }
  export interface RouteResult {
    error?: string;
    meters: number;
    seconds: number;
    snapStart: number;
    snapEnd: number;
    steps: RouteStep[];
  }
  export function haversine(lon1: number, lat1: number, lon2: number, lat2: number): number;
  export function buildRoadGraph(
    geojson: unknown,
    options?: { source?: unknown },
  ): RoadGraph;
  export function graphProblems(g: unknown): string[];
  export function indexGraph(g: RoadGraph): RoadGraph;
  export function nearestNode(g: RoadGraph, lon: number, lat: number, maxMeters?: number): number;
  export function route(
    g: RoadGraph,
    start: [number, number],
    end: [number, number],
    options?: { avoidFerries?: boolean },
  ): RouteResult;
  export function compactPlaces(
    geojson: unknown,
    options?: { source?: PlacesSource | null },
  ): CompactPlaces;
  export function searchPlaces(
    list: CompactPlaces,
    query: string,
    limit?: number,
  ): PlaceRecord[];
}

declare module "*/dist/detail.js" {
  import type {
    ClientOperationDescriptor,
    ClientRuntimeDescriptor,
  } from "*/vendor/kotoba-client-runtime.js";
  import type { CompactBasemap } from "*/src/geo.js";
  export function detailOperation(descriptor: ClientRuntimeDescriptor): ClientOperationDescriptor;
  export function decodeDetail(
    bytes: Uint8Array,
    op: ClientOperationDescriptor,
  ): Promise<CompactBasemap>;
}

declare module "*/dist/roads.js" {
  import type {
    ClientOperationDescriptor,
    ClientRuntimeDescriptor,
  } from "*/vendor/kotoba-client-runtime.js";
  import type { RoadGraph } from "*/src/route.js";
  export function roadsOperation(descriptor: ClientRuntimeDescriptor): ClientOperationDescriptor;
  export function graphFromArtifact(
    artifact: { verified: boolean; sha256: string; blob: Blob },
    op: ClientOperationDescriptor,
  ): Promise<RoadGraph>;
}

declare module "*/dist/mirror.js" {
  export interface MirroredEntry {
    cid: string;
    upstream: string;
    upstreamSha256: string;
    upstreamBytes: number;
  }
  export const MIRRORED: Readonly<Record<string, MirroredEntry>>;
  export function upstreamFile(gzipBlob: Blob, operation: string): Promise<Uint8Array>;
}
