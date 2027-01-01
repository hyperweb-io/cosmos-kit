import { MainWalletBase, Wallet } from '@cosmos-kit/core';

import { ChainSpiderVaultExtension } from './chain-wallet';
import { SpiderVaultClient } from './client';
import { getSpiderVaultFromExtension } from './utils';

export class SpiderVaultExtensionWallet extends MainWalletBase {
  constructor(walletInfo: Wallet) {
    super(walletInfo, ChainSpiderVaultExtension);
  }

  async initClient() {
    this.initingClient();
    try {
      const spiderVault = await getSpiderVaultFromExtension();
      this.initClientDone(
        spiderVault ? new SpiderVaultClient(spiderVault) : undefined
      );
    } catch (error) {
      this.initClientError(error as Error);
    }
  }
}
