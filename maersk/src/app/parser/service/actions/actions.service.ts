import { Injectable } from '@nestjs/common';
import { KeyInput, Page } from 'puppeteer';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';
import helpers from 'src/core/helpers';

@Injectable()
export class ActionsService {
  constructor(private readonly loggerService: ConsoleLoggerService) {}

  async click(page: Page, selector: string, clickCount = 1) {
    await this.waitSelector(page, selector);

    return page
      .click(selector, { clickCount })
      .then(() => true)
      .catch((err) => {
        return false;
      });
  }

  async input(page: Page, selector: string, text: string, delay = 100) {
    await this.waitSelector(page, selector);

    return await page
      .type(selector, text, { delay })
      .then(() => true)
      .catch(async (err) => {
        this.loggerService.error(
          err,
          err?.trace,
          `[${ActionsService.name}|${this.input.name}] Input on selector: {${selector}} error`,
        );

        return false;
      });
  }

  async press(page: Page, button: KeyInput) {
    await page.keyboard.press(button);
  }

  async waitResponse(page: Page, selector: string, url: string, rejectHttpStatuses: number[]) {
    while (true) {
      const result = await Promise.all([
        this.click(page, selector),
        page
          .waitForResponse((response) => response.url() === url && !rejectHttpStatuses.includes(response.status()))
          .then(() => true)
          .catch(() => false),
      ]);
      if (result.at(-1)) {
        break;
      }

      await helpers.delay(5000);
    }
  }

  async waitSelector(page: Page, selector: string) {
    let result = false;
    let count = 3;

    while (count) {
      count--;
      result = await page
        .waitForSelector(selector, { visible: true })
        .then(() => true)
        .catch((err) => {
          return false;
        });
      if (result) break;

      await helpers.delay(3000);
    }
    return result;
  }
}
