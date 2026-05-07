import { networkInterfaces } from 'node:os';

export class NetworkService {
  getLanUrls(port: number) {
    return Object.values(networkInterfaces())
      .flatMap((interfaces) => interfaces ?? [])
      .filter((networkInterface) => {
        return networkInterface.family === 'IPv4' && !networkInterface.internal;
      })
      .map((networkInterface) => `http://${networkInterface.address}:${port}`);
  }

  pickPrimaryLanUrl(urls: string[]) {
    return urls.find((url) => url.startsWith('http://192.168.')) ?? urls[0] ?? null;
  }
}
