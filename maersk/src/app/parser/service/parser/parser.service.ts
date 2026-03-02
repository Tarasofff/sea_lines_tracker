import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Page } from 'puppeteer';
import { ActionsService } from '../actions/actions.service';
import { AppConfig, ParsedData, ParserOptions, PreparedSchedule } from 'src/libs/types';

@Injectable()
export class ParserService {
  private selectors: ParserOptions['config']['html']['selectors'];
  private content: ParserOptions['config']['html']['content'];

  constructor(
    private readonly configService: ConfigService<AppConfig>,
    private readonly actionsService: ActionsService,
  ) {
    this.selectors = this.configService.get<ParserOptions>('parserOptions').config.html.selectors;
    this.content = this.configService.get<ParserOptions>('parserOptions').config.html.content;
  }

  async parse(page: Page, inputText: string): Promise<ParsedData[]> {
    await this.actionsService.click(page, this.content.input.shadowRoot, 2);
    await this.actionsService.press(page, 'Backspace');
    await this.actionsService.input(page, this.selectors.input.tracking, inputText);

    await page.$eval(this.selectors.input.tracking, (element: HTMLInputElement) => element.blur());
    const isValidInput = await page.$eval(this.selectors.input.tracking, (element) => !element.hasAttribute('invalid'));
    if (!isValidInput) return;

    const responseUrl = `https://api.maersk.com/synergy/tracking/${inputText}?operator=MAEU`;
    const rejectHttpStatuses = [403];

    await this.actionsService.waitResponse(page, this.selectors.button.search, responseUrl, rejectHttpStatuses);
    await page.waitForTimeout(2000);

    const html = await page.content();

    if (html?.includes('No results found')) {
      return;
    }

    const isLoadSearchSummary = await this.actionsService.waitSelector(page, '.search-summary--ocean');
    if (!isLoadSearchSummary) {
      throw new Error('Can not load selector ".search-summary--ocean"');
    }

    if (html?.includes('booking is cancelled')) {
      return;
    }

    const isLoadOceanContainer = await this.actionsService.waitSelector(page, '.container--ocean');
    if (!isLoadOceanContainer) {
      throw new Error('Can not load selector ".container--ocean"');
    }

    await new Promise(async (res, rej) => {
      const isExpand = await page.evaluate(() => {
        const expandContainers = Array.from(document.querySelectorAll('.container--ocean'));
        if (expandContainers?.length) {
          document.querySelectorAll('.container--ocean').forEach((value, key) => {
            const isExpanded = value
              ?.querySelector('dl.container-info--ocean > button.container-info__toggle')
              ?.getAttribute('aria-expanded');
            if (isExpanded && isExpanded === 'false') {
              (value.querySelector('dl > button') as HTMLElement).click();
            }
          });
        }
        return true;
      });
      if (isExpand) {
        res(true);
      }
    });

    return page.evaluate((content) => {
      const resultSet: ParsedData[] = [];
      const containers = Array.from(document.querySelectorAll('.container--ocean'));

      if (containers?.length) {
        const from = document?.querySelector(content.containerInfo.from)?.textContent;
        const to = document?.querySelector(content.containerInfo.to)?.textContent;

        if (from && to) {
          document.querySelectorAll('.container--ocean').forEach((value, key) => {
            let trackingNumber = value.querySelector(content.containerInfo.number)?.textContent;
            if (
              !trackingNumber ||
              trackingNumber?.length > 12 ||
              trackingNumber?.toLowerCase().includes('containers not yet assigned to the shipment')
            ) {
              trackingNumber = null;
            }

            const type = value.querySelector(content.containerInfo.type)?.textContent;
            const estimatedArrivalDate = value.querySelector(content.containerInfo.estimatedArrivalDate)?.textContent;
            const lastLocationInfo = value.querySelector(content.containerInfo.lastLocation)?.textContent;
            const location = lastLocationInfo?.split('•').at(1).split(',').at(0).trim();
            const status = lastLocationInfo?.split('•').at(0).trim();
            const scheduleList = Array.from(value.querySelectorAll(content.scheduleInfo.scheduleList));

            const parsedScheduleList = scheduleList.reduce((scheduleList: PreparedSchedule[], schedule) => {
              const location = schedule.querySelector(content.scheduleInfo.location)?.textContent;
              const status = schedule.querySelector(content.scheduleInfo.status)?.textContent;
              const date = schedule.querySelector(content.scheduleInfo.date)?.textContent;

              scheduleList.push({ location, status, date });
              return scheduleList;
            }, []);

            const groupScheduleByLocation = parsedScheduleList.reduce((locations, schedule) => {
              if (schedule.location) {
                const { location, ...event } = schedule;
                locations.push({
                  location,
                  events: [event],
                });
              } else {
                if (locations.length) {
                  const lastLocation = locations.at(-1);
                  lastLocation.events.push(schedule);
                }
              }
              return locations;
            }, []);

            if (
              trackingNumber ||
              type ||
              estimatedArrivalDate ||
              location ||
              status ||
              groupScheduleByLocation.length
            ) {
              resultSet.push({
                number: trackingNumber,
                type: type,
                from,
                to,
                estimatedArrivalDate: estimatedArrivalDate,
                lastLocation: location,
                lastStatus: status,
                locations: groupScheduleByLocation,
              });
            }
          });
        }
      }
      return resultSet;
    }, this.content);
  }
}
