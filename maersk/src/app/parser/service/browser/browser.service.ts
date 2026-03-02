import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { BrowserContext, GoToOptions, Page, executablePath } from 'puppeteer';
import puppeteer from 'puppeteer-extra';
import stealthPlugin from 'puppeteer-extra-plugin-stealth';
import { Api, AppConfig, ParserOptions } from 'src/libs/types';
import { ProxyService } from '../proxy/proxy.service';
import helpers from 'src/core/helpers';

@Injectable()
export class BrowserService {
  private options: ParserOptions;
  private url: string;

  constructor(
    private readonly configService: ConfigService<AppConfig>,
    private readonly proxyService: ProxyService,
  ) {
    this.options = this.configService.get<ParserOptions>('parserOptions');
    this.url = this.configService.get<Api>('api').url;
  }

  async getBrowser() {
    const { host, port } = await this.proxyService.getProxy();

    const proxy = `--proxy-server=${host}:${port}`;

    const options = {
      headless: this.options.headless,
      args: [...this.options.config.browser.args, proxy],
      devtools: this.options.devtools,
      executablePath: executablePath(),
    };

    puppeteer.use(stealthPlugin());

    return puppeteer.launch(options);
  }

  async openPage(browser: BrowserContext): Promise<Page> {
    const options = { waitUntil: 'networkidle2', timeout: 60000 } as GoToOptions;
    const { login, password } = await this.proxyService.getProxy();

    let isOpen = false;
    let tryCount = 3;

    const page = await browser.newPage();
    await page.authenticate({ username: login, password: password });

    while (tryCount) {
      tryCount--;
      isOpen = await page
        .goto(this.url, options)
        .then(() => true)
        .catch(() => false);
      if (isOpen) break;

      await helpers.delay(10000);
    }
    if (!isOpen) {
      throw new Error(`The page: ${this.url} does not open`);
    }

    return page;
  }
}
