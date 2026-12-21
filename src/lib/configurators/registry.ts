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
    repo: 'https://github.com/mrevergreen95/v17-dakconfigurator',
    branch: 'main',
    commitSha: '3f82caace1a08dffc4ae89992b75650bfe1baace',
    assetDir: '/configurator/dak',
    storageKey: 'v18_cfg_dak',
  },
  kozijn: {
    id: 'kozijn',
    label: 'Kozijnen & Porchuis-en-pui',
    productRoute: 'kozijnen-vervangen',
    repo: 'https://github.com/mrevergreen95/kozijnconfigurator',
    branch: 'main',
    commitSha: '7574dafd618e678026d05154a71f1622e823b5c7',
    assetDir: '/configurator/kozijn',
    storageKey: 'v18_cfg_kozijn',
  },
  elektra: {
    id: 'elektra',
    label: 'Elektra & Laadpaal',
    productRoute: 'laadpaal-installeren',
    repo: 'https://github.com/mrevergreen95/elektraconfigurator',
    branch: 'main',
    commitSha: '4310c1a024736f1c4c362fe312ef645f0fce4956',
    assetDir: '/configurator/elektra',
    storageKey: 'v18_cfg_elektra',
  },
};

export const configuratorList = Object.values(configurators);

export function getConfigurator(id: ConfiguratorId): ConfiguratorDefinition {
  return configurators[id];
}
