import { Module, ValidationPipe } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import appConfig from 'src/config/app/app.config';
import { APP_FILTER, APP_GUARD, APP_PIPE } from '@nestjs/core';
import { AppConfig } from 'src/libs/types/config.type';
import { TaskModule } from './task/task.module';
import { Database } from 'src/libs/types';
import { TrackingDataModule } from './tracking-data/tracking.data.module';
import { ScheduleModule } from '@nestjs/schedule';
import { AuthorizationModule } from './authorization/authorization.module';
import { FetchModule } from './fetch/fetch.module';
import { LoggerModule } from './logger/logger.module';
import { HttpErrorFilter } from 'src/core/exception-filter/http.error.filter';
import { AuthGuard } from 'src/core/guards/auth/auth.guard';

@Module({
  imports: [
    TrackingDataModule,
    TaskModule,
    AuthorizationModule,
    FetchModule,
    LoggerModule,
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
  exports: [ConfigModule, TrackingDataModule, TaskModule, AuthorizationModule, FetchModule, LoggerModule],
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
