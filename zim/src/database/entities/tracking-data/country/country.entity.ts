import { Entity, Column, Index, OneToMany } from 'typeorm';
import { EntityInit } from '../../entity-init/entity.init';
import { Port } from '../port/port.entity';

@Entity('country')
export class Country extends EntityInit {
  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  name: string;

  @OneToMany(() => Port, (place) => place.country)
  port: Port[];
}
