import { ClientNotExistError } from '@cosmos-kit/core';

import { SpiderVault } from './types';

function readProvider(): SpiderVault | undefined {
  if (typeof window === 'undefined') {
    return undefined;
  }

  const candidate = window.spiderVault ?? window.luxa;
  if (
    candidate &&
    (candidate.isSpiderVault || candidate.isLuxa || candidate.__SPIDER_ACTIVE__)
  ) {
    return candidate;
  }

  return undefined;
}

export const getSpiderVaultFromExtension = async (): Promise<
  SpiderVault | undefined
> => {
  if (typeof window === 'undefined') {
    return undefined;
  }

  const existing = readProvider();
  if (existing) {
    return existing;
  }

  return new Promise((resolve, reject) => {
    let settled = false;

    const finish = (provider?: SpiderVault) => {
      if (settled) return;
      settled = true;
      window.removeEventListener('spider#initialized', onInitialized);
      window.removeEventListener('luxa#initialized', onInitialized);
      document.removeEventListener('readystatechange', onReadyStateChange);
      if (provider) {
        resolve(provider);
      } else {
        reject(ClientNotExistError);
      }
    };

    const onInitialized = () => {
      const provider = readProvider();
      if (provider) {
        finish(provider);
      }
    };

    const onReadyStateChange = () => {
      if (document.readyState === 'complete') {
        finish(readProvider());
      }
    };

    if (document.readyState === 'complete') {
      finish(readProvider());
      return;
    }

    window.addEventListener('spider#initialized', onInitialized);
    window.addEventListener('luxa#initialized', onInitialized);
    document.addEventListener('readystatechange', onReadyStateChange);
  });
};
