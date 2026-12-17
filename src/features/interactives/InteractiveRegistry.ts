import type { ComponentType } from 'react';
import type { InteractiveLabProps, LabDefinition, LabId, TopicId } from '../../types';
import { LAB_PRESETS_BY_ID } from './labs/labMath';
import { SetsVennLab } from './labs/SetsVennLab';
import { LogicLab } from './labs/LogicLab';
import { RealNumbersLab } from './labs/RealNumbersLab';
import { QuadraticLab } from './labs/QuadraticLab';
import { ExpLogLab } from './labs/ExpLogLab';
import { ConicsLab } from './labs/ConicsLab';

/**
 * Authoritative catalog of all 6 flagship SVG mathematical labs for Thailand Grade 10
 * (ม.4 IPST B.E. 2560), ordered across Semester 1 (term1) and Semester 2 (term2).
 */
export const LAB_CATALOG: LabDefinition[] = [
  {
    id: 'lab-sets',
    slug: 'sets',
    topicId: 'sets',
    examTrack: 'term1',
    gradeLevel: 'ม.4',
    titleTh: 'ห้องทดลองเซตและแผนภาพเวนน์',
    titleEn: 'Interactive Venn Diagram & Set Operations',
    shortDescriptionTh:
      'พิมพ์นิพจน์เซตหรือคลิกแรเงาแต่ละบริเวณย่อยในแผนภาพเวนน์ 2–3 เซต พร้อมตรวจกฎเดอมอร์แกนและสูตรการนับ',
    highlightsTh: [
      'รองรับแผนภาพเวนน์ 2 เซต (4 บริเวณ) และ 3 เซต (8 บริเวณ) คลิกแรเงาได้ทุกช่อง',
      'ตัวแปลงนิพจน์เซตแบบเรียลไทม์ (∪, ∩, -, ′, △) พร้อมตรวจสอบกฎเดอมอร์แกน',
      'แก้ไขจำนวนสมาชิกแต่ละบริเวณและตรวจสูตร Inclusion-Exclusion ทันที',
    ],
    presets: LAB_PRESETS_BY_ID['lab-sets'],
    keywords: [
      'เซต',
      'เวนน์',
      'แผนภาพเวนน์',
      'เดอมอร์แกน',
      'ยูเนียน',
      'อินเตอร์เซกชัน',
      'คอมพลีเมนต์',
      'venn',
      'sets',
      'demorgan',
      'inclusion-exclusion',
    ],
  },
  {
    id: 'lab-logic',
    slug: 'logic',
    topicId: 'logic',
    examTrack: 'term1',
    gradeLevel: 'ม.4',
    titleTh: 'ห้องทดลองตรรกศาสตร์ สมมูล และตัวบ่งปริมาณ',
    titleEn: 'Propositional Logic, Equivalence & Quantifiers Lab',
    shortDescriptionTh:
      'สลับค่าความจริง p และ q บนแผนภาพการไหลของสัญญาณ พร้อมตารางค่าความจริง ตรวจสมมูล สัจนิรันดร์ และตัวบ่งปริมาณ ∀x, ∃x',
    highlightsTh: [
      'คลิกสลับค่าความจริง p, q บนแผนภาพสัญญาณเพื่อดูเส้นทางจริง (T) และเท็จ (F) แบบสดๆ',
      'ตรวจสมมูลสำคัญ ม.4 เช่น p → q ≡ ~p ∨ q, กฎเดอมอร์แกน และแย้งสลับที่พร้อมตารางครบ 4 กรณี',
      'โหมดตัวบ่งปริมาณ ∀x, ∃x บนเอกภพสัมพัทธ์ U = {-2, -1, 0, 1, 2} พร้อมตัวอย่างค้านและนิเสธ',
    ],
    presets: LAB_PRESETS_BY_ID['lab-logic'],
    keywords: [
      'ตรรกศาสตร์',
      'ประพจน์',
      'สมมูล',
      'สัจนิรันดร์',
      'ตารางค่าความจริง',
      'ตัวบ่งปริมาณ',
      'นิเสธ',
      'แย้งสลับที่',
      'logic',
      'truth table',
      'equivalence',
      'tautology',
      'quantifier',
    ],
  },
  {
    id: 'lab-real-numbers',
    slug: 'real-numbers',
    topicId: 'real-numbers',
    examTrack: 'term1',
    gradeLevel: 'ม.4',
    titleTh: 'ห้องทดลองจำนวนจริง: เส้นจำนวนอสมการและค่าสัมบูรณ์',
    titleEn: 'Real Numbers, Sign Chart & Absolute Value Lab',
    shortDescriptionTh:
      'ปรับจุดวิกฤตและเครื่องหมายอสมการเพื่อดูช่วงเครื่องหมาย + / − บนเส้นจำนวน รากกำลังคู่ที่ไม่สลับเครื่องหมาย และระยะห่าง |x - a|',
    highlightsTh: [
      'วาดเส้นจำนวนพร้อมโค้งเครื่องหมาย + / − จุดโปร่ง-จุดทึบ และเซตคำตอบแบบช่วง KaTeX ทันที',
      'สลับรากกำลังคู่ (x - r₂)² เพื่อเห็นเหตุผลที่เครื่องหมายไม่สลับและกรณีจุดคำตอบเดี่ยว',
      'โหมดค่าสัมบูรณ์ |x - a| แสดงจุดกึ่งกลาง รัศมีระยะห่าง r และจุดทดสอบ x₀ แบบโต้ตอบ',
    ],
    presets: LAB_PRESETS_BY_ID['lab-real-numbers'],
    keywords: [
      'จำนวนจริง',
      'อสมการ',
      'เส้นจำนวน',
      'จุดวิกฤต',
      'ค่าสัมบูรณ์',
      'ช่วงคำตอบ',
      'พหุนาม',
      'real numbers',
      'inequality',
      'sign chart',
      'number line',
      'absolute value',
    ],
  },
  {
    id: 'lab-quadratic',
    slug: 'quadratic',
    topicId: 'functions-quadratic',
    examTrack: 'term2',
    gradeLevel: 'ม.4',
    titleTh: 'ห้องทดลองฟังก์ชันกำลังสองและพาราโบลา',
    titleEn: 'Quadratic & Parabola Explorer',
    shortDescriptionTh:
      'ปรับค่าสัมประสิทธิ์และลากจุดยอดพาราโบลาบนกราฟเพื่อเห็นความเชื่อมโยงระหว่างรูปแบบมาตรฐาน รูปจุดยอด ดิสคริมิแนนต์ และรากสมการ',
    highlightsTh: [
      'สลับและซิงก์รูปแบบมาตรฐาน ax² + bx + c กับรูปแบบจุดยอด a(x - h)² + k ทันที',
      'ลากจุดยอดบนกราฟพร้อมแกนสมมาตร จุดตัดแกน x และจุดสำรวจพิกัด f(x)',
      'วิเคราะห์ดิสคริมิแนนต์ Δ รากจริง รากเชิงซ้อน และกรณีลดรูป a = 0',
    ],
    presets: LAB_PRESETS_BY_ID['lab-quadratic'],
    keywords: [
      'ความสัมพันธ์และฟังก์ชัน',
      'ฟังก์ชันกำลังสอง',
      'พาราโบลา',
      'จุดยอด',
      'ดิสคริมิแนนต์',
      'สมการกำลังสอง',
      'quadratic',
      'parabola',
      'vertex',
      'discriminant',
    ],
  },
  {
    id: 'lab-exp-log',
    slug: 'exp-log',
    topicId: 'exp-log',
    examTrack: 'term2',
    gradeLevel: 'ม.4',
    titleTh: 'ห้องทดลองฟังก์ชันเอกซ์โพเนนเชียลและลอการิทึม',
    titleEn: 'Exponential & Logarithmic Inverse Reflection Lab',
    shortDescriptionTh:
      'สำรวจกราฟอินเวอร์ส y = aˣ และ y = logₐ x บนระนาบสัดส่วน 1:1 พร้อมการสะท้อนจุด P(t, aᵗ) ข้ามเส้นตรง y = x และเส้นกำกับ',
    highlightsTh: [
      'ปรับฐาน a (ข้าม a = 1 อัตโนมัติ) เพื่อเปรียบเทียบฟังก์ชันเพิ่ม (a > 1) กับฟังก์ชันลด (0 < a < 1)',
      'แสดงจุดคงที่ (0, 1), (1, 0), เส้นกำกับ y = 0, x = 0 และเส้นสะท้อน y = x มุม 45° แท้จริง',
      'เลื่อนจุดสำรวจ t เพื่อเห็นจุด P(t, aᵗ) สะท้อนตั้งฉากข้ามแกน y = x เป็น P′(aᵗ, t)',
    ],
    presets: LAB_PRESETS_BY_ID['lab-exp-log'],
    keywords: [
      'เอกซ์โพเนนเชียล',
      'ลอการิทึม',
      'ฟังก์ชันเพิ่ม',
      'ฟังก์ชันลด',
      'อินเวอร์ส',
      'เส้นกำกับ',
      'exponential',
      'logarithm',
      'log',
      'inverse',
      'asymptote',
    ],
  },
  {
    id: 'lab-conics',
    slug: 'conics',
    topicId: 'conics',
    examTrack: 'term2',
    gradeLevel: 'ม.4',
    titleTh: 'ห้องทดลองเรขาคณิตวิเคราะห์และภาคตัดกรวย',
    titleEn: 'Analytic Geometry & Conic Sections Lab',
    shortDescriptionTh:
      'สำรวจวงกลม วงรี ไฮเพอร์โบลา พาราโบลา (4c) และระยะทางจากจุดถึงเส้นตรง พร้อมตรวจสอบสมบัติโฟกัสแบบโต้ตอบ',
    highlightsTh: [
      'ครบทั้ง 5 โหมด: วงกลม วงรี ไฮเพอร์โบลา พาราโบลา (4c) และระยะจุดถึงเส้นตรง',
      'ยึดข้อตกลง สสวท. 2560 (วงรี a ≥ b, ไฮเพอร์โบลา 2 กิ่งพร้อมเส้นกำกับ)',
      'ลากจุด P บนเส้นโค้งเพื่อพิสูจน์ PF₁ + PF₂ = 2a และ |PF₁ - PF₂| = 2a สดๆ',
    ],
    presets: LAB_PRESETS_BY_ID['lab-conics'],
    keywords: [
      'ภาคตัดกรวย',
      'เรขาคณิตวิเคราะห์',
      'วงกลม',
      'วงรี',
      'ไฮเพอร์โบลา',
      'พาราโบลา',
      'โฟกัส',
      'ไดเรกตริกซ์',
      'เส้นกำกับ',
      'ระยะจุดถึงเส้นตรง',
      'conics',
      'ellipse',
      'hyperbola',
      'parabola',
      'asymptote',
    ],
  },
];

const LAB_COMPONENT_MAP: Record<LabId, ComponentType<InteractiveLabProps>> = {
  'lab-sets': SetsVennLab,
  'lab-logic': LogicLab,
  'lab-real-numbers': RealNumbersLab,
  'lab-quadratic': QuadraticLab,
  'lab-exp-log': ExpLogLab,
  'lab-conics': ConicsLab,
};

/** Prototype-safe guard verifying whether an arbitrary route param is a valid frozen `LabId`. */
export function isLabId(value: string): value is LabId {
  return Object.prototype.hasOwnProperty.call(LAB_COMPONENT_MAP, value);
}

/** Returns the React component for any of the 6 flagship ม.4 labs. */
export function getLabComponent(labId: LabId): ComponentType<InteractiveLabProps> {
  return LAB_COMPONENT_MAP[labId];
}

/** Looks up lab metadata by `LabId` safely (returns `undefined` for unknown/prototype keys). */
export function getLabDefinition(labId: string): LabDefinition | undefined {
  if (!isLabId(labId)) return undefined;
  return LAB_CATALOG.find((item) => item.id === labId);
}

/** Looks up the interactive lab mapped to a curriculum `TopicId`. */
export function getLabByTopicId(topicId: TopicId): LabDefinition | undefined {
  return LAB_CATALOG.find((item) => item.topicId === topicId);
}
