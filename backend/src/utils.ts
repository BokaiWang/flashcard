import { LearningState } from './types.js';
import { addDays } from 'date-fns';

export const calculateNextReview = (learningState: LearningState) => {
  const now = new Date();
  switch (learningState) {
    case LearningState.UNKNOWN:
      return addDays(now, 1);
    case LearningState.FAMILIAR:
      return addDays(now, 3);
    case LearningState.MASTERED:
      return addDays(now, 7);
    default:
      return addDays(now, 3);
  }
};
