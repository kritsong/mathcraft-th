import type { Difficulty, ProceduralQuestion, TopicId } from '../../types';
import { generateConicsQuestion } from './conics';
import { generateExpLogQuestion } from './expLog';
import { generateQuadraticQuestion } from './functionsQuadratic';
import { generateLogicQuestion } from './logic';
import { generateRealNumbersQuestion } from './realNumbers';
import { generateSetsQuestion } from './sets';

/** All 6 Grade 10 (ม.4) curriculum topics supported by procedural drill generators. */
export const PROCEDURAL_TOPIC_IDS: readonly TopicId[] = [
  'sets',
  'logic',
  'real-numbers',
  'functions-quadratic',
  'exp-log',
  'conics',
] as const;

/** All 3 difficulty tiers supported by procedural drill generators. */
export const PROCEDURAL_DIFFICULTIES: readonly Difficulty[] = [
  'easy',
  'medium',
  'hard',
] as const;

const VALID_DIFFICULTIES = new Set<string>(PROCEDURAL_DIFFICULTIES);

/**
 * Deterministically generates a mathematically verified, IPST 2560 aligned ม.4 procedural
 * practice question for any `(topicId, difficulty, seed)` combination.
 */
export function generateProceduralQuestion(
  topicId: TopicId,
  difficulty: Difficulty,
  seed: number,
): ProceduralQuestion {
  if (!VALID_DIFFICULTIES.has(difficulty)) {
    throw new RangeError(`Unsupported procedural difficulty: "${String(difficulty)}"`);
  }

  switch (topicId) {
    case 'sets':
      return generateSetsQuestion(difficulty, seed);
    case 'logic':
      return generateLogicQuestion(difficulty, seed);
    case 'real-numbers':
      return generateRealNumbersQuestion(difficulty, seed);
    case 'functions-quadratic':
      return generateQuadraticQuestion(difficulty, seed);
    case 'exp-log':
      return generateExpLogQuestion(difficulty, seed);
    case 'conics':
      return generateConicsQuestion(difficulty, seed);
    default: {
      const exhaustiveCheck: never = topicId;
      throw new RangeError(`Unsupported procedural topicId: "${String(exhaustiveCheck)}"`);
    }
  }
}

export {
  generateSetsQuestion,
  generateLogicQuestion,
  generateRealNumbersQuestion,
  generateQuadraticQuestion,
  generateExpLogQuestion,
  generateConicsQuestion,
};
