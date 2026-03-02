import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Seeder } from 'nestjs-seeder';
import { Repository } from 'typeorm';
import { Bots } from 'src/database/entities';
import { ActiveBots } from '@app-config';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';

@Injectable()
export class botSeeder implements Seeder {
  constructor(
    @InjectRepository(Bots) private readonly botRepository: Repository<Bots>,
    private readonly loggerService: ConsoleLoggerService,
  ) {}

  private async setInactive() {
    return this.botRepository.update({}, { isActive: false });
  }

  async seed() {
    try {
      await this.setInactive();

      const activeBotsNames = Object.values(ActiveBots);

      if (activeBotsNames.length) {
        for (const name of activeBotsNames) {
          const bot = await this.botRepository.findOne({ where: { name } });
          if (!bot) {
            await this.botRepository.save({ name });
          } else {
            await this.botRepository.save({ id: bot.id, isActive: true });
          }
        }
      } else {
        throw new Error(`Active bots count: ${activeBotsNames.length}`);
      }
    } catch (error) {
      this.loggerService.error(error);
    }
  }

  async drop(): Promise<void> {}
}
