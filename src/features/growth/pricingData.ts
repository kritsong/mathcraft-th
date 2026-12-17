import type { PaidProPlanId } from '../../storage';

export interface PricingTier {
  id: PaidProPlanId;
  nameTh: string;
  taglineTh: string;
  priceBaht: number;
  priceDisplayTh: string;
  billingUnitTh: string;
  perMonthDisplayTh: string;
  savingsBadgeTh?: string;
  recommended?: boolean;
  highlightsTh: readonly string[];
  ctaLabelTh: string;
}

export const PRICING_TIERS: readonly PricingTier[] = [
  {
    id: 'monthly',
    nameTh: 'ม.4 Pro รายเดือน',
    taglineTh: 'เหมาะสำหรับติวเข้มช่วงก่อนสอบกลางภาคหรือปลายภาค',
    priceBaht: 249,
    priceDisplayTh: '฿249',
    billingUnitTh: '/ เดือน',
    perMonthDisplayTh: 'จ่ายครั้งเดียว ไม่ผูกบัตรต่ออายุอัตโนมัติ',
    highlightsTh: [
      'แผนทบทวนส่วนตัว 14 วัน ปรับตามจุดอ่อนจากแบบวัดพื้นฐาน ม.4',
      'เฉลยละเอียดทีละขั้น + ทางลัดคิดไว + วิเคราะห์ตัวลวงครบทุกข้อ',
      'จำลองสอบ ม.4 เทอม 1 / เทอม 2 และโจทย์สุ่มฝึกซ้ำไม่จำกัดชุด',
      'สรุปความพร้อมรายบทสำหรับทบทวนเองหรือส่งให้ผู้ปกครองดูได้ทันที',
    ],
    ctaLabelTh: 'เลือกแผนรายเดือน · ฿249',
  },
  {
    id: 'term',
    nameTh: 'ม.4 Pro รายเทอม (6 เดือน)',
    taglineTh: 'คุ้มค่าสำหรับเรียนควบคู่โรงเรียนตลอด 1 ภาคเรียนเต็ม',
    priceBaht: 990,
    priceDisplayTh: '฿990',
    billingUnitTh: '/ เทอม',
    perMonthDisplayTh: 'เฉลี่ยเพียง ฿165 / เดือน · ใช้งานได้ 6 เดือนเต็ม',
    savingsBadgeTh: 'ประหยัด 34%',
    highlightsTh: [
      'ครบทุกบท ม.4 เทอม 1 และเทอม 2 (เซต ตรรกศาสตร์ จำนวนจริง ฟังก์ชัน เอกซ์โพ-ลอก ภาคตัดกรวย)',
      'ห้องทดลองกราฟโต้ตอบทั้ง 6 บท + ภาพเคลื่อนไหวอธิบายที่มาทุกหัวข้อ',
      'ชุดจำลองสอบกลางภาค-ปลายภาคไม่จำกัด พร้อมสมุดเก็บข้อผิดพลาดอัตโนมัติ',
      'รับประกันความพึงพอใจคืนเงินเต็มจำนวนใน 7 วัน · ไม่มีต่ออายุอัตโนมัติ',
    ],
    ctaLabelTh: 'เลือกแผนรายเทอม · ฿990',
  },
  {
    id: 'annual',
    nameTh: 'ม.4 Complete (ตลอดปี)',
    taglineTh: 'ครบจบทั้ง ม.4 เทอม 1 และเทอม 2 ปูพื้นฐานแน่นพร้อมขึ้น ม.5',
    priceBaht: 1490,
    priceDisplayTh: '฿1,490',
    billingUnitTh: '/ ปี',
    perMonthDisplayTh: 'เฉลี่ยเพียง ฿124 / เดือน · ประหยัดกว่าคอร์สกวดวิชาหลายเท่า',
    savingsBadgeTh: 'แนะนำ · ประหยัด 50%',
    recommended: true,
    highlightsTh: [
      'เข้าถึงเนื้อหา ม.4 ครบทั้ง 6 บท (18 หัวข้อย่อย) พร้อมใช้งานจริงทั้งหมดวันนี้',
      'ครบทั้ง 6 ห้องทดลองกราฟและแผนภาพโต้ตอบ + แฟลชการ์ดจำสูตร 54 การ์ด',
      'จำลองสอบ ม.4 ไม่จำกัด + โจทย์สุ่มสร้างใหม่ได้ไม่ซ้ำ + แผนทบทวน 14 วัน',
      'ออกใบเสร็จให้ผู้ปกครองได้ทันที · จ่ายครั้งเดียว ไม่ต่ออายุอัตโนมัติ',
    ],
    ctaLabelTh: 'เลือกแผนตลอดปี · ฿1,490',
  },
] as const;

export interface CramSchoolRoiRow {
  criterionTh: string;
  cramSchoolTh: string;
  mathCraftProTh: string;
}

export const CRAM_SCHOOL_ROI_ROWS: readonly CramSchoolRoiRow[] = [
  {
    criterionTh: 'ค่าใช้จ่ายเรียนคณิต ม.4 ทั้งปี',
    cramSchoolTh: '฿3,900–฿4,900 / บท (ครบ 6 บทเฉลี่ย ฿18,000+ ต่อปี)',
    mathCraftProTh: '฿1,490 / ปี ครบทั้ง 6 บท ม.4 เทอม 1 และเทอม 2 (เฉลี่ย ฿124/เดือน)',
  },
  {
    criterionTh: 'การทำความเข้าใจที่มาของสูตร',
    cramSchoolTh: 'นั่งฟังวิดีโอยาวๆ จดตามกระดาน เร่งสปีดแล้วหลุดแก่นสำคัญ',
    mathCraftProTh: 'เห็นภาพเคลื่อนไหวอธิบายที่มา แล้วลองลากปรับกราฟและแผนภาพด้วยตัวเองครบทั้ง 6 บท',
  },
  {
    criterionTh: 'การฝึกทำโจทย์และเฉลย',
    cramSchoolTh: 'ชีทเอกสารเฉลยสั้นๆ ไม่บอกว่าตัวเลือกอื่นพลาดตรงไหน',
    mathCraftProTh: 'เฉลยทีละขั้นพร้อมทางลัดคิดไวและอธิบายจุดที่มักพลาดของแต่ละตัวเลือก',
  },
  {
    criterionTh: 'การซ้อมสอบกลางภาคและปลายภาค',
    cramSchoolTh: 'ต้องหาข้อสอบเก่ามาจับเวลาและตรวจคะแนนเอง',
    mathCraftProTh: 'จำลองสอบแยกเทอม 1 / เทอม 2 / รวมทั้งปี จับเวลาจริงและสรุปจุดอ่อนรายบททันที',
  },
  {
    criterionTh: 'ความโปร่งใสสำหรับผู้ปกครอง',
    cramSchoolTh: 'จ่ายก้อนใหญ่ตั้งแต่แรกและติดตามความคืบหน้ายาก',
    mathCraftProTh: 'จ่ายครั้งเดียวไม่ต่ออายุอัตโนมัติ รองรับ PromptPay และรับประกันคืนเงินใน 7 วัน',
  },
] as const;

export interface FreeVsProRow {
  featureTh: string;
  freeTh: string;
  proTh: string;
}

export const FREE_VS_PRO_ROWS: readonly FreeVsProRow[] = [
  {
    featureTh: 'บทเรียน ม.4 ครบทั้ง 6 บท (18 หัวข้อย่อย) + ภาพอธิบายที่มา + 6 ห้องทดลอง',
    freeTh: 'เข้าเรียนและทดลองได้ฟรี',
    proTh: 'ใช้งานเต็มรูปแบบพร้อมแผนทบทวนส่วนตัว 14 วันตามผลวัดระดับ',
  },
  {
    featureTh: 'เฉลยละเอียดทีละขั้นและทางลัดคิดไว',
    freeTh: 'ใช้งานได้ในคลังโจทย์หลัก 60 ข้อ',
    proTh: 'ปลดล็อกครบทุกข้อและโจทย์สุ่มฝึกซ้ำไม่จำกัดจำนวน',
  },
  {
    featureTh: 'จำลองสอบ ม.4 แยกเทอม 1 / เทอม 2 / รวมทั้งปี',
    freeTh: 'ทดลองสอบเบื้องต้นได้ฟรี',
    proTh: 'ซ้อมสอบไม่จำกัดรอบพร้อมวิเคราะห์บทที่ควรเร่งทบทวน',
  },
  {
    featureTh: 'การ์ดสรุปความพร้อมและใบเสร็จสำหรับผู้ปกครอง',
    freeTh: '—',
    proTh: 'ดาวน์โหลดการ์ดสรุปผลและใบเสร็จรับเงินได้ทันที · คืนเงินใน 7 วัน',
  },
] as const;

export interface PricingFaqItem {
  id: string;
  questionTh: string;
  answerTh: string;
}

export const PRICING_FAQS: readonly PricingFaqItem[] = [
  {
    id: 'faq-free-forever',
    questionTh: 'ถ้ายังไม่สมัครสมาชิก ยังเข้ามาเรียนและลองใช้ห้องทดลองกราฟได้ไหม?',
    answerTh:
      'ได้ครับ บทเรียน ม.4 ทั้ง 6 บท ห้องทดลองกราฟ รวมสูตร และแฟลชการ์ดเปิดให้ทดลองเรียนได้เลย เพื่อให้มั่นใจก่อนว่าเหมาะกับสไตล์การเรียนของตัวเองจริงๆ',
  },
  {
    id: 'faq-no-auto-renew',
    questionTh: 'มีการหักเงินหรือต่ออายุอัตโนมัติไหม? ผู้ปกครองจ่ายผ่าน PromptPay ได้หรือไม่?',
    answerTh:
      'ไม่มีการต่ออายุอัตโนมัติครับ ทุกแพ็กเกจชำระครั้งเดียว รองรับ PromptPay QR, เคาน์เตอร์เซอร์วิส 7-Eleven และบัตรเครดิต/เดบิต แสดงยอดสุทธิชัดเจนก่อนยืนยัน',
  },
  {
    id: 'faq-all-m4',
    questionTh: 'ครอบคลุมครบทุกบทของคณิตศาสตร์ ม.4 ตามหลักสูตร สสวท. 2560 ใช่ไหม?',
    answerTh:
      'ครบทั้ง 6 บทหลักของ ม.4 ทั้งพื้นฐานและเพิ่มเติมครับ เทอม 1 (เซต ตรรกศาสตร์ จำนวนจริง) และเทอม 2 (ความสัมพันธ์และฟังก์ชัน เอกซ์โพเนนเชียล-ลอการิทึม เรขาคณิตวิเคราะห์และภาคตัดกรวย) พร้อมใช้งานจริงทั้งหมดแล้ววันนี้',
  },
  {
    id: 'faq-refund-receipt',
    questionTh: 'หากใช้งานแล้วไม่ถนัด ขอคืนเงินหรือขอใบเสร็จให้ผู้ปกครองได้ไหม?',
    answerTh:
      'รับประกันความพึงพอใจคืนเงินเต็มจำนวนใน 7 วัน และมีรหัสใบเสร็จอิเล็กทรอนิกส์หลังยืนยันการชำระเงินทันที (ในหน้าสาธิตนี้สามารถกดทดลองเปิดโหมด Pro Demo ได้ฟรีโดยไม่มีการตัดเงินจริง)',
  },
] as const;

export const PAYMENT_METHOD_LABELS_TH: Record<'promptpay' | 'seven_eleven' | 'card', string> = {
  promptpay: 'PromptPay QR (พร้อมเพย์)',
  seven_eleven: 'เคาน์เตอร์เซอร์วิส 7-Eleven',
  card: 'บัตรเครดิต / เดบิต',
};

export function getPricingTierById(id: PaidProPlanId): PricingTier {
  return PRICING_TIERS.find((tier) => tier.id === id) ?? PRICING_TIERS[2];
}
