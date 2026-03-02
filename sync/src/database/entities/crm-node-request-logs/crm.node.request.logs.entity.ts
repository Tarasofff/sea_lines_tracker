import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { Task } from '../task/task.entity';

@Entity('crm_node_request_logs')
export class CrmNodeRequestLogs extends EntityInit {
  @Column({ nullable: true, type: 'int', name: 'crm_deal_id' })
  crmDealId: number;

  @Column({ nullable: true, type: 'varchar', name: 'arrival_date' })
  arrivalDate: string;

  @Column({ nullable: true, type: 'int', name: 'sea_line_id' })
  seaLineId: number;

  @Column({ nullable: true, type: 'varchar', name: 'planned_arrival_date' })
  plannedArrivalDate: string;

  @Column({ nullable: true, type: 'varchar', name: 'departure_date' })
  departureDate: string;

  @Column({ nullable: true, type: 'varchar', name: 'planned_departure_date' })
  plannedDepartureDate: string;

  @Column({ nullable: true, type: 'varchar', name: 'container_number' })
  containerNumber: string;

  @Column({ nullable: false, type: 'boolean', default: false, name: 'is_updated_on_crm' })
  isUpdatedOnCrm: boolean;

  @ManyToOne(() => Task, (task) => task.nodeTaskLog, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'task_id' })
  task: Task;
}
