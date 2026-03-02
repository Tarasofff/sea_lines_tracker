import { Module } from '@nestjs/common';
import { FetchModule } from '../fetch/fetch.module';
import { BotApiService } from './service/bot-api/bot.api.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BotCredentials, BotSeaLinePatterns, SeaLinePatternTypeLib } from 'src/database/entities';
import { LoggerModule } from '../logger/logger.module';
import { PatternService } from './service/pattern/pattern.service';

@Module({
  imports: [
    FetchModule,
    TypeOrmModule.forFeature([BotSeaLinePatterns, SeaLinePatternTypeLib, BotCredentials]),
    LoggerModule,
  ],
  providers: [BotApiService, PatternService],
  exports: [BotApiService, PatternService],
})
export class BotsModule {}
