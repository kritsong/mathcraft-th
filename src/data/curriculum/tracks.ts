import type { ExamTrack, ExamTrackId, Strand, StrandId } from '../../types';

/** Official IPST B.E. 2560 ม.4 curriculum scopes (ทั้งปี / เทอม 1 / เทอม 2). */
export const EXAM_TRACKS: readonly ExamTrack[] = [
  {
    id: 'm4-all',
    code: 'ม.4',
    shortTitleTh: 'ม.4 ทั้งปี (6 บท)',
    titleTh: 'คณิตศาสตร์ ม.4 ครบทั้งปี (เทอม 1 + เทอม 2)',
    titleEn: 'Grade 10 (M.4) Complete Mathematics',
    curriculumBasisTh: 'หลักสูตร สสวท. พ.ศ. 2560 · คณิตศาสตร์พื้นฐาน + เพิ่มเติม ม.4',
    descriptionTh:
      'ครบทั้ง 6 บทหลักของ ม.4 ตั้งแต่เซต ตรรกศาสตร์ จำนวนจริง ความสัมพันธ์และฟังก์ชัน เอกซ์โพเนนเชียล-ลอการิทึม ไปจนถึงเรขาคณิตวิเคราะห์และภาคตัดกรวย',
    durationMin: 60,
    totalQuestions: 24,
    maxScore: 100,
    mcqCount: 20,
    mcqPointsPerQuestion: 4,
    numericCount: 4,
    numericPointsPerQuestion: 5,
    strandIds: ['term-1', 'term-2'],
    topicIds: ['sets', 'logic', 'real-numbers', 'functions-quadratic', 'exp-log', 'conics'],
  },
  {
    id: 'm4-term1',
    code: 'เทอม 1',
    shortTitleTh: 'ม.4 เทอม 1 (3 บท)',
    titleTh: 'คณิตศาสตร์ ม.4 เทอม 1 (เซต · ตรรกศาสตร์ · จำนวนจริง)',
    titleEn: 'Grade 10 (M.4) Semester 1 Mathematics',
    curriculumBasisTh: 'หลักสูตร สสวท. พ.ศ. 2560 · ม.4 ภาคเรียนที่ 1',
    descriptionTh:
      'ปูรากฐานคณิต ม.ปลาย ที่ใช้ต่อยอดทุกบทใน ม.5–ม.6 ได้แก่ เซต ตรรกศาสตร์ และการแก้อสมการพหุนาม-ค่าสัมบูรณ์ในระบบจำนวนจริง',
    durationMin: 45,
    totalQuestions: 15,
    maxScore: 60,
    mcqCount: 12,
    mcqPointsPerQuestion: 3.75,
    numericCount: 3,
    numericPointsPerQuestion: 5,
    strandIds: ['term-1'],
    topicIds: ['sets', 'logic', 'real-numbers'],
  },
  {
    id: 'm4-term2',
    code: 'เทอม 2',
    shortTitleTh: 'ม.4 เทอม 2 (3 บท)',
    titleTh: 'คณิตศาสตร์ ม.4 เทอม 2 (ฟังก์ชัน · เอกซ์โพ-ลอก · ภาคตัดกรวย)',
    titleEn: 'Grade 10 (M.4) Semester 2 Mathematics',
    curriculumBasisTh: 'หลักสูตร สสวท. พ.ศ. 2560 · ม.4 ภาคเรียนที่ 2',
    descriptionTh:
      'เน้นการมองกราฟและความสัมพันธ์เชิงเรขาคณิต ครบทั้งความสัมพันธ์และฟังก์ชัน ฟังก์ชันเอกซ์โพเนนเชียล-ลอการิทึม และเรขาคณิตวิเคราะห์กับภาคตัดกรวย',
    durationMin: 45,
    totalQuestions: 15,
    maxScore: 60,
    mcqCount: 12,
    mcqPointsPerQuestion: 3.75,
    numericCount: 3,
    numericPointsPerQuestion: 5,
    strandIds: ['term-2'],
    topicIds: ['functions-quadratic', 'exp-log', 'conics'],
  },
] as const;

/** Two clean semester groups organizing all 6 official IPST 2560 ม.4 chapters. */
export const STRANDS: readonly Strand[] = [
  {
    id: 'term-1',
    order: 1,
    titleTh: 'ม.4 เทอม 1 · รากฐานเซต ตรรกศาสตร์ และจำนวนจริง',
    shortTitleTh: 'ม.4 เทอม 1',
    titleEn: 'Semester 1: Sets, Logic & Real Numbers',
    examTrack: 'term1',
    aLevelMath1WeightTh: '3 บทหลัก · กลางภาค–ปลายภาค เทอม 1',
    topicIds: ['sets', 'logic', 'real-numbers'],
  },
  {
    id: 'term-2',
    order: 2,
    titleTh: 'ม.4 เทอม 2 · ฟังก์ชัน เอกซ์โพ-ลอก และภาคตัดกรวย',
    shortTitleTh: 'ม.4 เทอม 2',
    titleEn: 'Semester 2: Functions, Exp-Log & Conics',
    examTrack: 'term2',
    aLevelMath1WeightTh: '3 บทหลัก · กลางภาค–ปลายภาค เทอม 2',
    topicIds: ['functions-quadratic', 'exp-log', 'conics'],
  },
] as const;

export function getExamTrackById(trackId: ExamTrackId): ExamTrack {
  return EXAM_TRACKS.find((t) => t.id === trackId) ?? EXAM_TRACKS[0];
}

export function getStrandById(strandId: StrandId): Strand | undefined {
  return STRANDS.find((s) => s.id === strandId);
}
