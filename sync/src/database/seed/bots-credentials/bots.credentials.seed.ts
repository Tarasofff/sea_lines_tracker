import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Seeder } from 'nestjs-seeder';
import { Repository } from 'typeorm';
import { BotCredentials, Bots } from 'src/database/entities';
import { ConfigService } from '@nestjs/config';
import { AppConfig, BotsConnect } from '@types';
import helpers from 'src/core/helpers';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';
import { BotApiService } from 'src/app/bots/service/bot-api/bot.api.service';

@Injectable()
export class BotsCredentialsSeeder implements Seeder {
  private bots: BotsConnect;

  constructor(
    @InjectRepository(Bots) private readonly botRepository: Repository<Bots>,
    @InjectRepository(BotCredentials) private readonly botCredentialsRepository: Repository<BotCredentials>,
    private readonly botApiService: BotApiService,
    private readonly loggerService: ConsoleLoggerService,
    private readonly configService: ConfigService<AppConfig>,
  ) {
    this.bots = this.configService.get<BotsConnect>('bots');
  }

  async seed() {
    for (;;) {
      try {
        const activeBots = await this.botRepository.find({
          where: { isActive: true },
          relations: { botCredentials: true },
        });
        if (activeBots.length) {
          for (const bot of activeBots) {
            const botCredentialsPayload = {
              address: this.bots[bot.name].address,
              login: this.bots[bot.name].auth.username,
              password: this.bots[bot.name].auth.password,
            };

            if (!bot.botCredentials) {
              const token = await this.botApiService.auth(
                botCredentialsPayload.login,
                botCredentialsPayload.password,
                botCredentialsPayload.address,
              );

              const botCredentialsInstance = await this.botCredentialsRepository.create({
                ...botCredentialsPayload,
                token: token.data.token,
                bot: bot,
              });

              await this.botCredentialsRepository.save(botCredentialsInstance);
            } else if (
              bot.botCredentials.address !== botCredentialsPayload.address ||
              bot.botCredentials.login !== botCredentialsPayload.login ||
              bot.botCredentials.password !== botCredentialsPayload.password
            ) {
              const token = await this.botApiService.auth(
                botCredentialsPayload.login,
                botCredentialsPayload.password,
                botCredentialsPayload.address,
              );

              const botCredentialsInstance = await this.botCredentialsRepository.create({
                id: bot.botCredentials.id,
                ...botCredentialsPayload,
                token: token.data.token,
              });

              await this.botCredentialsRepository.save(botCredentialsInstance);
            }
          }

          return;
        } else {
          throw new Error('All bots disabled');
        }
      } catch (error) {
        this.loggerService.error(error);
      }

      await helpers.delay(30000);
    }
  }

  async drop(): Promise<void> {}
}
