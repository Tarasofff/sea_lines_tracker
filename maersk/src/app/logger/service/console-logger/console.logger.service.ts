import { Injectable } from '@nestjs/common';
import { TelegramLoggerService } from '../telegram-logger/telegram.logger.service';

@Injectable()
export class ConsoleLoggerService {
  constructor(private readonly telegramLoggerService: TelegramLoggerService) {}

  error(message: any, trace?: string, context?: string): any {
    this.telegramLoggerService.sendMessage(message, trace, context);
    console.error(`[${new Date().toLocaleString()}] ~ ERROR LOG:`, message, trace, context);
  }
}
