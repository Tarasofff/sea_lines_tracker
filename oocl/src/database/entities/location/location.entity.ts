import { Entity, Column, Index, OneToMany } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { ContainerRouting } from '../container-routing/container.routing.entity';

@Entity('location')
export class Location extends EntityInit {
  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  name: string;

  @OneToMany(() => ContainerRouting, (routing) => routing.location)
  containerRouting: ContainerRouting[];
}
