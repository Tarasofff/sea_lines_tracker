import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Seeder } from 'nestjs-seeder';
import { Repository } from 'typeorm';
import { Bots, SeaLineDomains } from 'src/database/entities';
import { seaLinesDomains } from 'src/libs/sea-lines-domains-index';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';

@Injectable()
export class SeaLineLibSeeder implements Seeder {
  constructor(
    @InjectRepository(Bots) private readonly botRepository: Repository<Bots>,
    @InjectRepository(SeaLineDomains) private readonly seaLineLibRepository: Repository<SeaLineDomains>,
    private readonly loggerService: ConsoleLoggerService,
  ) {}

  async seed() {
    try {
      const bots = await this.botRepository.find({
        where: {},
        relations: { seaLine: true },
      });

      if (bots?.length) {
        for (const bot of bots) {
          if (seaLinesDomains[bot.name]?.length) {
            for (const value of seaLinesDomains[bot.name]) {
              const seaLine = await this.seaLineLibRepository.findOne({ where: { value } });

              if (!seaLine) {
                await this.seaLineLibRepository.save({ value, bot });
              } else if (!seaLine.isActive) {
                await this.seaLineLibRepository.save({ id: seaLine.id, isActive: true });
              }
            }
          }
        }
      }
    } catch (error) {
      this.loggerService.error(error);
    }
  }

  async drop(): Promise<void> {}
}
