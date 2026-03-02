import { Module } from '@nestjs/common';
import { ParserService } from './service/parser/parser.service';
import { ActionsService } from './service/actions/actions.service';
import { BrowserService } from './service/browser/browser.service';
import { LoggerModule } from '../logger/logger.module';
import { ProxyService } from './service/proxy/proxy.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Proxy } from 'src/database/entities';

@Module({
  imports: [LoggerModule, TypeOrmModule.forFeature([Proxy])],
  providers: [ParserService, ActionsService, BrowserService, ProxyService],
  exports: [ParserService, ActionsService, BrowserService],
})
export class ParserModule {}
