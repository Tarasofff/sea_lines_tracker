import { Column, Entity, Index, OneToMany } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { Transport } from '../transport/transport.entity';

@Entity('vessel')
export class Vessel extends EntityInit {
  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  name: string;

  @OneToMany(() => Transport, (transport) => transport.vessel)
  transport: Transport[];
}
