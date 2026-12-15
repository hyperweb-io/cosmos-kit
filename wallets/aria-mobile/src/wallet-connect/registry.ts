import { OS, Wallet } from '@cosmos-kit/core';

import { ICON } from '../constant';

const ANDROID_INTENT_SUFFIX = '#Intent;package=org.orchestralabs.ariawallet;scheme=ariawallet;end;';

export const AriaMobileInfo: Wallet = {
  name: 'aria-cosmos-mobile',
  prettyName: 'Aria Mobile',
  logo: ICON,
  mode: 'wallet-connect',
  mobileDisabled: () => false,
  rejectMessage: {
    source: 'Request rejected',
  },
  walletconnect: {
    name: 'Aria',
    projectId: '70ba37949838afd24f17421f5b6bcfd0',
    encoding: 'base64',
    // Custom Aria-specific WalletConnect methods for extended functionality
    requiredNamespaces: {
      methods: [
        // Core extended methods
        'aria_signArbitrary',
        'aria_sendTx',
        'aria_verifyArbitrary',
        // Power features
        'aria_getKeysSettled',
        'aria_getChainInfosWithoutEndpoints',
        // EVM support
        'aria_signEthereum',
        // Advanced signing
        'aria_signDirectAux',
        'aria_experimentalSignEIP712CosmosTx_v0',
      ],
      events: ['aria_keystorechange', 'aria_accountsChanged'],
    },
    mobile: {
      native: {
        ios: 'ariawallet://',
        android: `intent://wc${ANDROID_INTENT_SUFFIX}`,
      },
    },
    formatNativeUrl: (_appUrl: string, wcUri: string, os: OS | undefined): string => {
      const pairingTarget = `wc?uri=${encodeURIComponent(wcUri)}`;
      if (os === 'android') {
        return `intent://${pairingTarget}${ANDROID_INTENT_SUFFIX}`;
      }
      return `ariawallet://${pairingTarget}`;
    },
  },
};
