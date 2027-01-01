import {
  AminoSignResponse,
  OfflineAminoSigner,
  StdSignature,
  StdSignDoc,
} from '@cosmjs/amino';
import {
  Algo,
  DirectSignResponse,
  OfflineDirectSigner,
  OfflineSigner,
} from '@cosmjs/proto-signing';
import {
  ChainRecord,
  DirectSignDoc,
  SignOptions,
  SignType,
  WalletAccount,
  WalletClient,
} from '@cosmos-kit/core';

import { SpiderVault } from './types';

export class SpiderVaultClient implements WalletClient {
  readonly client: SpiderVault;

  private _defaultSignOptions: SignOptions = {
    preferNoSetFee: false,
    preferNoSetMemo: false,
    disableBalanceCheck: false,
  };

  get defaultSignOptions() {
    return this._defaultSignOptions;
  }

  setDefaultSignOptions(options: SignOptions) {
    this._defaultSignOptions = options;
  }

  constructor(client: SpiderVault) {
    this.client = client;
  }

  async enable(chainIds: string | string[]) {
    await this.client.enable(chainIds);
  }

  async disable(chainIds?: string | string[]) {
    if (this.client.disable) {
      await this.client.disable(chainIds);
    }
  }

  async disconnect() {
    if (this.client.disable) {
      await this.client.disable();
    }
  }

  async addChain(_chainInfo: ChainRecord) {
    if (this.client.experimentalSuggestChain) {
      await this.client.experimentalSuggestChain(_chainInfo);
    }
  }

  on(type: string, listener: EventListenerOrEventListenerObject): void {
    if (this.client.on) {
      this.client.on(type, listener);
    }
  }

  off(type: string, listener: EventListenerOrEventListenerObject): void {
    if (this.client.off) {
      this.client.off(type, listener);
    }
  }

  async getSimpleAccount(chainId: string) {
    const { address, username } = await this.getAccount(chainId);
    return {
      namespace: 'cosmos',
      chainId,
      address,
      username,
    };
  }

  async getAccount(chainId: string): Promise<WalletAccount> {
    const key = await this.client.getKey(chainId);
    if (!key) {
      throw new Error('No key returned from Spider Vault');
    }
    return {
      username: key.name,
      address: key.bech32Address,
      algo: key.algo as Algo,
      pubkey: key.pubKey,
      isNanoLedger: key.isNanoLedger,
    };
  }

  getOfflineSigner(
    chainId: string,
    preferredSignType?: SignType
  ): OfflineSigner {
    switch (preferredSignType) {
      case 'direct':
        return this.getOfflineSignerDirect(chainId);
      case 'amino':
      default:
        return this.getOfflineSignerAmino(chainId);
    }
  }

  getOfflineSignerAmino(chainId: string): OfflineAminoSigner {
    return this.client.getOfflineSignerOnlyAmino(chainId);
  }

  getOfflineSignerDirect(chainId: string): OfflineDirectSigner {
    return this.client.getOfflineSigner(chainId);
  }

  async signAmino(
    chainId: string,
    signer: string,
    signDoc: StdSignDoc,
    signOptions?: SignOptions
  ): Promise<AminoSignResponse> {
    return this.client.signAmino(
      chainId,
      signer,
      signDoc,
      signOptions || this.defaultSignOptions
    );
  }

  async signDirect(
    chainId: string,
    signer: string,
    signDoc: DirectSignDoc,
    signOptions?: SignOptions
  ): Promise<DirectSignResponse> {
    return this.client.signDirect(
      chainId,
      signer,
      signDoc,
      signOptions || this.defaultSignOptions
    );
  }

  async signArbitrary(
    chainId: string,
    signer: string,
    data: string | Uint8Array
  ): Promise<StdSignature> {
    return this.client.signArbitrary(chainId, signer, data);
  }
}
