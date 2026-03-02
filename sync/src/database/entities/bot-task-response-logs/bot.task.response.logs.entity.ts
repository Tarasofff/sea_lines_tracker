import { Column, Entity, JoinColumn, OneToOne } from 'typeorm';
import { EntityInit } from '../entity-init/entity.init';
import { BotTask } from '../bot-task/bot.task.entity';

@Entity('bot_task_response_logs')
export class BotTaskResponseLogs extends EntityInit {
  @Column({ nullable: true, type: 'int', name: 'crm_deal_id' })
  crmDealId: number;

  @Column({ nullable: true, type: 'varchar', name: 'arrival_date' })
  arrivalDate: string;

  @Column({ nullable: true, type: 'varchar', name: 'planned_arrival_date' })
  plannedArrivalDate: string;

  @Column({ nullable: true, type: 'varchar', name: 'departure_date' })
  departureDate: string;

  @Column({ nullable: true, type: 'varchar', name: 'planned_departure_date' })
  plannedDepartureDate: string;

  @Column({ nullable: true, type: 'varchar', name: 'container_number' })
  containerNumber: string;

  @OneToOne(() => BotTask, (botTask) => botTask.botTaskLog, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'bot_task_id' })
  botTask: BotTask;
}
