import { Entity, Column, Index, OneToMany } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { Transport } from '../transport/transport.entity';

@Entity('location')
@Index(['name', 'code'], { unique: true })
export class Location extends EntityInit {
  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  name: string;

  @Column({ nullable: false, type: 'varchar' })
  code: string;

  @OneToMany(() => Transport, (transport) => transport.location)
  transport: Transport[];
}
