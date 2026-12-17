import type { ExamTrackFilter, ExamTrackId, Topic, TopicId } from '../../types';

/** All 6 official IPST B.E. 2560 Grade 10 (ม.4) chapters across Term 1 and Term 2. */
export const TOPICS: readonly Topic[] = [
  {
    id: 'sets',
    strandId: 'term-1',
    order: 1,
    titleTh: 'เซต',
    titleEn: 'Sets & Venn Diagrams',
    gradeLevel: 'ม.4',
    examTrack: 'term1',
    aLevelWeightText: 'บทที่ 1 เทอม 1 · พื้นฐาน + เพิ่มเติม',
    aLevelAvgQuestions: 3,
    isHighRoi: true,
    descriptionTh:
      'ทำความเข้าใจการเขียนเซต สับเซต พาวเวอร์เซต แผนภาพเวนน์ กฎเดอมอร์แกน และโจทย์จำนวนสมาชิกแบบเห็นภาพชัดเจน',
    featuredLabId: 'lab-sets',
    subtopicIds: ['sets-operations', 'sets-venn-demorgan', 'sets-cardinality-problems'],
  },
  {
    id: 'logic',
    strandId: 'term-1',
    order: 2,
    titleTh: 'ตรรกศาสตร์',
    titleEn: 'Propositional Logic & Quantifiers',
    gradeLevel: 'ม.4',
    examTrack: 'term1',
    aLevelWeightText: 'บทที่ 2 เทอม 1 · พื้นฐาน + เพิ่มเติม',
    aLevelAvgQuestions: 3,
    isHighRoi: true,
    descriptionTh:
      'ประพจน์ ตัวเชื่อมค่าความจริง รูปแบบที่สมมูลกัน สัจนิรันดร์ การอ้างเหตุผล และตัวบ่งปริมาณ $\\forall, \\exists$ พร้อมนิเสธประโยคเปิด',
    featuredLabId: 'lab-logic',
    subtopicIds: ['logic-propositions-tables', 'logic-equivalence-tautology', 'logic-quantifiers'],
  },
  {
    id: 'real-numbers',
    strandId: 'term-1',
    order: 3,
    titleTh: 'จำนวนจริง',
    titleEn: 'Real Numbers, Inequalities & Absolute Value',
    gradeLevel: 'ม.4',
    examTrack: 'term1',
    aLevelWeightText: 'บทที่ 3 เทอม 1 · หัวใจพีชคณิต ม.ปลาย',
    aLevelAvgQuestions: 4,
    isHighRoi: true,
    descriptionTh:
      'สมบัติจำนวนจริง ทฤษฎีบทเศษเหลือและหารสังเคราะห์ แก้อสมการพหุนาม-เศษส่วนด้วยเส้นจำนวน และอสมการค่าสัมบูรณ์ $|x - a| < r$',
    featuredLabId: 'lab-real-numbers',
    subtopicIds: ['real-polynomial-factoring', 'real-inequalities-sign-chart', 'real-absolute-value'],
  },
  {
    id: 'functions-quadratic',
    strandId: 'term-2',
    order: 4,
    titleTh: 'ความสัมพันธ์และฟังก์ชัน',
    titleEn: 'Relations, Quadratic Graphs & Functions',
    gradeLevel: 'ม.4',
    examTrack: 'term2',
    aLevelWeightText: 'บทที่ 4 เทอม 2 · พื้นฐาน + เพิ่มเติม',
    aLevelAvgQuestions: 4,
    isHighRoi: true,
    descriptionTh:
      'โดเมน-เรนจ์ รูปจุดยอดพาราโบลาและการวิเคราะห์ดิสคริมิแนนต์ ฟังก์ชัน 1-1 อินเวอร์ส ฟังก์ชันประกอบ และโจทย์ค่าสูงสุด-ต่ำสุด',
    featuredLabId: 'lab-quadratic',
    subtopicIds: [
      'quadratic-vertex-form',
      'quadratic-discriminant-roots',
      'quadratic-domain-range-apps',
    ],
  },
  {
    id: 'exp-log',
    strandId: 'term-2',
    order: 5,
    titleTh: 'ฟังก์ชันเอกซ์โพเนนเชียลและลอการิทึม',
    titleEn: 'Exponential & Logarithmic Functions',
    gradeLevel: 'ม.4',
    examTrack: 'term2',
    aLevelWeightText: 'บทที่ 5 เทอม 2 · เพิ่มเติม ม.4',
    aLevelAvgQuestions: 3,
    isHighRoi: true,
    descriptionTh:
      'เลขยกกำลังและกราฟ $y = a^x$ สมบัติลอการิทึมและกราฟ $y = \\log_a x$ ที่สะท้อนข้ามแกน $y=x$ พร้อมเทคนิคแก้สมการและอสมการ',
    featuredLabId: 'lab-exp-log',
    subtopicIds: ['exp-powers-graphs', 'log-properties-graphs', 'exp-log-equations-inequalities'],
  },
  {
    id: 'conics',
    strandId: 'term-2',
    order: 6,
    titleTh: 'เรขาคณิตวิเคราะห์และภาคตัดกรวย',
    titleEn: 'Analytic Geometry & Conic Sections',
    gradeLevel: 'ม.4',
    examTrack: 'term2',
    aLevelWeightText: 'บทที่ 6 เทอม 2 · เพิ่มเติม ม.4',
    aLevelAvgQuestions: 3,
    isHighRoi: false,
    descriptionTh:
      'ระยะห่างจุดกับเส้นตรง สมการวงกลม วงรี ($a \\ge b$) ไฮเพอร์โบลาพร้อมเส้นกำกับ พาราโบลา ($4c$) และสมบัติโฟกัสแบบเห็นภาพ',
    featuredLabId: 'lab-conics',
    subtopicIds: ['analytic-line-circle', 'ellipse-hyperbola', 'conic-parabola-focal'],
  },
] as const;

export function matchesExamTrack(itemTrack: ExamTrackFilter, activeTrack: ExamTrackId): boolean {
  if (activeTrack === 'm4-all') return true;
  if (itemTrack === 'both') return true;
  if (activeTrack === 'm4-term1') return itemTrack === 'term1';
  return itemTrack === 'term2';
}

export function getTopicsForTrack(activeTrack: ExamTrackId): Topic[] {
  return TOPICS.filter((topic) => matchesExamTrack(topic.examTrack, activeTrack));
}

export function getTopicById(topicId: string): Topic | undefined {
  return TOPICS.find((topic) => topic.id === (topicId as TopicId));
}
