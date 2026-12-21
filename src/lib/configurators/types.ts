export type ConfiguratorId = 'dak' | 'kozijn' | 'elektra';

export interface ConfiguratorDefinition {
  id: ConfiguratorId;
  label: string;
  /** Slug of the dienst page this configurator pre-fills in full mode */
  productRoute: string;
  /** Repo + SHA pin, mirrored in configurators.manifest.json */
  repo: string;
  branch: string;
  commitSha: string;
  assetDir: string;
  /** LocalStorage key prefix for offline queue / demo state */
  storageKey: string;
}
