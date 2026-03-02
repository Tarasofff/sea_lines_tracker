import { Module, ValidationPipe } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import appConfig from 'src/config/app/app.config';
import { APP_FILTER, APP_GUARD, APP_PIPE } from '@nestjs/core';
import { TaskModule } from './task/task.module';
import { TrackingDataModule } from './tracking-data/tracking.data.module';
import { ScheduleModule } from '@nestjs/schedule';
import { FetchModule } from './fetch/fetch.module';
import { AppConfig } from 'src/libs/types';
import { AuthorizationModule } from './authorization/authorization.module';
import { LoggerModule } from './logger/logger.module';
import { HttpErrorFilter } from '../core/exception-filter/http.error.filter';
import { AuthGuard } from 'src/core/guards/auth/auth.guard';

@Module({
  imports: [
    AuthorizationModule,
    FetchModule,
    LoggerModule,
    TaskModule,
    TrackingDataModule,
    ScheduleModule.forRoot(),
    ConfigModule.forRoot({ isGlobal: true, load: [appConfig], expandVariables: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService<AppConfig>) => ({
        ...configService.get('database').connection,
        autoLoadEntities: true,
      }),
      inject: [ConfigService],
    }),
  ],
  exports: [AuthorizationModule, FetchModule, LoggerModule, TaskModule, TrackingDataModule, ConfigModule],
  providers: [
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
    {
      provide: APP_FILTER,
      useClass: HttpErrorFilter,
    },
    {
      provide: APP_PIPE,
      useValue: new ValidationPipe({ transform: true }),
    },
  ],
})
export class AppModule {}
