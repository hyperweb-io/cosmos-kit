import { Wallet } from '@cosmos-kit/core';

import { ICON } from '../constant';

export const spiderVaultExtensionInfo: Wallet = {
  name: 'spider-vault-extension',
  prettyName: 'Spider Vault',
  logo: ICON,
  mode: 'extension',
  mobileDisabled: () =>
    typeof window === 'undefined' ||
    (!('spiderVault' in window) && !('luxa' in window)),
  rejectMessage: {
    source: 'Request rejected',
  },
  connectEventNamesOnWindow: ['luxa#accountsChanged', 'keplr_keystorechange'],
  downloads: [
    {
      device: 'desktop',
      browser: 'chrome',
      link: 'https://chromewebstore.google.com/detail/spider-vault/jfhaclclifggggclkpeakpgddohpdbmm',
    },
    {
      device: 'desktop',
      browser: 'firefox',
      link: 'https://addons.mozilla.org/firefox/addon/spider_vault/',
    },
    {
      device: 'mobile',
      os: 'android',
      link: 'https://luxaecosystem.xyz/download',
    },
    {
      link: 'https://luxaecosystem.xyz/vault',
    },
  ],
};
