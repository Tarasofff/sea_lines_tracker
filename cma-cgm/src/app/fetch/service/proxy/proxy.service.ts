import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Proxy } from 'src/database/entities';
import { Repository } from 'typeorm';
import { FetchService } from '../fetch/fetch.service';
import { ConfigService } from '@nestjs/config';
import { AppConfig, ProxyAuth } from 'src/libs/types';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';
import helpers from 'src/core/helpers';
import appConfig from 'src/config/app/app.config';

@Injectable()
export class ProxyService {
  private synchronizerUrl: string;

  constructor(
    @InjectRepository(Proxy) private readonly proxyRepository: Repository<Proxy>,
    private readonly fetchService: FetchService,
    private readonly configService: ConfigService<AppConfig>,
    private readonly loggerService: ConsoleLoggerService,
  ) {
    this.synchronizerUrl = this.configService.get('synchronizerUrl');
  }

  async setInactive(id: number) {
    return this.proxyRepository.save({ id, isActive: false });
  }

  private async requestProxy(): Promise<ProxyAuth> {
    for (;;) {
      try {
        return appConfig().proxy; // temp
        // return this.fetchService.fetch<ProxyAuth>(this.synchronizerUrl, { method: 'GET' });
      } catch (error) {
        this.loggerService.error(error, null, 'Request proxy from master service error');
      }

      await helpers.sleep(60000);
    }
  }

  async getProxy() {
    const activeProxy = await this.proxyRepository.findOne({ where: { isActive: true }, order: { id: 'ASC' } });
    if (activeProxy) return activeProxy;
    const requestProxy = await this.requestProxy();
    const proxy = await this.proxyRepository.findOne({
      where: { host: requestProxy.host, port: requestProxy.port },
    });

    let proxyInstance: Proxy;

    if (proxy) {
      proxyInstance = await this.proxyRepository.create({ id: proxy.id, ...requestProxy, isActive: true });
    } else {
      proxyInstance = await this.proxyRepository.create(requestProxy);
    }

    await this.proxyRepository.save(proxyInstance);

    return this.getProxy();
  }
}
