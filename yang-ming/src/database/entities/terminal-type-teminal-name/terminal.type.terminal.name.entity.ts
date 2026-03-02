import { Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { Terminal } from '../terminal/terminal.entity';
import { TerminalType } from '../terminal-type/terminal.type.entity';
import { TrackingDataBasicInfo } from '../tracking-data-basic-info/tracking.data.basic.info.entity';

@Entity('terminal_type_terminal_name')
@Index(['terminal.id', 'terminalType.id', 'trackingDataBasicInfo.id'], { unique: true })
export class TerminalTypeTerminalName extends EntityInit {
  @ManyToOne(() => Terminal, (terminal) => terminal.terminalTypeTerminalName)
  @JoinColumn({ name: 'terminal_id' })
  terminal: Terminal;

  @ManyToOne(() => TerminalType, (terminalType) => terminalType.terminalTypeTerminalName)
  @JoinColumn({ name: 'terminal_type_id' })
  terminalType: TerminalType;

  @ManyToOne(() => TrackingDataBasicInfo, (trackingDataBasicInfo) => trackingDataBasicInfo.terminalTypeTerminalName, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'tracking_data_basic_info_id' })
  trackingDataBasicInfo: TrackingDataBasicInfo;
}
