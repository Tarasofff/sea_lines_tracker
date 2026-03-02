import { TaskTypeValues } from './task.type';

export enum PatternType {
  BOOKING = 'booking',
  CONTAINER = 'container',
}

export type PatternTypeValue = (typeof PatternType)[keyof typeof PatternType];

export type PatternTypeCompliance = {
  [K in TaskTypeValues]: PatternTypeValue;
};
