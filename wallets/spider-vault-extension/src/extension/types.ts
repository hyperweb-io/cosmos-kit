import {
  AminoSignResponse,
  OfflineAminoSigner,
  StdSignature,
  StdSignDoc,
} from '@cosmjs/amino';
import { DirectSignResponse, OfflineDirectSigner } from '@cosmjs/proto-signing';
import { DirectSignDoc, SignOptions } from '@cosmos-kit/core';

export interface SpiderVaultKey {
  name: string;
  algo: string;
  pubKey: Uint8Array;
  address: Uint8Array;
  bech32Address: string;
  btcAddress?: string;
  evmAddress?: string;
  addressesByCoinType?: Record<string, string>;
  isNanoLedger: boolean;
  isKeystone?: boolean;
}

export interface SpiderVault {
  __SPIDER_ACTIVE__?: boolean;
  isLuxa?: boolean;
  isSpiderVault?: boolean;
  name?: string;
  version?: string;
  chainId?: string;
  mode?: string;
  defaultOptions?: {
    sign?: SignOptions;
  };

  connect(): Promise<unknown>;
  enable(chainIds?: string | string[]): Promise<unknown>;
  disable?(chainIds?: string | string[]): Promise<unknown>;
  experimentalSuggestChain?(chainInfo?: unknown): Promise<boolean>;

  getKey(chainId?: string): Promise<SpiderVaultKey | null>;
  getAccounts?(
    chainId?: string
  ): Promise<Array<{ address: string; algo: string; pubkey: Uint8Array }>>;

  getOfflineSigner(chainId?: string): OfflineDirectSigner & OfflineAminoSigner;
  getOfflineSignerOnlyAmino(chainId?: string): OfflineAminoSigner;
  getOfflineSignerAuto?(
    chainId?: string
  ): Promise<OfflineDirectSigner & OfflineAminoSigner>;

  signAmino(
    chainId: string,
    signer: string,
    signDoc: StdSignDoc,
    signOptions?: SignOptions
  ): Promise<AminoSignResponse>;
  signDirect(
    chainId: string,
    signer: string,
    signDoc: DirectSignDoc,
    signOptions?: SignOptions
  ): Promise<DirectSignResponse>;
  signArbitrary(
    chainId: string,
    signer: string,
    data: string | Uint8Array
  ): Promise<StdSignature>;

  on?(type: string, listener: EventListenerOrEventListenerObject): void;
  off?(type: string, listener: EventListenerOrEventListenerObject): void;
  removeListener?(
    type: string,
    listener: EventListenerOrEventListenerObject
  ): void;
}

declare global {
  interface Window {
    luxa?: SpiderVault;
    spiderVault?: SpiderVault;
  }
}
