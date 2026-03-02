import { Module } from '@nestjs/common';
import { LogService } from './service/log/log.service';
import { TelegramLoggerService } from './service/telegram-logger/telegram.logger.service';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [ConfigModule],
  providers: [TelegramLoggerService, LogService],
  exports: [TelegramLoggerService, LogService],
})
export class LoggerModule {}
