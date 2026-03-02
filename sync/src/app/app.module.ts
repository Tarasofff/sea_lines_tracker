import { TaskModule } from './task/task.module';
import { BotsModule } from './bots/bots.module';
import { FetchModule } from './fetch/fetch.module';
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SynchronizerModule } from './synchronizer/synchronizer.module';
import { ScheduleModule } from '@nestjs/schedule';
import { LoggerModule } from './logger/logger.module';
import { AppConfig, Database } from '@types';
import appConfig from '@app-config';

@Module({
  imports: [
    TaskModule,
    BotsModule,
    FetchModule,
    LoggerModule,
    SynchronizerModule,
    ScheduleModule.forRoot(),
    ConfigModule.forRoot({ isGlobal: true, load: [appConfig], expandVariables: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService<AppConfig>) => ({
        ...configService.get<Database>('database').connection,
        autoLoadEntities: true,
      }),
      inject: [ConfigService],
    }),
  ],
  exports: [ConfigModule, TaskModule, BotsModule, FetchModule, LoggerModule, SynchronizerModule],
  providers: [],
})
export class AppModule {}
