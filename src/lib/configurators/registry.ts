import type { ConfiguratorDefinition, ConfiguratorId } from './types';

/**
 * V18 configurator registry — alle drie de configurators zijn geïntegreerd
 * vanuit de V17-bronrepositories (Zie configurators.manifest.json voor SHA's).
 */
export const configurators: Record<ConfiguratorId, ConfiguratorDefinition> = {
  dak: {
    id: 'dak',
    label: 'Dak & Dakkapel',
    productRoute: 'dakkapel-plaatsen',
    repo: 'https://github.com/webdash-agency/v17-dakconfigurator',
    branch: 'main',
    commitSha: '7799f97a4cebb26e3b8ee06ce799b6069e5b2df2',
    assetDir: '/configurator/dak',
    storageKey: 'v18_cfg_dak',
  },
  kozijn: {
    id: 'kozijn',
    label: 'Kozijnen & Porchuis-en-pui',
    productRoute: 'kozijnen-vervangen',
    repo: 'https://github.com/webdash-agency/v17-kozijnconfigurator',
    branch: 'main',
    commitSha: 'dbb5f8fdd4593f747fb3585350a2a39dcfbc6c37',
    assetDir: '/configurator/kozijn',
    storageKey: 'v18_cfg_kozijn',
  },
  elektra: {
    id: 'elektra',
    label: 'Elektra & Laadpaal',
    productRoute: 'laadpaal-installeren',
    repo: 'https://github.com/webdash-agency/v17-elektraconfigurator',
    branch: 'main',
    commitSha: 'e12ff05ff74340758b8f37cc4392b40a41f39ad0',
    assetDir: '/configurator/elektra',
    storageKey: 'v18_cfg_elektra',
  },
};

export const configuratorList = Object.values(configurators);

export function getConfigurator(id: ConfiguratorId): ConfiguratorDefinition {
  return configurators[id];
}
