import { PatternType, PatternTypeCompliance, TaskTypes } from '@types';

export const defaultPatternPrefix = '';

export const patternTypeCompliance: PatternTypeCompliance = {
  [TaskTypes.BOOKING]: PatternType.BOOKING,
  [TaskTypes.CONTAINER]: PatternType.CONTAINER,
};
