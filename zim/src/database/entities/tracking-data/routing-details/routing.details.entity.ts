import { Entity, Column, JoinColumn, ManyToOne } from 'typeorm';
import { EntityInit } from '../../entity-init/entity.init';
import { Container } from '../container/container.entity';
import { RoutingStatus } from '../routing-status/routing.status.entity';
import { Vessel } from '../vessel/vessel.entity';
import { Port } from '../port/port.entity';

@Entity('routing_details')
export class RoutingDetails extends EntityInit {
  @Column({ nullable: true, type: 'varchar' })
  date: string;

  @Column({ nullable: true, type: 'varchar' })
  voyage: string;

  @ManyToOne(() => Container, (container) => container.routingDetails, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'container_id' })
  container: Container;

  @ManyToOne(() => RoutingStatus, (container) => container.routingDetails)
  @JoinColumn({ name: 'routing_status_id' })
  status: RoutingStatus;

  @ManyToOne(() => Vessel, (vessel) => vessel.routingDetails)
  @JoinColumn({ name: 'vessel_id' })
  vessel: Vessel;

  @ManyToOne(() => Port, (place) => place.routingDetails)
  @JoinColumn({ name: 'port_id' })
  port: Port;
}
