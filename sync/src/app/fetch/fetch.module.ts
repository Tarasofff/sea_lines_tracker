import { ConfigModule } from '@nestjs/config';
import { FetchService } from './service/fetch/fetch.service';
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FetchRequestLogs } from 'src/database/entities';
import { LoggerModule } from '../logger/logger.module';
import { FetchError } from 'node-fetch';
import { FetchHistoryService } from './service/history/fetch.history.service';

@Module({
  imports: [ConfigModule, TypeOrmModule.forFeature([Proxy, FetchRequestLogs, FetchError]), LoggerModule],
  providers: [FetchService, FetchHistoryService],
  exports: [FetchService],
})
export class FetchModule {}
