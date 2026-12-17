import type { FormulaCard } from '../../types';
import { SETS_NOTES } from './notes/sets';
import { LOGIC_NOTES } from './notes/logic';
import { REAL_NUMBERS_NOTES } from './notes/realNumbers';
import { FUNCTIONS_QUADRATIC_NOTES } from './notes/functionsQuadratic';
import { EXP_LOG_NOTES } from './notes/expLog';
import { CONICS_NOTES } from './notes/conics';

/** Supplemental high-frequency ม.4 formulas rounding out the Printable Formula Reference Sheet. */
const SUPPLEMENTAL_FORMULAS: readonly FormulaCard[] = [
  {
    id: 'sets-min-max-inter',
    topicId: 'sets',
    subtopicId: 'sets-cardinality-problems',
    examTrack: 'term1',
    titleTh: 'ขอบเขตค่าต่ำสุด-สูงสุดของ $n(A \\cap B)$',
    latex: '\\begin{gathered} \\max\\{0,\\; n(A)+n(B)-n(\\mathcal{U})\\} \\\\[4pt] \\le n(A \\cap B) \\le \\min\\{n(A), n(B)\\} \\end{gathered}',
    variablesTh: [
      '$n(\\mathcal{U})$ คือจำนวนสมาชิกในเอกภพสัมพัทธ์',
      'ใช้แก้โจทย์ถาม "อย่างน้อยที่สุด / มากที่สุดกี่คน"',
    ],
    relatedLabId: 'lab-sets',
    relatedLabPresetId: 'tcas68-q29',
    keywords: ['เซต', 'ค่าสูงสุด', 'ค่าต่ำสุด', 'intersection'],
  },
  {
    id: 'quad-always-positive',
    topicId: 'functions-quadratic',
    subtopicId: 'quadratic-discriminant-roots',
    examTrack: 'term2',
    titleTh: 'เงื่อนไขพหุนามกำลังสองเป็นบวกเสมอทุกจำนวนจริง $x$',
    latex: '\\begin{gathered} ax^2 + bx + c > 0\\;(\\forall x \\in \\mathbb{R}) \\\\[4pt] \\iff a > 0 \\text{ และ } b^2 - 4ac < 0 \\end{gathered}',
    variablesTh: [
      'กราฟหงายขึ้น ($a > 0$) และไม่ตัดแกน $x$ ($\\Delta < 0$)',
      'หาก $a$ เป็นตัวแปรพารามิเตอร์ ต้องตรวจสอบกรณี $a = 0$ แยกเสมอ',
    ],
    relatedLabId: 'lab-quadratic',
    relatedLabPresetId: 'no-real-roots',
    keywords: ['อสมการกำลังสอง', 'เป็นบวกเสมอ', 'ดิสคริมิแนนต์', 'quadratic'],
  },
  {
    id: 'conics-circle-general',
    topicId: 'conics',
    subtopicId: 'analytic-line-circle',
    examTrack: 'term2',
    titleTh: 'จุดศูนย์กลางและรัศมีวงกลมจากรูปทั่วไป',
    latex: '\\begin{gathered} x^2 + y^2 + Dx + Ey + F = 0 \\\\[4pt] (h, k) = \\left(-\\frac{D}{2}, -\\frac{E}{2}\\right) \\\\[4pt] r = \\frac{1}{2}\\sqrt{D^2 + E^2 - 4F} \\end{gathered}',
    variablesTh: [
      'ใช้ได้เมื่อสัมประสิทธิ์หน้า $x^2$ และ $y^2$ เท่ากับ $1$ เท่านั้น',
    ],
    conditionTh: '$D^2 + E^2 - 4F > 0$',
    relatedLabId: 'lab-conics',
    relatedLabPresetId: 'ellipse-circle',
    keywords: ['วงกลม', 'รัศมี', 'จุดศูนย์กลาง', 'circle'],
  },
];

const TOPIC_SORT_ORDER: Record<FormulaCard['topicId'], number> = {
  sets: 1,
  logic: 2,
  'real-numbers': 3,
  'functions-quadratic': 4,
  'exp-log': 5,
  conics: 6,
};

const NOTE_FORMULAS: FormulaCard[] = [
  ...SETS_NOTES,
  ...LOGIC_NOTES,
  ...REAL_NUMBERS_NOTES,
  ...FUNCTIONS_QUADRATIC_NOTES,
  ...EXP_LOG_NOTES,
  ...CONICS_NOTES,
].flatMap((note) => note.formulaCards);

/** Complete consolidated ม.4 Formula Reference Sheet grouped in Term 1 -> Term 2 order. */
export const ALL_FORMULAS: readonly FormulaCard[] = [...NOTE_FORMULAS, ...SUPPLEMENTAL_FORMULAS].sort(
  (a, b) => TOPIC_SORT_ORDER[a.topicId] - TOPIC_SORT_ORDER[b.topicId],
);
