import type { config } from '../config';
import { NetworkService } from '../services/network-service';

type AppConfig = typeof config;

export class NetworkController {
  constructor(
    private readonly appConfig: AppConfig,
    private readonly networkService: NetworkService
  ) {}

  show() {
    const urls = this.networkService.getLanUrls(this.appConfig.port);

    return {
      localUrl: `http://localhost:${this.appConfig.port}`,
      lanUrl: this.networkService.pickPrimaryLanUrl(urls),
      lanUrls: urls,
      senderEnabled: this.appConfig.senderEnabled
    };
  }
}
