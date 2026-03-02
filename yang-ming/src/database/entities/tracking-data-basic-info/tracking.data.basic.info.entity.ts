import { Entity, Column, OneToOne, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { TrackingData } from '../tracking-data/tracking.entity';
import { EntityInit } from '../entity-init/entity.init';
import { Vessel } from '../vessel/vessel.entity';
import { TerminalTypeTerminalName } from '../terminal-type-teminal-name/terminal.type.terminal.name.entity';

@Entity('tracking_data_basic_info')
export class TrackingDataBasicInfo extends EntityInit {
  @Column({ nullable: true, name: 'vessel_comn', type: 'varchar' })
  vesselComn: string;

  @Column({ nullable: true, name: 'voyage_code:', type: 'varchar' })
  voyageCode: string;

  @Column({ nullable: true, name: 'on_board_date:', type: 'varchar' })
  onBoardDate: string;

  @OneToOne(() => TrackingData, (trackingData) => trackingData.basicInfo, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'tracking_data_id' })
  trackingData: TrackingData;

  @ManyToOne(() => Vessel, (vessel) => vessel.trackingDataBasicInfo)
  @JoinColumn({ name: 'vessel_id' })
  vessel: Vessel;

  @OneToMany(
    () => TerminalTypeTerminalName,
    (terminalTypeTerminalName) => terminalTypeTerminalName.trackingDataBasicInfo,
  )
  terminalTypeTerminalName: TerminalTypeTerminalName[];
}
