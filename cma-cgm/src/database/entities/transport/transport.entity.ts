import { Column, Entity, JoinColumn, ManyToOne, OneToOne } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { TrackingEvent } from '../tracking-event/tracking.event.entity';
import { TransportMode } from '../transport-mode/transport.mode.entity';
import { Location } from '../location/location.entity';
import { Vessel } from '../vessel/vessel.entity';

@Entity('transport')
export class Transport extends EntityInit {
  @Column({ nullable: true, type: 'varchar', name: 'voyage_number' })
  voyageNumber: string;

  @Column({ nullable: true, type: 'int', name: 'transport_call_sequence_number' })
  transportCallSequenceNumber: number;

  @ManyToOne(() => TransportMode, (transportMode) => transportMode.transport)
  @JoinColumn({ name: 'transport_mode_id' })
  transportMode: TransportMode;

  @OneToOne(() => TrackingEvent, (event) => event.transport, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'event_id' })
  event: TrackingEvent[];

  @ManyToOne(() => Location, (location) => location.transport)
  @JoinColumn({ name: 'location_id' })
  location: Location;

  @ManyToOne(() => Vessel, (vessel) => vessel.transport)
  @JoinColumn({ name: 'vessel_id' })
  vessel: Vessel;
}
