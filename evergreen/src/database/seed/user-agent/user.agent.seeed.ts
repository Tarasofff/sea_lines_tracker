import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Seeder } from 'nestjs-seeder';
import { UserAgent } from 'src/database/entities';
import { Repository } from 'typeorm';
import userAgents from '../../../libs/static/user-agents/user-agents_dalvik_application.json';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';

@Injectable()
export class UserAgentSeeder implements Seeder {
  constructor(
    @InjectRepository(UserAgent)
    private readonly userAgentRepository: Repository<UserAgent>,
    private readonly loggerService: ConsoleLoggerService,
  ) {}

  async seed(): Promise<void> {
    await this.createUserAgents();
  }

  private validate(agent: string) {
    const minAndroidVersionRegex = /Android\s+([9-9]|[1-9]\d+)/;
    const dalvikVersionRegex = /^Dalvik\/2\.1\.0/;
    const excludeSymbols = ['[', '?', '!', 'XFF', '{', '}', ']', 'TV', 'Watch', ':'];
    return (
      minAndroidVersionRegex.test(agent) &&
      dalvikVersionRegex.test(agent) &&
      !excludeSymbols.some((symbol) => agent.toLowerCase().includes(symbol.toLowerCase())) &&
      agent.at(-1) === ')'
    );
  }

  private async createUserAgents(): Promise<void> {
    try {
      for (const agent of userAgents) {
        const isValidUserAgent = this.validate(agent);

        if (isValidUserAgent) {
          const payload = agent.replace(/[()]/g, '').split(';');
          const device = payload.at(-1);
          const android = payload.at(-2);

          const pattern = `Mozilla/5.0 (Linux; ${android}; ${device}; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/95.0.4638.74 Mobile Safari/537.36`;

          await this.userAgentRepository.upsert(
            { agent: pattern },
            {
              conflictPaths: ['agent'],
              skipUpdateIfNoValuesChanged: true,
              upsertType: 'on-duplicate-key-update',
            },
          );
        }
      }
    } catch (error) {
      this.loggerService.error(error, null, `Run user agents types seeder error`);
    }
  }

  async drop(): Promise<void> {
    try {
      await this.userAgentRepository.delete({});
    } catch (error) {
      this.loggerService.error(error, null, `Drop user agents types seeder error`);
    }
  }
}
