import { describe, expect, it } from 'vitest';
import {
  MIN_ATTEMPTS_FOR_RATING,
  computeAllTopicsMastery,
  computeOverallReadiness,
  computeTopicMastery,
  expandSearchTerms,
  getWeakTopicIds,
  recommendHighRoiTopics,
  searchCurriculum,
} from '../../../src/engine';
import type {
  ConfidenceLevel,
  FormulaCard,
  LabDefinition,
  Question,
  QuestionAttemptRecord,
  QuestionAttemptStatus,
  SearchCorpus,
  SubtopicNote,
  Topic,
  TopicId,
} from '../../../src/types';

function makeQuestion(id: string, topicId: TopicId, stemTh = 'โจทย์ทดสอบ'): Question {
  return {
    id,
    topicId,
    subtopicId: `${topicId}-sub`,
    examTrack: 'both',
    difficulty: 'easy',
    type: 'mcq5',
    points: 3,
    stemTh,
    options: [
      { id: '1', content: '1' },
      { id: '2', content: '2' },
      { id: '3', content: '3' },
      { id: '4', content: '4' },
      { id: '5', content: '5' },
    ],
    correctOptionId: '1',
    hintsTh: ['hint'],
    markScheme: [{ marks: 3, criterionTh: 'ok' }],
    workedSolutionSummaryTh: 'summary',
  };
}

function makeAttempt(
  questionId: string,
  lastStatus: QuestionAttemptStatus,
  confidence?: ConfidenceLevel,
): QuestionAttemptRecord {
  const rec: QuestionAttemptRecord = {
    questionId,
    attempts: lastStatus === 'revealed_only' ? 0 : 1,
    correctCount: lastStatus === 'correct' ? 1 : 0,
    lastStatus,
    lastAnswerRaw: '1',
    hintsUsedLast: 0,
    bookmarked: false,
    updatedAt: '2026-12-13T10:00:00.000Z',
  };
  if (confidence !== undefined) rec.confidence = confidence;
  return rec;
}

describe('masteryCalc (F06)', () => {
  const setsQuestions = [1, 2, 3, 4, 5, 6].map((n) => makeQuestion(`q-sets-${n}`, 'sets'));

  it('enforces minimum sample guard (< 3 scored attempts -> unrated) and excludes revealed_only honestly', () => {
    const empty = computeTopicMastery('sets', setsQuestions, {});
    expect(empty).toEqual({
      topicId: 'sets',
      status: 'unrated',
      totalQuestions: 6,
      attemptedCount: 0,
      correctCount: 0,
      wrongCount: 0,
      revealedOnlyCount: 0,
      accuracyPct: 0,
      confidenceScorePct: null,
      weightedScorePct: null,
      hasOverconfidenceFlag: false,
      statusLabelTh: 'กำลังเก็บข้อมูล',
      remainingForRating: MIN_ATTEMPTS_FOR_RATING,
    });

    // 2 scored correct + 4 revealed_only MUST stay unrated and NOT inflate accuracy/attempts
    const attempts: Record<string, QuestionAttemptRecord> = {
      'q-sets-1': makeAttempt('q-sets-1', 'correct', 'high'),
      'q-sets-2': makeAttempt('q-sets-2', 'correct', 'high'),
      'q-sets-3': makeAttempt('q-sets-3', 'revealed_only', 'high'),
      'q-sets-4': makeAttempt('q-sets-4', 'revealed_only'),
      'q-sets-5': makeAttempt('q-sets-5', 'revealed_only'),
      'q-sets-6': makeAttempt('q-sets-6', 'revealed_only'),
    };
    const res = computeTopicMastery('sets', setsQuestions, attempts);
    expect(res.status).toBe('unrated');
    expect(res.attemptedCount).toBe(2);
    expect(res.correctCount).toBe(2);
    expect(res.wrongCount).toBe(0);
    expect(res.revealedOnlyCount).toBe(4);
    expect(res.accuracyPct).toBe(100);
    expect(res.weightedScorePct).toBeNull();
    expect(res.remainingForRating).toBe(1);
    expect(res.statusLabelTh).toBe('กำลังเก็บข้อมูล');
  });

  it('verifies exact Traffic-Light thresholds (75 -> green, 50..74.9 -> amber, < 50 -> red) and confidence weights', () => {
    // Exact 75.0%: 3 correct, 1 wrong, unset confidence -> (300 / 4) = 75 -> green
    const greenExact = computeTopicMastery('sets', setsQuestions, {
      'q-sets-1': makeAttempt('q-sets-1', 'correct'),
      'q-sets-2': makeAttempt('q-sets-2', 'correct'),
      'q-sets-3': makeAttempt('q-sets-3', 'correct'),
      'q-sets-4': makeAttempt('q-sets-4', 'wrong'),
    });
    expect(greenExact.status).toBe('green');
    expect(greenExact.weightedScorePct).toBe(75);
    expect(greenExact.confidenceScorePct).toBeNull();
    expect(greenExact.statusLabelTh).toBe('แข็งแกร่ง');

    // Just below 75%: 3 correct(low=76), 1 wrong(medium=18) -> (228+18)/4 = 61.5 -> amber
    // Even closer: 2 correct(high=100), 1 correct(medium=88), 1 wrong(low=6) -> 294/4 = 73.5 -> amber
    const amber735 = computeTopicMastery('sets', setsQuestions, {
      'q-sets-1': makeAttempt('q-sets-1', 'correct', 'high'),
      'q-sets-2': makeAttempt('q-sets-2', 'correct', 'high'),
      'q-sets-3': makeAttempt('q-sets-3', 'correct', 'medium'),
      'q-sets-4': makeAttempt('q-sets-4', 'wrong', 'low'),
    });
    expect(amber735.status).toBe('amber');
    expect(amber735.weightedScorePct).toBe(73.5);
    expect(amber735.statusLabelTh).toBe('กำลังพัฒนา');

    // Exact 50.0%: 2 correct, 2 wrong, unset confidence -> 50 -> amber
    const amberExact50 = computeTopicMastery('sets', setsQuestions, {
      'q-sets-1': makeAttempt('q-sets-1', 'correct'),
      'q-sets-2': makeAttempt('q-sets-2', 'correct'),
      'q-sets-3': makeAttempt('q-sets-3', 'wrong'),
      'q-sets-4': makeAttempt('q-sets-4', 'wrong'),
    });
    expect(amberExact50.status).toBe('amber');
    expect(amberExact50.weightedScorePct).toBe(50);

    // Below 50%: 1 correct(medium=88), 2 wrong(low=6) -> 100/3 = 33.3 -> red
    const redLow = computeTopicMastery('sets', setsQuestions, {
      'q-sets-1': makeAttempt('q-sets-1', 'correct', 'medium'),
      'q-sets-2': makeAttempt('q-sets-2', 'wrong', 'low'),
      'q-sets-3': makeAttempt('q-sets-3', 'wrong', 'low'),
    });
    expect(redLow.status).toBe('red');
    expect(redLow.weightedScorePct).toBe(33.3);
    expect(redLow.statusLabelTh).toBe('ควรทบทวนเร่งด่วน');
    expect(redLow.hasOverconfidenceFlag).toBe(false);

    // Boundary display consistency: 17*88 + 2*30 + 18 + 0 = 1574 / 21 = 74.952% -> strictly < 75% (amber), clamped to 74.9
    const q21 = Array.from({ length: 21 }, (_, i) => makeQuestion(`q-b-${i}`, 'sets'));
    const att21: Record<string, QuestionAttemptRecord> = {};
    for (let i = 0; i < 17; i += 1) att21[`q-b-${i}`] = makeAttempt(`q-b-${i}`, 'correct', 'medium');
    att21['q-b-17'] = makeAttempt('q-b-17', 'wrong', 'high');
    att21['q-b-18'] = makeAttempt('q-b-18', 'wrong', 'high');
    att21['q-b-19'] = makeAttempt('q-b-19', 'wrong', 'medium');
    att21['q-b-20'] = makeAttempt('q-b-20', 'wrong');
    const clampedAmber = computeTopicMastery('sets', q21, att21);
    expect(clampedAmber.status).toBe('amber');
    expect(clampedAmber.weightedScorePct).toBe(74.9);
  });

  it('flags overconfidence accurately and stays safe against prototype property IDs & duplicates', () => {
    const overconfident = computeTopicMastery('sets', setsQuestions, {
      'q-sets-1': makeAttempt('q-sets-1', 'wrong', 'high'),
      'q-sets-2': makeAttempt('q-sets-2', 'correct', 'high'),
      'q-sets-3': makeAttempt('q-sets-3', 'correct', 'high'),
    });
    expect(overconfident.hasOverconfidenceFlag).toBe(true);

    const safeProtoQuestions = [
      makeQuestion('toString', 'sets'),
      makeQuestion('constructor', 'sets'),
      makeQuestion('toString', 'sets'), // duplicate must be deduplicated
    ];
    const safeRes = computeTopicMastery('sets', safeProtoQuestions, {});
    expect(safeRes.totalQuestions).toBe(2);
    expect(safeRes.attemptedCount).toBe(0);
  });

  it('computes overall readiness, high-ROI recommendations, and weak topic IDs', () => {
    const topics: Topic[] = [
      {
        id: 'sets',
        strandId: 'term-1',
        order: 1,
        titleTh: 'เซต',
        titleEn: 'Sets',
        gradeLevel: 'ม.4',
        examTrack: 'term1',
        aLevelWeightText: 'บทที่ 1 เทอม 1',
        aLevelAvgQuestions: 3,
        isHighRoi: true,
        descriptionTh: '',
        subtopicIds: ['sets-1'],
      },
      {
        id: 'exp-log',
        strandId: 'term-2',
        order: 5,
        titleTh: 'ฟังก์ชันเอกซ์โพเนนเชียลและลอการิทึม',
        titleEn: 'Exponential & Logarithmic Functions',
        gradeLevel: 'ม.4',
        examTrack: 'term2',
        aLevelWeightText: 'บทที่ 5 เทอม 2',
        aLevelAvgQuestions: 3,
        isHighRoi: false,
        descriptionTh: '',
        subtopicIds: ['exp-1'],
      },
      {
        id: 'logic',
        strandId: 'term-1',
        order: 2,
        titleTh: 'ตรรกศาสตร์',
        titleEn: 'Logic',
        gradeLevel: 'ม.4',
        examTrack: 'term1',
        aLevelWeightText: 'บทที่ 2 เทอม 1',
        aLevelAvgQuestions: 3,
        isHighRoi: true,
        descriptionTh: '',
        subtopicIds: ['logic-1'],
      },
      {
        id: 'conics',
        strandId: 'term-2',
        order: 6,
        titleTh: 'ภาคตัดกรวย',
        titleEn: 'Conics',
        gradeLevel: 'ม.4',
        examTrack: 'term2',
        aLevelWeightText: 'บทที่ 6 เทอม 2',
        aLevelAvgQuestions: 3,
        isHighRoi: false,
        descriptionTh: '',
        subtopicIds: ['conics-1'],
      },
    ];

    const questions = [
      ...(['sets', 'exp-log', 'logic', 'conics'] as const).flatMap((tid) =>
        [1, 2, 3, 4].map((n) => makeQuestion(`q-${tid}-${n}`, tid)),
      ),
    ];

    const attempts: Record<string, QuestionAttemptRecord> = {
      // sets -> green (100%)
      'q-sets-1': makeAttempt('q-sets-1', 'correct', 'high'),
      'q-sets-2': makeAttempt('q-sets-2', 'correct', 'high'),
      'q-sets-3': makeAttempt('q-sets-3', 'correct', 'high'),
      // exp-log -> red (0%)
      'q-exp-log-1': makeAttempt('q-exp-log-1', 'wrong', 'low'),
      'q-exp-log-2': makeAttempt('q-exp-log-2', 'wrong', 'low'),
      'q-exp-log-3': makeAttempt('q-exp-log-3', 'wrong', 'low'),
      // conics -> amber (50%)
      'q-conics-1': makeAttempt('q-conics-1', 'correct'),
      'q-conics-2': makeAttempt('q-conics-2', 'correct'),
      'q-conics-3': makeAttempt('q-conics-3', 'wrong'),
      'q-conics-4': makeAttempt('q-conics-4', 'wrong'),
      // logic -> unrated (high ROI)
    };

    const summaries = computeAllTopicsMastery(
      ['sets', 'exp-log', 'logic', 'conics'],
      questions,
      attempts,
    );
    const readiness = computeOverallReadiness(summaries);
    expect(readiness.ratedTopicCount).toBe(3);
    expect(readiness.countsByStatus).toEqual({ green: 1, amber: 1, red: 1, unrated: 1 });
    expect(readiness.readinessStatus).toBe('amber');

    const weak = getWeakTopicIds(summaries);
    expect(weak).toEqual(['exp-log', 'conics']);

    const recs = recommendHighRoiTopics(topics, summaries);
    // Order: red (exp-log) -> amber (conics) -> unrated high-ROI (logic) -> green (sets)
    expect(recs.map((r) => r.topicId)).toEqual(['exp-log', 'conics', 'logic', 'sets']);
    expect(recs[0]!.actionKind).toBe('remediate');
    expect(recs[1]!.actionKind).toBe('strengthen');
    expect(recs[2]!.actionKind).toBe('start_high_roi');
    expect(recs[3]!.actionKind).toBe('maintain');

    expect(recommendHighRoiTopics(topics, summaries, 2)).toHaveLength(2);
    expect(recommendHighRoiTopics(topics, summaries, 0)).toEqual([]);
  });
});

describe('searchEngine (F06)', () => {
  const sampleTopics: Topic[] = [
    {
      id: 'exp-log',
      strandId: 'term-2',
      order: 5,
      titleTh: 'ฟังก์ชันเอกซ์โพเนนเชียลและลอการิทึม',
      titleEn: 'Exponential & Logarithmic Functions',
      gradeLevel: 'ม.4',
      examTrack: 'term2',
      aLevelWeightText: 'บทที่ 5 เทอม 2',
      descriptionTh: 'เลขยกกำลัง การประยุกต์ลอการิทึมของฟังก์ชัน และสมการเอกซ์โพเนนเชียล',
      subtopicIds: ['log-properties-graphs'],
    },
    {
      id: 'functions-quadratic',
      strandId: 'term-2',
      order: 4,
      titleTh: 'ความสัมพันธ์และฟังก์ชัน',
      titleEn: 'Quadratic Functions & Abstract Catalog',
      gradeLevel: 'ม.4',
      examTrack: 'term2',
      aLevelWeightText: 'บทที่ 4 เทอม 2',
      descriptionTh: 'พาราโบลา จุดยอด และ catalog outline abstract',
      subtopicIds: ['quadratic-vertex-form'],
    },
  ];

  const sampleNotes: SubtopicNote[] = [
    {
      id: 'log-properties-graphs',
      topicId: 'exp-log',
      order: 2,
      titleTh: 'ลอการิทึมและกราฟผกผัน',
      titleEn: 'Logarithms and Inverse Graphs',
      readTimeMin: 8,
      examTrack: 'term2',
      learningObjectivesTh: ['เข้าใจการประยุกต์ลอการิทึมของฟังก์ชัน'],
      sections: [
        {
          id: 'sec-1',
          headingTh: 'สมบัติลอการิทึม',
          blocks: [{ type: 'paragraph', content: 'การหาค่า $\\log_a x$ และลอการิทึมธรรมชาติ ln' }],
        },
      ],
      workedExamples: [],
      conceptChecks: [],
      formulaCards: [],
      keywords: ['ลอการิทึม', 'อินเวอร์ส'],
    },
    {
      id: 'hyperbola-asymptote',
      topicId: 'conics',
      order: 2,
      titleTh: 'ไฮเพอร์โบลาและเส้นกำกับ',
      titleEn: 'Hyperbola and Asymptotes',
      readTimeMin: 9,
      examTrack: 'term2',
      learningObjectivesTh: ['หาสมการเส้นกำกับของไฮเพอร์โบลาได้'],
      sections: [],
      workedExamples: [],
      conceptChecks: [],
      formulaCards: [],
    },
    {
      id: 'real-abs-note',
      topicId: 'real-numbers',
      order: 3,
      titleTh: 'ค่าสัมบูรณ์และระยะห่างบนเส้นจำนวน',
      titleEn: 'Absolute Value abs and Intervals',
      readTimeMin: 10,
      examTrack: 'term1',
      learningObjectivesTh: ['แก้อสมการค่าสัมบูรณ์ abs $|x - a| < r$'],
      sections: [],
      workedExamples: [],
      conceptChecks: [],
      formulaCards: [],
    },
    {
      id: 'catalog-outline-note',
      topicId: 'conics',
      order: 3,
      titleTh: 'บทความทดสอบขอบเขตคำภาษาอังกฤษ',
      titleEn: 'Catalog Dialogue Outline Abstract Setup',
      readTimeMin: 5,
      examTrack: 'term2',
      learningObjectivesTh: ['catalog dialogue outline abstract table'],
      sections: [],
      workedExamples: [],
      conceptChecks: [],
      formulaCards: [],
    },
  ];

  const sampleFormulas: FormulaCard[] = [
    {
      id: 'f-log-1',
      topicId: 'exp-log',
      subtopicId: 'log-properties-graphs',
      titleTh: 'สมบัติลอการิทึม log ฐาน a',
      latex: '\\log_a(MN) = \\log_a M + \\log_a N',
      variablesTh: ['ค่า log ฐาน $a > 0, a \\neq 1$'],
    },
    {
      id: 'f-logic-1',
      topicId: 'logic',
      subtopicId: 'logic-equivalence-tautology',
      titleTh: 'สัจนิรันดร์และสมมูลสำคัญ',
      latex: 'p \\to q \\equiv \\sim p \\lor q',
      variablesTh: ['ตรวจสอบสัจนิรันดร์และประพจน์สมมูล'],
    },
  ];

  const sampleLabs: LabDefinition[] = [
    {
      id: 'lab-sets',
      slug: 'sets',
      topicId: 'sets',
      examTrack: 'term1',
      gradeLevel: 'ม.4',
      titleTh: 'แล็บแผนภาพเวนน์และเซต',
      titleEn: 'Venn Diagram & Set Operations Lab',
      shortDescriptionTh: 'สำรวจเซต 2 วงและ 3 วง พร้อมกฎเดอมอร์แกน',
      highlightsTh: ['ตรวจสอบ $n(A \\cup B)$'],
      presets: [{ id: 'p1', labelTh: 'โจทย์แผนภาพเวนน์ 3 เซต' }],
    },
  ];

  const sampleQuestions: Question[] = [
    makeQuestion('q-sets-venn-1', 'sets', 'กำหนดแผนภาพเวนน์ $n(A \\cup B)$ และกฎเดอมอร์แกน'),
  ];

  const corpus: SearchCorpus = {
    topics: sampleTopics,
    notes: sampleNotes,
    formulas: sampleFormulas,
    labs: sampleLabs,
    questions: sampleQuestions,
  };

  it('returns empty results for blank queries and safely handles regex metacharacters without throwing', () => {
    expect(searchCurriculum('', corpus)).toEqual([]);
    expect(searchCurriculum('   \t\n  ', corpus)).toEqual([]);

    for (const tricky of ['n(A ∪ B)', "f'(x)", 'x^2 + [1, 2)', '\\log', 'a*b?+()']) {
      expect(() => searchCurriculum(tricky, corpus)).not.toThrow();
    }
  });

  it('supports unspaced Thai substrings and bidirectional Thai/English/colloquial synonyms', () => {
    // Colloquial 'ลอก' -> matches 'ลอการิทึม' note & exp-log topic
    const logResults = searchCurriculum('ลอก', corpus);
    expect(logResults.some((r) => r.id === 'log-properties-graphs')).toBe(true);

    // Unspaced Thai substring 'ลอการิทึม' inside 'การประยุกต์ลอการิทึมของฟังก์ชัน'
    const unspaced = searchCurriculum('ลอการิทึม', corpus);
    expect(unspaced.some((r) => r.id === 'log-properties-graphs')).toBe(true);
    expect(unspaced.some((r) => r.id === 'exp-log')).toBe(true);
    // Exact title prefix hit on 'log-properties-graphs' outranks broader topic title
    expect(unspaced[0]!.id).toBe('log-properties-graphs');

    // English 'asymptote' <-> Thai 'เส้นกำกับ'
    expect(searchCurriculum('asymptote', corpus).some((r) => r.id === 'hyperbola-asymptote')).toBe(true);
    expect(searchCurriculum('เส้นกำกับ', corpus).some((r) => r.id === 'hyperbola-asymptote')).toBe(true);

    // 'venn' <-> 'เวนน์'
    expect(searchCurriculum('venn', corpus).some((r) => r.id === 'lab-sets')).toBe(true);
    expect(searchCurriculum('เวนน์', corpus).some((r) => r.id === 'q-sets-venn-1')).toBe(true);

    // 'tautology' <-> 'สัจนิรันดร์'
    expect(searchCurriculum('tautology', corpus).some((r) => r.id === 'f-logic-1')).toBe(true);

    // Unspaced Thai compound 'สมการลอการิทึม' expands via embedded 'ลอการิทึม'
    const expanded = expandSearchTerms('สมการลอการิทึม');
    expect(expanded.synonymTerms).toContain('ลอการิทึม');
    expect(expanded.synonymTerms).toContain('logarithm');
    expect(expanded.synonymTerms).toContain('log');
  });

  it('protects short ASCII tokens (ln, log, abs) from false substring matches in unrelated English words', () => {
    const lnResults = searchCurriculum('ln', corpus);
    expect(lnResults.some((r) => r.id === 'log-properties-graphs')).toBe(true);
    // Must NOT match 'outline' or 'catalog'
    expect(lnResults.some((r) => r.id === 'catalog-outline-note')).toBe(false);
    expect(lnResults.some((r) => r.id === 'functions-quadratic')).toBe(false);

    // Thai 'ลอก' expands to synonym 'log' -> matches f-log-1, NOT 'catalog' or 'dialogue'
    const logResults = searchCurriculum('ลอก', corpus);
    expect(logResults.some((r) => r.id === 'f-log-1')).toBe(true);
    expect(logResults.some((r) => r.id === 'catalog-outline-note')).toBe(false);
    expect(logResults.some((r) => r.id === 'functions-quadratic')).toBe(false);

    // Thai 'ค่าสัมบูรณ์' expands to synonym 'abs' -> matches real-abs-note, NOT 'abstract'
    const absResults = searchCurriculum('ค่าสัมบูรณ์', corpus);
    expect(absResults.some((r) => r.id === 'real-abs-note')).toBe(true);
    expect(absResults.some((r) => r.id === 'catalog-outline-note')).toBe(false);
  });

  it('emits HashRouter-relative routes starting with / (never #/) for every result kind', () => {
    const allResults = [
      ...searchCurriculum('ลอการิทึม', corpus),
      ...searchCurriculum('venn', corpus),
      ...searchCurriculum('tautology', corpus),
    ];
    expect(allResults.length).toBeGreaterThan(0);

    for (const r of allResults) {
      expect(r.route.startsWith('/')).toBe(true);
      expect(r.route.startsWith('#/')).toBe(false);
      expect(r.snippetTh.length).toBeGreaterThan(0);
    }

    const labHit = searchCurriculum('venn', corpus).find((r) => r.kind === 'lab');
    expect(labHit?.route).toBe('/labs/lab-sets');
    const noteHit = searchCurriculum('เส้นกำกับ', corpus).find((r) => r.kind === 'note');
    expect(noteHit?.route).toBe('/notes/conics/hyperbola-asymptote');
    const formulaHit = searchCurriculum('tautology', corpus).find((r) => r.kind === 'formula');
    expect(formulaHit?.route).toBe('/formulas?topic=logic');
    const questionHit = searchCurriculum('เดอมอร์แกน', corpus).find((r) => r.kind === 'question');
    expect(questionHit?.route).toBe('/practice?topic=sets&subtopic=sets-sub');
  });

  it('enforces multi-word/hyphenated ASCII boundaries, truth-table/inverse synonyms, Thai SARA AM, and spoiler-free snippets (C1-3)', () => {
    const trapCorpus: SearchCorpus = {
      topics: [],
      notes: [
        {
          id: 'trap-multiword-boundary',
          topicId: 'sets',
          order: 1,
          titleTh: 'บทความทดสอบขอบเขตคำ',
          titleEn: 'Code Morgan Superpower Setup Untruth Tablet',
          readTimeMin: 5,
          examTrack: 'term1',
          learningObjectivesTh: ['code morgan with superpower setup and untruth tablet'],
          sections: [],
          workedExamples: [],
          conceptChecks: [],
          formulaCards: [],
        },
        {
          id: 'conics-sara-am',
          topicId: 'conics',
          order: 2,
          titleTh: 'คำนวณความชันและปริมาณน้ำ',
          titleEn: 'Parabola Slope and Distance',
          readTimeMin: 6,
          examTrack: 'term2',
          learningObjectivesTh: ['คำนวณความชันเส้นตรงและระดับน้ำในถัง'],
          sections: [],
          workedExamples: [],
          conceptChecks: [],
          formulaCards: [],
        },
        {
          id: 'logic-truth-table-note',
          topicId: 'logic',
          order: 3,
          titleTh: 'ตารางค่าความจริงของตัวเชื่อมประพจน์',
          titleEn: 'Truth Table Reference',
          readTimeMin: 7,
          examTrack: 'term1',
          learningObjectivesTh: ['สร้างตารางค่าความจริง 2^n กรณี'],
          sections: [],
          workedExamples: [],
          conceptChecks: [],
          formulaCards: [],
        },
      ],
      formulas: [],
      labs: [],
      questions: [
        {
          ...makeQuestion('q-spoiler-check', 'real-numbers', 'จงแก้อสมการ $|x - 2| < 5$'),
          workedSolutionSummaryTh: 'คำตอบลับพิเศษ secretmarker คือ (-3, 7)',
        },
      ],
    };

    // Multi-word/hyphenated ASCII synonym boundary protection
    expect(searchCurriculum('de morgan', trapCorpus)).toEqual([]);
    expect(searchCurriculum('เดอมอร์แกน', trapCorpus)).toEqual([]);
    expect(searchCurriculum('power set', trapCorpus)).toEqual([]);
    expect(searchCurriculum('เพาเวอร์เซต', trapCorpus)).toEqual([]);

    // Direct ASCII prefix matching STILL works ('parab' -> 'Parabola')
    expect(searchCurriculum('parab', trapCorpus).map((r) => r.id)).toContain('conics-sara-am');

    // Bilingual M.4 truth-table synonym group (and boundary check vs 'untruth tablet')
    expect(expandSearchTerms('ตารางค่าความจริง').synonymTerms).toContain('truth table');
    expect(expandSearchTerms('truth table').synonymTerms).toContain('ตารางค่าความจริง');
    expect(searchCurriculum('ตารางค่าความจริง', trapCorpus).map((r) => r.id)).toEqual([
      'logic-truth-table-note',
    ]);
    expect(searchCurriculum('truth table', trapCorpus).map((r) => r.id)).toEqual([
      'logic-truth-table-note',
    ]);

    // Thai SARA AM compatibility decomposition normalization (\u0E4D\u0E32 and tone-mark variants -> \u0E33)
    expect(searchCurriculum('ค\u0E4D\u0E32นวณความชัน', trapCorpus).map((r) => r.id)).toContain(
      'conics-sara-am',
    );
    expect(searchCurriculum('น\u0E49\u0E4D\u0E32', trapCorpus).map((r) => r.id)).toContain(
      'conics-sara-am',
    );
    expect(searchCurriculum('น\u0E4D\u0E49\u0E32', trapCorpus).map((r) => r.id)).toContain(
      'conics-sara-am',
    );

    // Question snippet spoiler hygiene: matching workedSolutionSummaryTh displays stemTh, not solution
    const qHits = searchCurriculum('secretmarker', trapCorpus);
    expect(qHits).toHaveLength(1);
    expect(qHits[0]!.snippetTh).not.toContain('secretmarker');
    expect(qHits[0]!.snippetTh).toContain('จงแก้อสมการ');
  });
});
