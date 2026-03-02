import { seeder } from 'nestjs-seeder';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import appConfig from '@app-config';
import { EntityManager } from 'typeorm';
import { SynchronizerModule } from 'src/app/synchronizer/synchronizer.module';
import { CrmModule } from 'src/app/crm/crm.module';
import { CrmTrackingTimeSeeder } from './crm-tracking-time/crm.tracking.time.seed';
import { LoggerModule } from 'src/app/logger/logger.module';
import { Bots, BotCredentials, ControlServiceCredentials, SeaLineDomains, WorkRun } from 'src/database/entities';
import { botSeeder } from './bot-lib/bots.lib.seed';
import { BotsCredentialsSeeder } from './bots-credentials/bots.credentials.seed';
import { ControlServiceCredentialsSeeder } from './control-service-credentials/control.service.credentials.seed';
import { SeaLineLibSeeder } from './sea-line-domains/sea.line.domains.seed';
import { AppConfig } from '@types';
import { BotsModule } from 'src/app/bots/bots.module';

seeder({
  imports: [
    EntityManager,
    SynchronizerModule,
    LoggerModule,
    CrmModule,
    SynchronizerModule,
    BotsModule,
    ConfigModule.forRoot({ isGlobal: true, load: [appConfig] }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService<AppConfig>) => ({
        ...configService.get('database').connection,
        autoLoadEntities: true,
      }),
      inject: [ConfigService],
    }),
    TypeOrmModule.forFeature([Bots, BotCredentials, ControlServiceCredentials, SeaLineDomains, WorkRun]),
  ],
}).run([CrmTrackingTimeSeeder, botSeeder, SeaLineLibSeeder, BotsCredentialsSeeder, ControlServiceCredentialsSeeder]); // sequence matters
