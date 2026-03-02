export enum TaskTypes {
  BOOKING = 'BOOKING',
  CONTAINER = 'CONTAINER',
}

export interface SynchronizerTask {
  type: TaskTypeValues;
  trackingNumber: string;
  referenceId: number;
}

export type TaskTypeValues = (typeof TaskTypes)[keyof typeof TaskTypes];
