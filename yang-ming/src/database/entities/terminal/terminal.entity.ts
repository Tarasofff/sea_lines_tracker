import { Entity, Column, Index, OneToMany } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { TerminalTypeTerminalName } from '../terminal-type-teminal-name/terminal.type.terminal.name.entity';

@Entity('terminal')
export class Terminal extends EntityInit {
  @Index({ unique: true })
  @Column({ nullable: false, type: 'varchar' })
  value: string;

  @OneToMany(() => TerminalTypeTerminalName, (terminalTypeTerminalName) => terminalTypeTerminalName.terminal)
  terminalTypeTerminalName: TerminalTypeTerminalName[];
}
