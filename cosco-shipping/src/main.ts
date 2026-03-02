import { NestFactory } from '@nestjs/core';
import { AppModule } from './app/app.module';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TaskService } from './app/task/service/task.service';
import { seaLine } from './core/constants';
import { AppConfig } from './libs/types';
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

const setupNestApp = (app: INestApplication) => {
  app.setGlobalPrefix(`/${seaLine}`);
};

const run = async (app: INestApplication): Promise<void> => {
  const taskService = app.get<TaskService>(TaskService);

  taskService.onAppBootstrap();
};

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  handleHostEnvironmentError(app);

  const configService = app.get<ConfigService<AppConfig>>(ConfigService);
  const port = configService.get('port');

  await setupNestApp(app);

  await app.listen(port);

  run(app);
}
bootstrap();
