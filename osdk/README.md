<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-maps — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-maps-v1`
- **Display Name**: Itonami Maps Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiMapsOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiMapsOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 16 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `MapsBulkIngestDumper` (PK: `dumperId`) — A Python-based dumper/consumer pipeline that extracts spatial data from upstream sources and feeds it into the Itonami Maps tile-server subsystem.
- `MapsCredentialContract` (PK: `contractId`) — A governed contract defining which secrets a subsystem may consume, enforcing redaction and prohibiting keychain storage.
- `MapsTileServerDeployment` (PK: `deploymentId`) — A Cloudflare Worker deployment serving map tiles from the maps-tile-server subsystem, migrated to ClojureScript per ADR-2606290000.
- `MapsPlaceDataset` (PK: `datasetId`) — A geographic place dataset used by the Itonami Maps application, such as places-50m.json or world-110m.json, with digest pinning for offline integrity.
- `MapsBasemapArtifact` (PK: `artifactId`) — A prepared basemap artifact produced by the prepare-basemap.mts build script, used as the background layer in the Tauri maps application.
- `MapsTauriAppBuild` (PK: `buildId`) — A build record for the Tauri v3 desktop and mobile application, tracking platform targets, icon generation, and Rust/Tauri configuration.
