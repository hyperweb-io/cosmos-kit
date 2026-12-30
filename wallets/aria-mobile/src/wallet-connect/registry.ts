import { OS, Wallet } from '@cosmos-kit/core';

import { ICON } from '../constant';

const androidPackage = 'org.orchestralabs.ariawallet';
const playStore = `https://play.google.com/store/apps/details?id=${androidPackage}`;
const androidIntent = `#Intent;package=${androidPackage};scheme=ariawallet;S.browser_fallback_url=${encodeURIComponent(playStore)};end;`;

export const AriaMobileInfo: Wallet = {
  name: 'aria-cosmos-mobile',
  prettyName: 'Aria Mobile',
  logo: ICON,
  mode: 'wallet-connect',
  downloads: [{ device: 'mobile', os: 'android', link: playStore }],
  mobileDisabled: () => false,
  rejectMessage: {
    source: 'Request rejected',
  },
  walletconnect: {
    name: 'Aria',
    projectId: '70ba37949838afd24f17421f5b6bcfd0',
    encoding: 'base64',
    // WCClient already requests the Cosmos account, Amino and Direct methods.
    // Requiring extension-only methods here prevents Android from approving the session.
    mobile: {
      native: {
        ios: 'ariawallet://',
        android: `intent://wc${androidIntent}`,
      },
    },
    formatNativeUrl: (_appUrl: string, wcUri: string, os: OS | undefined): string => {
      const pairingTarget = `wc?uri=${encodeURIComponent(wcUri)}`;
      if (os === 'android') {
        return `intent://${pairingTarget}${androidIntent}`;
      }
      return `ariawallet://${pairingTarget}`;
    },
  },
};
