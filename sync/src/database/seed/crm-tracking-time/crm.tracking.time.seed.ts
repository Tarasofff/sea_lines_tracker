import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Seeder } from 'nestjs-seeder';
import { AppConfig, CrmControlService } from '@types';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';
import { InjectRepository } from '@nestjs/typeorm';
import { WorkRun } from 'src/database/entities';
import { Repository } from 'typeorm';

@Injectable()
export class CrmTrackingTimeSeeder implements Seeder {
  private trackingTime: number[];

  constructor(
    @InjectRepository(WorkRun)
    private workRunRepository: Repository<WorkRun>,
    private readonly configService: ConfigService<AppConfig>,
    private readonly loggerService: ConsoleLoggerService,
  ) {
    this.trackingTime = this.configService.get<CrmControlService>('crmControlService').tracking.time;
  }

  async seed(): Promise<void> {
    try {
      if (this.trackingTime.length) {
        const existingWorkRuns = await this.workRunRepository.find();
        const existingHours = existingWorkRuns.map((workRun) => workRun.hour);

        const hoursToAdd = this.trackingTime.filter((hour) => !existingHours.includes(hour));
        for (const hour of hoursToAdd) {
          const workRun = this.workRunRepository.create({ hour });
          await this.workRunRepository.save(workRun);
        }

        const hoursToRemove = existingHours.filter((hour) => !this.trackingTime.includes(hour));
        if (hoursToRemove.length > 0) {
          for (const hour of hoursToRemove) {
            await this.workRunRepository.delete({ hour });
          }
        }
      } else {
        throw new Error('CRM tracking time not set');
      }
    } catch (error) {
      this.loggerService.error(error);
    }
  }

  async drop(): Promise<void> {}
}
