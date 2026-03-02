import { Column, Entity, Index, OneToMany } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { Transport } from '../transport/transport.entity';

@Entity('transport_mode')
export class TransportMode extends EntityInit {
  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  value: string;

  @OneToMany(() => Transport, (transport) => transport.transportMode)
  transport: Transport[];
}
