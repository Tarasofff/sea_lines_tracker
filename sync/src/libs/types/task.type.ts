import { BotName } from '@types';

export interface IncomingTaskData {
  type: TaskTypeValues;
  trackingNumber: string;
  referenceId: number;
}

export enum TaskTypes {
  BOOKING = 'BOOKING',
  CONTAINER = 'CONTAINER',
}

export type TaskTypeValues = (typeof TaskTypes)[keyof typeof TaskTypes];

export interface ReadyTrackingData {
  id: string;
  arrival_date?: string;
  sea_line_id?: string;
  planned_arrival_date?: string;
  departure_date?: string;
  planned_departure_date?: string;
  container_number?: string;
}

export interface FilteredDealByType {
  type: TaskTypeValues;
  trackingNumber: string;
  referenceId: number;
  seaLineCompanyWebsite: string;
}

export interface FilteredDealBySeaLineBot extends FilteredDealByType {
  botCredentialsIds: number[];
}

export interface BotTaskRequest {
  type: string;
  trackingNumber: string;
  referenceId: number;
}

export interface BotTaskResponse {
  type: TaskTypeValues;
  trackingNumber: string;
  referenceId: number;
  seaLine: BotName;
  id: number;
}

export interface FullBotTaskData extends BotTaskResponse {
  createdAt: Date;
  updatedAt: Date;
  updated: boolean;
  isActive: boolean;
  trackingData: ReadyTrackingData;
}
