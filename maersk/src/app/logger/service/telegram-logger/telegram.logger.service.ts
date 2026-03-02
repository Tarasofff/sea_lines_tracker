import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import helpers from 'src/core/helpers';
import { AppConfig, Telegram } from 'src/libs/types/config.type';
import fetch from 'node-fetch';

@Injectable()
export class TelegramLoggerService {
  private telegramConfig: Telegram;

  constructor(private readonly configService: ConfigService<AppConfig>) {
    this.telegramConfig = this.configService.get<Telegram>('telegram');
  }
  async sendMessage(message: any, trace?: string, context?: string) {
    if (!this.telegramConfig.botToken || !this.telegramConfig.botNickname || !this.telegramConfig.botUrl) return;

    const params = {
      bot_nickname: this.telegramConfig.botNickname,
      text: `[${new Date().toLocaleString()}] ~ [MAERSK SERVICE] ~ ${
        message instanceof Error ? this.parseError(message, trace, context) : this.customError(message)
      }`,
      token: this.telegramConfig.botToken,
    };

    const url = `${this.telegramConfig.botUrl}${new URLSearchParams(params).toString()}`;
    await fetch(url, { method: 'GET' }).catch((e) => console.log(e));
  }

  private customError(message: any): string {
    if (typeof message !== 'string') message = JSON.stringify(message, null, '\t');
    return message.replace(/<computed>/g, ' ');
  }

  private parseError(exception: Error, trace?: string, context?: string) {
    const exceptionStack = exception.stack;
    const exceptionMessage = exception.message;
    const exceptionType = exception.name;
    const exceptionToString = exception.toString();
    return `<b>ExceptionType</b>: ${helpers.stripTags(exceptionType)}
    <b>ExceptionMessage</b>: ${helpers.stripTags(exceptionMessage)}
    <b>ExceptionStack</b>: ${helpers.stripTags(exceptionStack)}
    <b>ExceptionTrace</b>: ${helpers.stripTags(trace)}
    <b>ExceptionContext</b>: ${helpers.stripTags(context)}
    <b>ExceptionToString</b>: ${helpers.stripTags(exceptionToString)}`;
  }
}
