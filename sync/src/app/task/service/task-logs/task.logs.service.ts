import { Injectable } from '@nestjs/common';
import { FullBotTaskData, ReadyTrackingData } from '@types';
import { Task, CrmNodeRequestLogs, BotTask, BotTaskResponseLogs } from 'src/database/entities';
import { EntityManager } from 'typeorm';

@Injectable()
export class TaskLogsService {
  async saveCrmNodeRequestTaskLog(transaction: EntityManager, body: ReadyTrackingData, task: Task) {
    return transaction.save(CrmNodeRequestLogs, {
      task,
      crmDealId: Number(body.id),
      arrivalDate: body?.arrival_date,
      seaLineId: body?.sea_line_id && Number(body.sea_line_id),
      plannedArrivalDate: body?.planned_arrival_date,
      departureDate: body?.departure_date,
      plannedDepartureDate: body?.planned_departure_date,
      containerNumber: body?.container_number,
    });
  }

  async saveBotTaskResponseLog(transaction: EntityManager, body: FullBotTaskData, botTask: BotTask) {
    return transaction.save(BotTaskResponseLogs, {
      botTask,
      crmDealId: body.referenceId,
      arrivalDate: body?.trackingData?.arrival_date,
      plannedArrivalDate: body?.trackingData?.planned_arrival_date,
      departureDate: body?.trackingData?.departure_date,
      plannedDepartureDate: body?.trackingData?.planned_departure_date,
      containerNumber: body?.trackingData?.container_number,
    });
  }

  async setUpdatedCrmNodeRequestTaskLog(transaction: EntityManager, id: number) {
    return transaction.save(CrmNodeRequestLogs, { id, isUpdatedOnCrm: true });
  }
}
