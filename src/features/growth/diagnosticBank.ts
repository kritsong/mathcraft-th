import type { ExamTrackId, Question, TopicId } from '../../types';
import {
  ROUTES,
  buildFormulasPath,
  buildLabPath,
  buildNotePath,
  buildPracticePath,
  buildTargetTestPath,
} from '../../app/routes';
import {
  getNotesByTopic,
  getQuestionById,
  getTopicById,
} from '../../data/curriculum';
import type { DiagnosticChapterScore, DiagnosticResultSnapshot } from '../../storage';

/**
 * Curated 6-question 3-minute ม.4 diagnostic banks verified directly against `ALL_QUESTIONS`:
 * - `m4-all`: 1 representative MCQ per chapter across all 6 ม.4 chapters
 * - `m4-term1`: 2 representative MCQs per Term 1 chapter (sets, logic, real-numbers)
 * - `m4-term2`: 2 representative MCQs per Term 2 chapter (functions-quadratic, exp-log, conics)
 */
export const DIAGNOSTIC_QUESTION_IDS: Record<ExamTrackId, readonly string[]> = {
  'm4-all': [
    'q-sets-003',
    'q-logic-001',
    'q-real-001',
    'q-quad-001',
    'q-explog-001',
    'q-conics-004',
  ],
  'm4-term1': [
    'q-sets-001',
    'q-sets-003',
    'q-logic-001',
    'q-logic-004',
    'q-real-001',
    'q-real-004',
  ],
  'm4-term2': [
    'q-quad-001',
    'q-quad-004',
    'q-explog-001',
    'q-explog-004',
    'q-conics-001',
    'q-conics-004',
  ],
} as const;

export const TOPIC_SHORT_LABELS_TH: Record<TopicId, string> = {
  sets: 'เซต',
  logic: 'ตรรกศาสตร์',
  'real-numbers': 'จำนวนจริง',
  'functions-quadratic': 'ฟังก์ชัน',
  'exp-log': 'เอกซ์โพ-ลอก',
  conics: 'ภาคตัดกรวย',
};

export function getDiagnosticQuestions(trackId: ExamTrackId): Question[] {
  const ids = DIAGNOSTIC_QUESTION_IDS[trackId] ?? DIAGNOSTIC_QUESTION_IDS['m4-all'];
  const resolved: Question[] = [];
  for (const id of ids) {
    const q = getQuestionById(id);
    if (q) resolved.push(q);
  }
  return resolved;
}

export interface EvaluateDiagnosticInput {
  trackId: ExamTrackId;
  facultyGoalId: string;
  questions: readonly Question[];
  answers: Record<string, string>;
  timeSpentSec: number;
  completedAt?: string;
}

/**
 * Calibrates a 6-question ม.4 diagnostic into a readiness score (20..96),
 * projected 14-day score improvement, chapter breakdown, and prioritized weakest topics.
 */
export function evaluateDiagnosticSession(
  input: EvaluateDiagnosticInput,
): DiagnosticResultSnapshot {
  const { trackId, facultyGoalId, questions, answers, timeSpentSec } = input;
  const totalQuestions = Math.max(1, questions.length);

  const byTopic = new Map<TopicId, { correct: number; total: number }>();
  const orderedTopics: TopicId[] = [];
  const wrongQuestionIds: string[] = [];

  let correctCount = 0;
  let weightedEarned = 0;
  let weightedTotal = 0;

  for (const q of questions) {
    if (!byTopic.has(q.topicId)) {
      byTopic.set(q.topicId, { correct: 0, total: 0 });
      orderedTopics.push(q.topicId);
    }
    const bucket = byTopic.get(q.topicId)!;
    bucket.total += 1;

    const topicWeight = q.difficulty === 'hard' ? 1.2 : q.difficulty === 'medium' ? 1.1 : 1.0;
    weightedTotal += topicWeight;

    const chosen = answers[q.id] ?? '';
    const isCorrect = Boolean(q.correctOptionId && chosen === q.correctOptionId);
    if (isCorrect) {
      correctCount += 1;
      bucket.correct += 1;
      weightedEarned += topicWeight;
    } else {
      wrongQuestionIds.push(q.id);
    }
  }

  const chapterScores: DiagnosticChapterScore[] = orderedTopics.map((topicId) => {
    const bucket = byTopic.get(topicId)!;
    const accuracyPct = Math.round((bucket.correct / bucket.total) * 100);
    return {
      topicId,
      correct: bucket.correct,
      total: bucket.total,
      accuracyPct,
    };
  });

  const ratio = weightedTotal > 0 ? weightedEarned / weightedTotal : 0;
  const rawScore = Math.round(22 + ratio * 74);
  const calibratedScore = Math.min(96, Math.max(22, rawScore));

  let projectedJumpMin: number;
  let projectedJumpMax: number;
  if (calibratedScore <= 40) {
    projectedJumpMin = 18;
    projectedJumpMax = 28;
  } else if (calibratedScore <= 65) {
    projectedJumpMin = 12;
    projectedJumpMax = 20;
  } else if (calibratedScore <= 82) {
    projectedJumpMin = 8;
    projectedJumpMax = 14;
  } else {
    projectedJumpMin = 4;
    projectedJumpMax = 8;
  }
  const maxHeadroom = Math.max(4, 100 - calibratedScore);
  projectedJumpMax = Math.min(projectedJumpMax, maxHeadroom);
  projectedJumpMin = Math.min(projectedJumpMin, projectedJumpMax);

  const sortedForPriority = [...chapterScores].sort((a, b) => {
    if (a.accuracyPct !== b.accuracyPct) return a.accuracyPct - b.accuracyPct;
    const aRoi = getTopicById(a.topicId)?.isHighRoi ? 1 : 0;
    const bRoi = getTopicById(b.topicId)?.isHighRoi ? 1 : 0;
    return bRoi - aRoi;
  });

  const failingTopics = sortedForPriority
    .filter((entry) => entry.accuracyPct < 100)
    .map((entry) => entry.topicId);
  const weakestTopicIds =
    failingTopics.length > 0
      ? failingTopics.slice(0, 3)
      : sortedForPriority.slice(0, 2).map((entry) => entry.topicId);

  return {
    completedAt: input.completedAt ?? new Date().toISOString(),
    trackId,
    facultyGoalId,
    correctCount,
    totalQuestions,
    calibratedScore,
    projectedJumpMin,
    projectedJumpMax,
    chapterScores,
    weakestTopicIds,
    wrongQuestionIds,
    timeSpentSec: Math.max(0, Math.round(timeSpentSec)),
    syncedToMistakes: false,
  };
}

export interface StudyPlanActionLink {
  labelTh: string;
  to: string;
  variant: 'primary' | 'secondary';
}

export interface StudyPlanPhase {
  phaseNumber: number;
  daysLabelTh: string;
  titleTh: string;
  focusTopicId: TopicId;
  focusTopicTitleTh: string;
  summaryTh: string;
  estimatedGainTh: string;
  actions: StudyPlanActionLink[];
}

/**
 * Generates a personalized 4-phase 14-Day ม.4 Study Plan linked directly into
 * the lessons, interactive SVG labs, formula sheet, targeted practice, and mock exams.
 */
export function buildFourteenDayPlan(snapshot: DiagnosticResultSnapshot): StudyPlanPhase[] {
  const orderedFallback: TopicId[] =
    snapshot.trackId === 'm4-term1'
      ? ['real-numbers', 'logic', 'sets']
      : snapshot.trackId === 'm4-term2'
        ? ['functions-quadratic', 'exp-log', 'conics']
        : ['real-numbers', 'functions-quadratic', 'exp-log', 'logic', 'sets', 'conics'];

  const prioritized = Array.from(
    new Set<TopicId>([...snapshot.weakestTopicIds, ...orderedFallback]),
  );

  const primaryWeakId = prioritized[0];
  const secondaryWeakId = prioritized[1] ?? prioritized[0];
  const thirdFocusId = prioritized[2] ?? secondaryWeakId;

  const primaryTopic = getTopicById(primaryWeakId);
  const secondaryTopic = getTopicById(secondaryWeakId);
  const thirdTopic = getTopicById(thirdFocusId);

  const primaryNote = getNotesByTopic(primaryWeakId)[0];
  const secondaryNote = getNotesByTopic(secondaryWeakId)[0];
  const thirdNote = getNotesByTopic(thirdFocusId)[0];

  const primaryTitle = primaryTopic?.titleTh ?? TOPIC_SHORT_LABELS_TH[primaryWeakId];
  const secondaryTitle = secondaryTopic?.titleTh ?? TOPIC_SHORT_LABELS_TH[secondaryWeakId];
  const thirdTitle = thirdTopic?.titleTh ?? TOPIC_SHORT_LABELS_TH[thirdFocusId];

  const phase1Actions: StudyPlanActionLink[] = [];
  if (primaryNote) {
    phase1Actions.push({
      labelTh: 'เข้าบทเรียนพร้อมภาพและทดลอง',
      to: buildNotePath(primaryWeakId, primaryNote.id),
      variant: 'primary',
    });
  }
  if (primaryTopic?.featuredLabId) {
    phase1Actions.push({
      labelTh: 'เปิดห้องทดลองกราฟ',
      to: buildLabPath(primaryTopic.featuredLabId),
      variant: 'secondary',
    });
  }

  const phase2Actions: StudyPlanActionLink[] = [];
  if (secondaryNote) {
    phase2Actions.push({
      labelTh: 'ทบทวนบทเรียนหัวข้อนี้',
      to: buildNotePath(secondaryWeakId, secondaryNote.id),
      variant: 'primary',
    });
  }
  phase2Actions.push({
    labelTh: 'ฝึกทำโจทย์แยกบทพร้อมเฉลย',
    to: buildPracticePath({ topic: secondaryWeakId }),
    variant: 'secondary',
  });

  const phase3Actions: StudyPlanActionLink[] = [
    {
      labelTh: 'ทบทวนรวมสูตร ม.4 บทนี้',
      to: buildFormulasPath({ topic: thirdFocusId }),
      variant: 'primary',
    },
    {
      labelTh: 'จัดชุดฝึกปิดจุดอ่อนอัตโนมัติ',
      to: buildTargetTestPath({ mode: 'weak', topic: primaryWeakId }),
      variant: 'secondary',
    },
  ];
  if (thirdNote && phase3Actions.length < 3) {
    phase3Actions.push({
      labelTh: 'อ่านสรุปบทเสริม',
      to: buildNotePath(thirdFocusId, thirdNote.id),
      variant: 'secondary',
    });
  }

  const phase4Actions: StudyPlanActionLink[] = [
    {
      labelTh: 'ลงสนามจำลองสอบจับเวลา ม.4',
      to: ROUTES.MOCK,
      variant: 'primary',
    },
    {
      labelTh: 'ทบทวนข้อที่เคยทำผิดให้ครบ',
      to: ROUTES.MISTAKES,
      variant: 'secondary',
    },
  ];

  return [
    {
      phaseNumber: 1,
      daysLabelTh: 'วันที่ 1–4',
      titleTh: `เริ่มอุดพื้นฐานด่วนที่สุด: ${primaryTitle}`,
      focusTopicId: primaryWeakId,
      focusTopicTitleTh: primaryTitle,
      summaryTh:
        'เริ่มจากดูภาพเคลื่อนไหวอธิบายที่มาและลองปรับค่าจริงในห้องทดลอง เพื่อทำความเข้าใจจุดที่ยังสับสนให้กระจ่างก่อนลุยโจทย์',
      estimatedGainTh: '+6 ถึง +10 คะแนน',
      actions: phase1Actions,
    },
    {
      phaseNumber: 2,
      daysLabelTh: 'วันที่ 5–8',
      titleTh: `เสริมความแม่นยำบทสำคัญ: ${secondaryTitle}`,
      focusTopicId: secondaryWeakId,
      focusTopicTitleTh: secondaryTitle,
      summaryTh:
        'ฝึกโจทย์ทั้งปรนัยและเติมคำตอบพร้อมดูเฉลยทีละขั้นและทางลัดคิดไว จนทำได้แม่นยำเกิน 80%',
      estimatedGainTh: '+5 ถึง +8 คะแนน',
      actions: phase2Actions,
    },
    {
      phaseNumber: 3,
      daysLabelTh: 'วันที่ 9–11',
      titleTh: `เก็บสูตรและนิยามหลัก: ${thirdTitle}`,
      focusTopicId: thirdFocusId,
      focusTopicTitleTh: thirdTitle,
      summaryTh:
        'ปักหมุดสูตรหลัก ม.4 ที่ใช้บ่อยในห้องสอบ แล้วจัดชุดฝึกเฉพาะบทเพื่อเปลี่ยนบทที่ยังไม่มั่นใจให้กลายเป็นจุดแข็ง',
      estimatedGainTh: '+4 ถึง +6 คะแนน',
      actions: phase3Actions.slice(0, 2),
    },
    {
      phaseNumber: 4,
      daysLabelTh: 'วันที่ 12–14',
      titleTh: 'ซ้อมจำลองสอบ ม.4 จับเวลาจริงและเก็บข้อพลาด',
      focusTopicId: primaryWeakId,
      focusTopicTitleTh: 'จำลองสอบรวม ม.4',
      summaryTh:
        'ซ้อมจับเวลาเหมือนสอบกลางภาค/ปลายภาคจริง แล้วกลับมาแก้โจทย์ในสมุดข้อผิดพลาดให้เรียบร้อยก่อนวันสอบ',
      estimatedGainTh: 'มั่นใจพร้อมเข้าห้องสอบ',
      actions: phase4Actions,
    },
  ];
}
