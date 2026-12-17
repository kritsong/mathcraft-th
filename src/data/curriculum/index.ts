import type {
  Flashcard,
  FormulaCard,
  Question,
  SearchCorpus,
  SubtopicNote,
  TopicId,
} from '../../types';
import { LAB_CATALOG } from '../../features/interactives';
import { EXAM_TRACKS, STRANDS, getExamTrackById, getStrandById } from './tracks';
import { TOPICS, getTopicById, getTopicsForTrack, matchesExamTrack } from './topics';
import { SETS_NOTES } from './notes/sets';
import { LOGIC_NOTES } from './notes/logic';
import { REAL_NUMBERS_NOTES } from './notes/realNumbers';
import { FUNCTIONS_QUADRATIC_NOTES } from './notes/functionsQuadratic';
import { EXP_LOG_NOTES } from './notes/expLog';
import { CONICS_NOTES } from './notes/conics';
import { SETS_QUESTIONS } from './questions/sets';
import { LOGIC_QUESTIONS } from './questions/logic';
import { REAL_NUMBERS_QUESTIONS } from './questions/realNumbers';
import { FUNCTIONS_QUADRATIC_QUESTIONS } from './questions/functionsQuadratic';
import { EXP_LOG_QUESTIONS } from './questions/expLog';
import { CONICS_QUESTIONS } from './questions/conics';
import { ALL_FLASHCARDS } from './flashcards';
import { ALL_FORMULAS } from './formulas';

export { EXAM_TRACKS, STRANDS, getExamTrackById, getStrandById };
export { TOPICS, getTopicById, getTopicsForTrack, matchesExamTrack };
export { ALL_FORMULAS, ALL_FLASHCARDS };

/** All 18 Grade 10 (ม.4) IPST 2560 Lessons (3 per chapter × 6 chapters across Term 1 & Term 2). */
export const ALL_NOTES: readonly SubtopicNote[] = [
  ...SETS_NOTES,
  ...LOGIC_NOTES,
  ...REAL_NUMBERS_NOTES,
  ...FUNCTIONS_QUADRATIC_NOTES,
  ...EXP_LOG_NOTES,
  ...CONICS_NOTES,
];

/** All 60 curated Grade 10 (ม.4) Practice Questions (48 MCQ5 + 12 Numeric Fill-In). */
export const ALL_QUESTIONS: readonly Question[] = [
  ...SETS_QUESTIONS,
  ...LOGIC_QUESTIONS,
  ...REAL_NUMBERS_QUESTIONS,
  ...FUNCTIONS_QUADRATIC_QUESTIONS,
  ...EXP_LOG_QUESTIONS,
  ...CONICS_QUESTIONS,
];

/** Complete ม.4 search corpus fed into `searchCurriculum(query, SEARCH_CORPUS)`. */
export const SEARCH_CORPUS: SearchCorpus = {
  topics: [...TOPICS],
  notes: [...ALL_NOTES],
  formulas: [...ALL_FORMULAS],
  labs: [...LAB_CATALOG],
  questions: [...ALL_QUESTIONS],
};

export function getNotesByTopic(topicId: TopicId): SubtopicNote[] {
  return ALL_NOTES.filter((note) => note.topicId === topicId).sort((a, b) => a.order - b.order);
}

export function getNoteByTopicAndId(topicId: string, subtopicId: string): SubtopicNote | undefined {
  return ALL_NOTES.find((note) => note.topicId === topicId && note.id === subtopicId);
}

export function getNoteById(subtopicId: string): SubtopicNote | undefined {
  return ALL_NOTES.find((note) => note.id === subtopicId);
}

export function getQuestionsByTopic(topicId: TopicId): Question[] {
  return ALL_QUESTIONS.filter((q) => q.topicId === topicId);
}

export function getQuestionById(questionId: string): Question | undefined {
  return ALL_QUESTIONS.find((q) => q.id === questionId);
}

export function getFormulasByTopic(topicId: TopicId): FormulaCard[] {
  return ALL_FORMULAS.filter((f) => f.topicId === topicId);
}

export function getFlashcardsByTopic(topicId: TopicId): Flashcard[] {
  return ALL_FLASHCARDS.filter((card) => card.topicId === topicId);
}
