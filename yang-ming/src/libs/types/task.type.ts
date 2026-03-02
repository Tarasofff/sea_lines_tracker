export interface SynchronizerTask {
  type: TaskTypeValue;
  trackingNumber: string;
  referenceId: number;
}
export enum TaskTypes {
  BOOKING = 'BOOKING',
  CONTAINER = 'CONTAINER',
}

export type TaskTypeValue = (typeof TaskTypes)[keyof typeof TaskTypes];
