import {
  spiderVaultExtensionInfo,
  SpiderVaultExtensionWallet,
} from './extension';

const spiderVaultExtension = new SpiderVaultExtensionWallet(
  spiderVaultExtensionInfo
);

export const wallets = [spiderVaultExtension];
