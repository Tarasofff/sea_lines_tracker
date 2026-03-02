import { Injectable } from '@nestjs/common';
import { Transport, TransportMode, Location, Vessel } from 'src/database/entities';
import { TransportCall } from 'src/libs/types';
import { EntityManager, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class TransportRepositoryService {
  constructor(
    @InjectRepository(TransportMode)
    private readonly transportModePhaseRepository: Repository<TransportMode>,
    @InjectRepository(Location)
    private readonly locationRepository: Repository<Location>,
    @InjectRepository(Vessel)
    private readonly vesselRepository: Repository<Vessel>,
  ) {}

  private async saveVessel(name: string) {
    const vessel = await this.vesselRepository.findOne({ where: { name } });
    if (vessel) return vessel;
    return this.vesselRepository.save({ name });
  }

  private async saveLocation(name: string, code: string) {
    const location = await this.locationRepository.findOne({ where: { name, code } });
    if (location) return location;
    return this.locationRepository.save({ name, code });
  }

  private async saveTransportMode(value: string) {
    const mode = await this.transportModePhaseRepository.findOne({ where: { value } });
    if (mode) return mode;
    return this.transportModePhaseRepository.save({ value });
  }

  async saveTransport(transaction: EntityManager, transport: TransportCall) {
    let transportMode: TransportMode = null;
    if (transport?.modeOfTransport) {
      transportMode = await this.saveTransportMode(transport.modeOfTransport);
    }

    let location: Location = null;
    if (transport?.location?.locationName && transport?.location?.UNLocationCode) {
      location = await this.saveLocation(transport.location.locationName, transport.location.UNLocationCode);
    }

    let vessel: Vessel = null;
    if (transport?.vessel?.vesselName) {
      vessel = await this.saveVessel(transport.vessel.vesselName);
    }

    return transaction.save(Transport, {
      voyageNumber: transport?.importVoyageNumber || transport?.exportVoyageNumber,
      transportCallSequenceNumber: transport?.transportCallSequenceNumber,
      location,
      transportMode,
      vessel,
    });
  }
}
