import type { Question, TopicId } from '../../types';
import { ALL_QUESTIONS, matchesExamTrack } from '../../data/curriculum';

export interface MockPresetDefinition {
  id: 'm4-full' | 'm4-term1' | 'm4-term2' | 'mini-mock' | 'custom';
  titleTh: string;
  subtitleTh: string;
  descriptionTh: string;
  mcqCount: number;
  numericCount: number;
  durationSec: number;
  maxScore: number;
}

export const MOCK_PRESETS: readonly MockPresetDefinition[] = [
  {
    id: 'm4-full',
    titleTh: 'จำลองสอบรวมทั้งปี ม.4 (ครบ 6 บท)',
    subtitleTh: '24 ข้อ · 60 นาที · 80 คะแนน',
    descriptionTh:
      'ครอบคลุมครบทั้ง 6 บท ม.4 (เซต ตรรกศาสตร์ จำนวนจริง ฟังก์ชัน เอกซ์โพ-ลอก และภาคตัดกรวย): ปรนัย 20 ข้อ + เติมคำตอบ 4 ข้อ',
    mcqCount: 20,
    numericCount: 4,
    durationSec: 60 * 60,
    maxScore: 80,
  },
  {
    id: 'm4-term1',
    titleTh: 'จำลองสอบ ม.4 เทอม 1 (กลางภาค–ปลายภาค)',
    subtitleTh: '15 ข้อ · 45 นาที · 51 คะแนน',
    descriptionTh:
      'เน้นครบ 3 บท ม.4 เทอม 1 ได้แก่ เซต ตรรกศาสตร์ และจำนวนจริง (อสมการพหุนามและค่าสัมบูรณ์): ปรนัย 12 ข้อ + เติมคำตอบ 3 ข้อ',
    mcqCount: 12,
    numericCount: 3,
    durationSec: 45 * 60,
    maxScore: 51,
  },
  {
    id: 'm4-term2',
    titleTh: 'จำลองสอบ ม.4 เทอม 2 (กลางภาค–ปลายภาค)',
    subtitleTh: '15 ข้อ · 45 นาที · 51 คะแนน',
    descriptionTh:
      'เน้นครบ 3 บท ม.4 เทอม 2 ได้แก่ ความสัมพันธ์และฟังก์ชัน เอกซ์โพเนนเชียล-ลอการิทึม และภาคตัดกรวย: ปรนัย 12 ข้อ + เติมคำตอบ 3 ข้อ',
    mcqCount: 12,
    numericCount: 3,
    durationSec: 45 * 60,
    maxScore: 51,
  },
  {
    id: 'mini-mock',
    titleTh: 'สอบย่อยจับเวลาสั้น (Mini Quiz)',
    subtitleTh: '10 ข้อ · 25 นาที · 34 คะแนน',
    descriptionTh:
      'ชุดฝึกสปีดกระชับรวมทุกบท ม.4: ปรนัย 8 ข้อ (×3 คะแนน) + เติมคำตอบ 2 ข้อ (×5 คะแนน)',
    mcqCount: 8,
    numericCount: 2,
    durationSec: 25 * 60,
    maxScore: 34,
  },
  {
    id: 'custom',
    titleTh: 'จำลองสอบกำหนดเอง',
    subtitleTh: 'กำหนดจำนวนข้อและเวลาเอง',
    descriptionTh: 'เลือกจำนวนข้อและเวลาสอบที่ต้องการ เพื่อฝึกสปีดหรือซ้อมสอบก่อนสอบจริงที่โรงเรียน',
    mcqCount: 8,
    numericCount: 2,
    durationSec: 25 * 60,
    maxScore: 34,
  },
] as const;

function pickBalancedByTopic(pool: readonly Question[], count: number): Question[] {
  const topics = Array.from(new Set(pool.map((q) => q.topicId)));
  const buckets = new Map<TopicId, Question[]>();
  for (const tid of topics) {
    buckets.set(
      tid,
      pool.filter((q) => q.topicId === tid),
    );
  }

  const chosen: Question[] = [];
  let round = 0;
  while (chosen.length < count) {
    let added = false;
    for (const tid of topics) {
      const list = buckets.get(tid) ?? [];
      if (round < list.length && chosen.length < count) {
        chosen.push(list[round]);
        added = true;
      }
    }
    if (!added) break;
    round += 1;
  }
  return chosen;
}

/** Assembles zero-duplicate question IDs matching a ม.4 Mock Exam preset blueprint. */
export function assembleMockQuestions(
  presetId: MockPresetDefinition['id'],
  customCount = 10,
): Question[] {
  if (presetId === 'm4-term1') {
    const pool = ALL_QUESTIONS.filter((q) => matchesExamTrack(q.examTrack, 'm4-term1'));
    const mcqs = pickBalancedByTopic(pool.filter((q) => q.type === 'mcq5'), 12);
    const nums = pickBalancedByTopic(pool.filter((q) => q.type === 'numeric_fill'), 3);
    return [...mcqs, ...nums];
  }

  if (presetId === 'm4-term2') {
    const pool = ALL_QUESTIONS.filter((q) => matchesExamTrack(q.examTrack, 'm4-term2'));
    const mcqs = pickBalancedByTopic(pool.filter((q) => q.type === 'mcq5'), 12);
    const nums = pickBalancedByTopic(pool.filter((q) => q.type === 'numeric_fill'), 3);
    return [...mcqs, ...nums];
  }

  if (presetId === 'm4-full') {
    const mcqs = pickBalancedByTopic(ALL_QUESTIONS.filter((q) => q.type === 'mcq5'), 20);
    const nums = pickBalancedByTopic(ALL_QUESTIONS.filter((q) => q.type === 'numeric_fill'), 4);
    return [...mcqs, ...nums];
  }

  if (presetId === 'mini-mock') {
    const mcqs = pickBalancedByTopic(ALL_QUESTIONS.filter((q) => q.type === 'mcq5'), 8);
    const nums = pickBalancedByTopic(ALL_QUESTIONS.filter((q) => q.type === 'numeric_fill'), 2);
    return [...mcqs, ...nums];
  }

  const clampedTotal = Math.max(5, Math.min(30, Math.round(customCount)));
  const numTarget = Math.min(12, Math.max(1, Math.round(clampedTotal * 0.2)));
  const mcqTarget = clampedTotal - numTarget;
  const mcqs = pickBalancedByTopic(ALL_QUESTIONS.filter((q) => q.type === 'mcq5'), mcqTarget);
  const nums = pickBalancedByTopic(ALL_QUESTIONS.filter((q) => q.type === 'numeric_fill'), numTarget);
  return [...mcqs, ...nums];
}

export function formatMockTimer(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
