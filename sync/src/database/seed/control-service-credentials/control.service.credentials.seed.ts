import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Seeder } from 'nestjs-seeder';
import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { AppConfig, CrmControlService } from '@types';
import { ControlServiceCredentials } from 'src/database/entities';
import { ControlServiceApiService } from 'src/app/crm/service/control-service-api/control.service.api.service';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';

@Injectable()
export class ControlServiceCredentialsSeeder implements Seeder {
  private crmControlService: CrmControlService;

  constructor(
    @InjectRepository(ControlServiceCredentials)
    private readonly controlServiceCredentialsRepository: Repository<ControlServiceCredentials>,
    private readonly loggerService: ConsoleLoggerService,
    private readonly configService: ConfigService<AppConfig>,
    private readonly controlServiceApiService: ControlServiceApiService,
  ) {
    this.crmControlService = this.configService.get<CrmControlService>('crmControlService');
  }

  async seed() {
    try {
      const controlService = await this.controlServiceCredentialsRepository.findOne({
        where: { address: this.crmControlService.address },
      });

      const controlServiceCredentialsPayload: Pick<ControlServiceCredentials, 'address' | 'login' | 'password'> = {
        address: this.crmControlService.address,
        login: this.crmControlService.auth.username,
        password: this.crmControlService.auth.password,
      };

      if (!controlService) {
        const auth = await this.controlServiceApiService.auth(
          this.crmControlService.auth.username,
          this.crmControlService.auth.password,
          this.crmControlService.address,
        );

        const controlServiceCredentialsInstance = await this.controlServiceCredentialsRepository.create({
          ...controlServiceCredentialsPayload,
          token: auth.token,
        });

        return await this.controlServiceCredentialsRepository.save(controlServiceCredentialsInstance);
      } else if (
        controlService.address !== this.crmControlService.address ||
        controlService.login !== this.crmControlService.auth.username ||
        controlService.password !== this.crmControlService.auth.password
      ) {
        const auth = await this.controlServiceApiService.auth(
          this.crmControlService.auth.username,
          this.crmControlService.auth.password,
          this.crmControlService.address,
        );

        const controlServiceCredentialsInstance = await this.controlServiceCredentialsRepository.create({
          id: controlService.id,
          ...controlServiceCredentialsPayload,
          token: auth.token,
        });

        return await this.controlServiceCredentialsRepository.save(controlServiceCredentialsInstance);
      }
    } catch (error) {
      this.loggerService.error(error);
    }
  }

  async drop(): Promise<void> {}
}
