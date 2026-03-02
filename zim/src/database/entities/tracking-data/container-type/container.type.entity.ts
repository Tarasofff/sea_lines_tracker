import { Entity, Column, Index, OneToMany } from 'typeorm';
import { EntityInit } from '../../entity-init/entity.init';
import { Container } from '../container/container.entity';

@Entity('container_type')
export class ContainerType extends EntityInit {
  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  value: string;

  @OneToMany(() => Container, (container) => container.type)
  container: Container[];
}
