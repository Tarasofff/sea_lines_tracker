import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Vessel, TerminalType, Terminal, RoutingStage, RoutingStatus } from 'src/database/entities';
import { Repository } from 'typeorm';

@Injectable()
export class TrackingDataLibService {
  constructor(
    @InjectRepository(Vessel) private readonly vesselRepository: Repository<Vessel>,
    @InjectRepository(TerminalType) private readonly terminalTypeRepository: Repository<TerminalType>,
    @InjectRepository(Terminal) private readonly terminalRepository: Repository<Terminal>,
    @InjectRepository(RoutingStage) private readonly routingStageRepository: Repository<RoutingStage>,
    @InjectRepository(RoutingStatus) private readonly routingStatusRepository: Repository<RoutingStatus>,
  ) {}

  async findOrSaveVessel(value: string) {
    const vessel = await this.vesselRepository.findOne({ where: { value } });
    if (vessel) return vessel;
    return this.vesselRepository.save({ value });
  }

  async findOrSaveTerminalType(value: string) {
    const terminalType = await this.terminalTypeRepository.findOne({ where: { value } });
    if (terminalType) return terminalType;
    return this.terminalTypeRepository.save({ value });
  }

  async findOrSaveTerminal(value: string) {
    const terminal = await this.terminalRepository.findOne({ where: { value } });
    if (terminal) return terminal;
    return this.terminalRepository.save({ value });
  }

  async findOrSaveRoutingStage(value: string) {
    const routingStage = await this.routingStageRepository.findOne({ where: { value } });
    if (routingStage) return routingStage;
    return this.routingStageRepository.save({ value });
  }

  async findOrSaveRoutingStatus(value: string) {
    const routingStatus = await this.routingStatusRepository.findOne({ where: { value } });
    if (routingStatus) return routingStatus;
    return this.routingStatusRepository.save({ value });
  }
}
