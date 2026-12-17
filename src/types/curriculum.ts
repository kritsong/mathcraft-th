import type { LabDefinition } from './interactive';
import type { Difficulty, NumericAnswerSpec, Question } from './practice';

/** ม.4 semester/scope track identifiers shipped in MathCraft TH. */
export type ExamTrackId = 'm4-all' | 'm4-term1' | 'm4-term2';

/**
 * Semester applicability tag on ม.4 curriculum content entities.
 * Matching rule:
 * - 'm4-all' includes 'term1' | 'term2' | 'both'
 * - 'm4-term1' includes 'term1' | 'both'
 * - 'm4-term2' includes 'term2' | 'both'
 */
export type ExamTrackFilter = 'term1' | 'term2' | 'both';

/** Semester strand grouping for the 6 official IPST B.E. 2560 ม.4 chapters. */
export type StrandId = 'term-1' | 'term-2';

/** All 6 official IPST B.E. 2560 Grade 10 (ม.4) chapter identifiers. */
export type TopicId =
  | 'sets'
  | 'logic'
  | 'real-numbers'
  | 'functions-quadratic'
  | 'exp-log'
  | 'conics';

/** All 6 interactive SVG mathematical lab identifiers for ม.4. */
export type LabId =
  | 'lab-sets'
  | 'lab-logic'
  | 'lab-real-numbers'
  | 'lab-quadratic'
  | 'lab-exp-log'
  | 'lab-conics';

/** Thai upper-secondary IPST grade level label (focused on ม.4). */
export type GradeLevel = 'ม.4';

/** Editorial callout variants aligned with IPST 2560 pedagogy. */
export type CalloutVariant = 'examiner-tip' | 'definition' | 'curriculum-note';

/** Curriculum scope specification (ม.4 ทั้งปี / ม.4 เทอม 1 / ม.4 เทอม 2). */
export interface ExamTrack {
  id: ExamTrackId;
  /** Compact Thai scope badge ('ม.4' | 'เทอม 1' | 'เทอม 2'). */
  code: 'ม.4' | 'เทอม 1' | 'เทอม 2';
  /** Compact Thai label for scope picker tabs. */
  shortTitleTh: string;
  /** Full official Thai subject title. */
  titleTh: string;
  titleEn: string;
  /** IPST 2560 curriculum basis notice. */
  curriculumBasisTh: string;
  descriptionTh: string;
  /** Standard exam duration in minutes. */
  durationMin: number;
  /** Standard exam total question count. */
  totalQuestions: number;
  /** Standard maximum score. */
  maxScore: number;
  /** Part 1 MCQ count and points per item. */
  mcqCount: number;
  mcqPointsPerQuestion: number;
  /** Part 2 numeric fill-in count and points per item. */
  numericCount: number;
  numericPointsPerQuestion: number;
  /** Ordered strands belonging to this scope. */
  strandIds: StrandId[];
  /** Ordered chapters available in this scope (zero empty chapters). */
  topicIds: TopicId[];
}

/** Semester strand grouping chapters in the ม.4 curriculum tree. */
export interface Strand {
  id: StrandId;
  /** Display order (1..2). */
  order: number;
  /** Official Thai semester group title. */
  titleTh: string;
  /** Compact Thai title for badges/tabs. */
  shortTitleTh: string;
  titleEn: string;
  examTrack: ExamTrackFilter;
  /** Semester weight / scope note. */
  aLevelMath1WeightTh: string;
  /** Optional alternate weight note. */
  aLevelMath2WeightTh?: string;
  /** Ordered chapters belonging to this semester. */
  topicIds: TopicId[];
}

/** Top-level ม.4 curriculum chapter (1 of 6 complete IPST 2560 chapters). */
export interface Topic {
  id: TopicId;
  strandId: StrandId;
  order: number;
  titleTh: string;
  titleEn: string;
  gradeLevel: GradeLevel;
  examTrack: ExamTrackFilter;
  /** Concise exam/midterm/final relevance note for ม.4 students. */
  aLevelWeightText: string;
  /** Relative priority weight for study recommendations. */
  aLevelAvgQuestions?: number;
  /** Flags foundational high-impact chapters ("บทหลัก ม.4"). */
  isHighRoi?: boolean;
  descriptionTh: string;
  featuredLabId?: LabId;
  /** Ordered subtopic note IDs belonging to this chapter (3 per chapter). */
  subtopicIds: string[];
}

/** Declarative reference embedding an interactive SVG lab inside a Revision Note. */
export interface EmbeddedLabRef {
  labId: LabId;
  presetId?: string;
  captionTh: string;
}

/** Discriminated union of structured content blocks inside a Revision Note section. */
export type NoteBlock =
  | {
      type: 'paragraph';
      /** Thai prose supporting inline `$...$` KaTeX expressions. */
      content: string;
    }
  | {
      type: 'display_math';
      /** Raw LaTeX rendered in KaTeX displayMode inside `.math-display-wrap`. */
      latex: string;
      /** Optional equation label or Thai caption below/beside the display block. */
      label?: string;
    }
  | {
      type: 'bullet_list';
      /** Bullet strings supporting inline `$...$` KaTeX expressions. */
      items: string[];
    }
  | {
      type: 'callout';
      variant: CalloutVariant;
      titleTh: string;
      /** Body text supporting inline `$...$` KaTeX expressions. */
      content: string;
    }
  | {
      type: 'comparison_table';
      headersTh: string[];
      /** 2D cell array; each cell supports inline `$...$` KaTeX expressions. */
      rows: string[][];
    };

/** Logical section within a SubtopicNote (drives sticky button-based ToC via `id`). */
export interface NoteSection {
  /** Stable slug unique within the SubtopicNote (used in `note-toc-btn-<id>` and DOM `id`). */
  id: string;
  headingTh: string;
  blocks: NoteBlock[];
}

/** Single progressive step inside a collapsible Worked Example Stepper. */
export interface WorkedExampleStep {
  stepNumber: number;
  titleTh: string;
  /** Thai reasoning text supporting inline `$...$` KaTeX. */
  explanationTh: string;
  /** Optional display LaTeX derivation for this step. */
  mathLatex?: string;
  /** Optional concise Thai micro-tip for this step. */
  tipTh?: string;
}

/** Interactive SaveMyExams-style worked example revealed step-by-step. */
export interface WorkedExample {
  /** Globally unique stable ID (used in `worked-example-<id>*` testids). */
  id: string;
  titleTh: string;
  difficulty: Difficulty;
  /** Problem statement supporting `$...$` and `$$...$$` KaTeX. */
  problemTh: string;
  /** Optional initial problem-solving strategy ("แนวคิดเริ่มต้น"). */
  strategyTh?: string;
  steps: WorkedExampleStep[];
  /** Final boxed answer rendered in KaTeX. */
  finalAnswerLatex: string;
}

/** Option item inside an inline ConceptCheck MCQ. */
export interface ConceptCheckOption {
  id: string;
  /** Option text supporting inline `$...$` KaTeX. */
  labelTh: string;
}

/** Lightweight inline comprehension micro-check embedded inside a SubtopicNote. */
export interface ConceptCheck {
  /** Globally unique stable ID (persisted in `conceptCheckSolved` and `concept-check-<id>*`). */
  id: string;
  /** Prompt supporting `$...$` / `$$...$$` KaTeX. */
  promptTh: string;
  type: 'mcq' | 'numeric_fill';
  /** Required when `type === 'mcq'`. */
  options?: ConceptCheckOption[];
  /** Required when `type === 'mcq'`. */
  correctOptionId?: string;
  /** Required when `type === 'numeric_fill'`. */
  numericSpec?: NumericAnswerSpec;
  /** Instant feedback explanation supporting KaTeX. */
  explanationTh: string;
}

/**
 * Frozen data contract for an essential IPST 2560 / A-Level formula card.
 * Note: To avoid TypeScript TS2440 identifier collision when importing alongside the
 * `FormulaCard` React component (`src/components/math/FormulaCard.tsx`), prefer importing
 * the identical alias `FormulaCardData` in TSX component files.
 */
export interface FormulaCard {
  /** Globally unique stable ID (persisted in `pinnedFormulaIds` and `formula-card-<id>*`). */
  id: string;
  topicId: TopicId;
  subtopicId: string;
  /** Optional explicit exam track tag (defaults to parent Topic's examTrack if omitted). */
  examTrack?: ExamTrackFilter;
  titleTh: string;
  /** Display LaTeX formula rendered via KaTeX. */
  latex: string;
  /** Variable legend items (each supports inline `$...$` KaTeX). */
  variablesTh: string[];
  /** Domain or validity condition (e.g. 'เมื่อ $a > 0, a \\neq 1$'). */
  conditionTh?: string;
  relatedLabId?: LabId;
  /** Optional preset ID opened when navigating to `relatedLabId`. */
  relatedLabPresetId?: string;
  /** Optional Thai/English search terms for instant search indexing. */
  keywords?: string[];
}

/**
 * Collision-safe alias for `FormulaCard` data entities in TSX files that also
 * import the `FormulaCard` UI component from `src/components/math/FormulaCard.tsx`.
 */
export type FormulaCardData = FormulaCard;

/** Full structured Thai Revision Note for one subtopic (18 flagship notes total). */
export interface SubtopicNote {
  /** Stable URL slug used in `/notes/:topicId/:subtopicId` and `note-subtopic-<id>`. */
  id: string;
  topicId: TopicId;
  order: number;
  titleTh: string;
  /** Optional English subtitle/keywords aiding bilingual search. */
  titleEn?: string;
  readTimeMin: number;
  examTrack: ExamTrackFilter;
  /** Optional exam weight badge text (e.g. 'ออกสอบเฉลี่ย 2 ข้อ/ปี'). */
  examWeightBadgeTh?: string;
  /** 2–4 concise IPST 2560 learning objectives ("สิ่งที่ต้องรู้ในบทนี้"). */
  learningObjectivesTh: string[];
  sections: NoteSection[];
  workedExamples: WorkedExample[];
  conceptChecks: ConceptCheck[];
  formulaCards: FormulaCard[];
  embeddedLab?: EmbeddedLabRef;
  /** Optional extra bilingual keywords for `searchCurriculum`. */
  keywords?: string[];
}

/** Active-recall formula/property flip card (9 per chapter = 54 flagship cards). */
export interface Flashcard {
  /** Globally unique stable ID (persisted in `flashcardProgress[cardId]`). */
  id: string;
  topicId: TopicId;
  subtopicId: string;
  examTrack: ExamTrackFilter;
  /** Front prompt (supports inline `$...$` KaTeX). */
  frontTh: string;
  /** Optional boxed display LaTeX shown on the front face. */
  frontLatex?: string;
  /** Optional boxed display LaTeX formula/theorem shown on the back face. */
  backLatex?: string;
  /** Back-side explanation & conditions (supports inline `$...$` KaTeX). */
  backExplanationTh: string;
  /** Optional concise worked mini-example (supports inline `$...$` KaTeX). */
  exampleTh?: string;
}

/** Categorized result kinds produced by bilingual global instant search (F06/F17). */
export type SearchResultKind = 'topic' | 'note' | 'formula' | 'lab' | 'question';

/** Input corpus passed into `searchCurriculum(query, corpus)` in M2/M4. */
export interface SearchCorpus {
  /** Optional chapter list to also surface direct chapter matches. */
  topics?: Topic[];
  notes: SubtopicNote[];
  formulas: FormulaCard[];
  labs: LabDefinition[];
  questions: Question[];
}

/** Single ranked search hit returned by `searchCurriculum`. */
export interface SearchResult {
  id: string;
  kind: SearchResultKind;
  titleTh: string;
  /** Plain/KaTeX-friendly preview excerpt showing match context. */
  snippetTh: string;
  /** HashRouter-relative route path (starts with `/`, never `#/`). */
  route: string;
  topicId?: TopicId;
  examTrack?: ExamTrackFilter;
  /** Matched token or expanded bilingual synonym for UI highlighting. */
  matchedTerm?: string;
  /** Relevance score (higher ranks first). */
  score: number;
}
