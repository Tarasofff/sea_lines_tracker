import { CrmNodeApiService } from './service/crm-node-api/crm.node.api.service';
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FetchModule } from '../fetch/fetch.module';
import { LoggerModule } from '../logger/logger.module';
import { ControlServiceCredentials, NodeCredentials } from 'src/database/entities';
import { ControlServiceApiService } from './service/control-service-api/control.service.api.service';
import { CrmNodeService } from './service/crm-node/crm.node.service';

@Module({
  imports: [LoggerModule, TypeOrmModule.forFeature([ControlServiceCredentials, NodeCredentials]), FetchModule],
  providers: [CrmNodeApiService, ControlServiceApiService, CrmNodeService],
  exports: [CrmNodeApiService, ControlServiceApiService, CrmNodeService],
})
export class CrmModule {}
