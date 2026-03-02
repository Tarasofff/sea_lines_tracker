import { NestFactory } from '@nestjs/core';
import { AppModule } from './app/app.module';
import { INestApplication } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AppConfig } from '@types';
import { SynchronizerService } from './app/synchronizer/service/synchronizer/synchronizer.service';
import { ConsoleLoggerService } from './app/logger/service/console-logger/console.logger.service';

const handleHostEnvironmentError = (app: INestApplication) => {
  const logService = app.get<ConsoleLoggerService>(ConsoleLoggerService);

  process.on('uncaughtException', (err) => {
    logService.error(err, 'uncaughtException');
  });

  process.on('unhandledRejection', (err) => {
    logService.error(err, 'unhandledRejection');
  });
};

const onAppBootstrap = (app: INestApplication) => {
  const syncService = app.get<SynchronizerService>(SynchronizerService);

  syncService.onAppBootstrapSyncNodes();
  syncService.onAppBootstrapCreatingTasks();
  syncService.onAppBootstrapProcessingTasks();
};

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  handleHostEnvironmentError(app);

  const configService = app.get<ConfigService<AppConfig>>(ConfigService);
  const port = configService.get('port');

  await app.listen(port);

  onAppBootstrap(app);
}

bootstrap();
