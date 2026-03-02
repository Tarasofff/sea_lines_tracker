import { Entity, Column, JoinColumn, ManyToOne } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { Location } from '../location/location.entity';
import { ContainerRoutingType } from '../container-routing-type/container.routing.type.entity';
import { Container } from '../container/container.entity';
import { ContainerTimeIndicatorType } from '../container-time-indicator-type/container.time.indicator.type.entity';

@Entity('container_routing')
export class ContainerRouting extends EntityInit {
  @Column({ nullable: true, type: 'varchar' })
  date: string;

  @ManyToOne(() => ContainerRoutingType, (type) => type.routing)
  @JoinColumn({ name: 'container_routing_type_id' })
  type: ContainerRoutingType;

  @ManyToOne(() => Location, (type) => type.containerRouting)
  @JoinColumn({ name: 'location_id' })
  location: Location;

  @ManyToOne(() => Container, (container) => container.routing, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'container_id' })
  container: Container;

  @ManyToOne(() => ContainerTimeIndicatorType, (timeIndicatorType) => timeIndicatorType.routing)
  @JoinColumn({ name: 'container_time_indicator_type_id' })
  timeIndicatorType: ContainerTimeIndicatorType;
}
