import { AriaMobileInfo } from '../src/wallet-connect/registry';

const wcUri = 'wc:abcd@2?relay-protocol=irn&symKey=fixture%25value';
const walletConnect = AriaMobileInfo.walletconnect!;

describe('Aria Mobile WalletConnect links', () => {
  it('passes the URI to the iOS app as an encoded query parameter', () => {
    const url = new URL(walletConnect.formatNativeUrl!('ariawallet://', wcUri, 'ios', AriaMobileInfo.name));
    expect(url.protocol).toBe('ariawallet:');
    expect(url.hostname).toBe('wc');
    expect(url.searchParams.get('uri')).toBe(wcUri);
  });

  it('targets the installed Android app both with and without a pairing URI', () => {
    const native = walletConnect.mobile!.native as { android: string };
    const url = new URL(walletConnect.formatNativeUrl!(native.android, wcUri, 'android', AriaMobileInfo.name));
    const intent = '#Intent;package=org.orchestralabs.ariawallet;scheme=ariawallet;end;';
    expect(url.protocol).toBe('intent:');
    expect(url.hostname).toBe('wc');
    expect(url.searchParams.get('uri')).toBe(wcUri);
    expect(url.hash).toBe(intent);
    expect(native.android).toBe(`intent://wc${intent}`);
  });
});
