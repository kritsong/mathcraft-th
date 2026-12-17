import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ChevronDown, ChevronUp, FlaskConical, ListChecks, Zap } from 'lucide-react';
import type { Question } from '../../types';
import { buildLabPath, buildNotePath } from '../../app/routes';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Callout } from '../../components/ui/Callout';
import { MathFormula } from '../../components/math/MathFormula';
import { RichMathText } from '../../components/math/RichMathText';
import './practice.css';

const SUBTOPIC_SHORTCUTS: Record<
  string,
  {
    headlineTh: string;
    checklistTh: readonly string[];
  }
> = {
  'sets-operations': {
    headlineTh: 'หลักคิดไวเรื่องพาวเวอร์เซตและสับเซต: นับสมาชิก “ชั้นนอกสุด” ก่อนแยก ∈ กับ ⊂',
    checklistTh: [
      'จำนวนสมาชิกพาวเวอร์เซต $n(P(A)) = 2^{n(A)}$ — นับเซตซ้อนเช่น $\\{1, 2\\}$ เป็นสมาชิก $1$ ตัว',
      'แยกเครื่องหมายให้ชัด: $x \\in A \\iff \\{x\\} \\subset A \\iff \\{x\\} \\in P(A)$',
      'แปลงผลต่างเซต $A - B = A \\cap B\'$ เพื่อลดรูปด้วยสมบัติการแจกแจงได้เร็วขึ้น',
    ],
  },
  'sets-venn-demorgan': {
    headlineTh: 'หลักคิดไวแผนภาพเวนน์และเดอมอร์แกน: กระจายคอมพลีเมนต์แล้วกลับเครื่องหมายทันที',
    checklistTh: [
      'กฎเดอมอร์แกน: กระจายคอมพลีเมนต์เข้าไปแล้วสลับ $\\cup \\leftrightarrow \\cap$ เช่น $(A \\cup B)\' = A\' \\cap B\'$',
      'ผลต่างสมมาตร $A \\triangle B = (A - B) \\cup (B - A)$ คือพื้นที่ในวงที่ไม่เอาส่วนซ้ำตรงกลาง',
      'ลองใส่หมายเลขประจำบริเวณ $1$–$4$ บนแผนภาพเวนน์เพื่อตรวจความเท่ากันของเซตอย่างรวดเร็ว',
    ],
  },
  'sets-cardinality-problems': {
    headlineTh: 'หลักคิดไวโจทย์จำนวนสมาชิกเซต: เติมแผนภาพเวนน์จาก “ส่วนซ้ำในสุด” ออกข้างนอก',
    checklistTh: [
      'เริ่มกรอก $n(A \\cap B \\cap C)$ เป็นช่องแรกเสมอ เพื่อไม่ให้นับซ้ำ',
      'หาเฉพาะ $A$ อย่างเดียวด้วย $n(A) - n(A \\cap B) - n(A \\cap C) + n(A \\cap B \\cap C)$',
      'ตรวจผลรวมทุกช่องในเอกภพสัมพัทธ์ต้องเท่ากับ $n(\\mathcal{U})$ พอดีก่อนตอบ',
    ],
  },
  'logic-propositions-tables': {
    headlineTh: 'หลักคิดไวตารางค่าความจริง: จำ “กรณีพิเศษเพียงกรณีเดียว” ของแต่ละตัวเชื่อม',
    checklistTh: [
      '$p \\land q$ เป็นจริงกรณีเดียวคือ $T \\land T$ · $p \\lor q$ เป็นเท็จกรณีเดียวคือ $F \\lor F$',
      '$p \\to q$ เป็นเท็จกรณีเดียวคือ $T \\to F$ (ถ้าเหตุเป็น $F$ หรือผลเป็น $T$ ตอบ $T$ ได้ทันที)',
      '$p \\leftrightarrow q$ เป็นจริงเมื่อค่าความจริงเหมือนกัน ($T \\leftrightarrow T$ หรือ $F \\leftrightarrow F$)',
    ],
  },
  'logic-equivalence-tautology': {
    headlineTh: 'หลักคิดไวสมมูลและสัจนิรันดร์: เปลี่ยน “ถ้า...แล้ว” เป็น “หรือ” แล้วจับเท็จหาข้อขัดแย้ง',
    checklistTh: [
      'แปลง $p \\to q \\equiv \\sim p \\lor q$ และนิเสธของ $p \\to q$ คือ $p \\land \\sim q$ (ไม่ต้องสร้างตารางเต็ม)',
      'ตรวจสัจนิรันดร์ของรูป $A \\to B$ ให้สมมติทั้งก้อนเป็นเท็จ ($A \\equiv T, B \\equiv F$) ถ้าขัดแย้งแสดงว่าเป็นสัจนิรันดร์',
      'ใช้กฎเดอมอร์แกนกระจายนิเสธ: $\\sim(p \\land q) \\equiv \\sim p \\lor \\sim q$ และ $\\sim(p \\lor q) \\equiv \\sim p \\land \\sim q$',
    ],
  },
  'logic-quantifiers': {
    headlineTh: 'หลักคิดไวตัวบ่งปริมาณ: หา “ตัวอย่างค้าน” สำหรับ ∀ และ “ตัวอย่างยืนยัน” สำหรับ ∃',
    checklistTh: [
      '$\\forall x [P(x)]$ เป็นเท็จทันทีถ้าหา $x$ ในเอกภพสัมพัทธ์เจอแค่ $1$ ตัวที่ทำให้ $P(x)$ เท็จ',
      '$\\exists x [P(x)]$ เป็นจริงทันทีถ้าหา $x$ ในเอกภพสัมพัทธ์เจอแค่ $1$ ตัวที่ทำให้ $P(x)$ จริง',
      'กระจายนิเสธผ่านตัวบ่งปริมาณให้สลับ $\\forall \\leftrightarrow \\exists$ แล้วใส่นิเสธที่ประโยคเปิดด้านใน',
    ],
  },
  'real-polynomial-factoring': {
    headlineTh: 'หลักคิดไวพหุนามและหารสังเคราะห์: เช็กผลบวกสัมประสิทธิ์เพื่อหาคำตอบ $x = 1$ หรือ $-1$ ก่อน',
    checklistTh: [
      'ถ้าผลบวกสัมประสิทธิ์ทุกพจน์เท่ากับ $0$ แสดงว่า $x - 1$ หารลงตัวแน่นอน ($P(1) = 0$)',
      'ทฤษฎีบทเศษเหลือ: เศษจากการหาร $P(x)$ ด้วย $x - c$ เท่ากับ $P(c)$ ไม่ต้องตั้งหารยาว',
      'ตอนตั้งหารสังเคราะห์อย่าลืมเติมสัมประสิทธิ์ $0$ ให้พจน์ที่หายไป (เช่น ไม่มี $x^2$ ต้องใส่ $0$)',
    ],
  },
  'real-inequalities-sign-chart': {
    headlineTh: 'หลักคิดไวอสมการเส้นจำนวน: จัดฝั่งขวาเป็น 0 สัมประสิทธิ์หน้า x เป็นบวก แล้วระวังกำลังคู่',
    checklistTh: [
      'ห้ามคูณไขว้ตัวแปรในอสมการเด็ดขาด ให้ย้ายข้างมาฝั่งเดียวกันแล้วรวมส่วนให้ฝั่งขวาเป็น $0$',
      'วางจุดวิกฤตจากน้อยไปมาก ใส่ $+, -, +$ จากขวาไปซ้าย แต่ถ้าวงเล็บเป็น **กำลังคู่** เครื่องหมายจะไม่สลับ!',
      'จุดวิกฤตที่มาจากตัวส่วนต้องเป็น **วงกลมโปร่ง** เสมอ แม้โจทย์จะเป็น $\\le$ หรือ $\\ge$',
    ],
  },
  'real-absolute-value': {
    headlineTh: 'หลักคิดไวค่าสัมบูรณ์: แปล $|x - a| < r$ เป็นระยะห่างรอบจุด $a$ และตรวจขอบเขต $k \\ge 0$',
    checklistTh: [
      '$|A| < k \\iff -k < A < k$ (อยู่ข้างใน) · $|A| > k \\iff A < -k$ หรือ $A > k$ (แยกออกสองข้าง)',
      'เจอสมการ $|A| = B$ ต้องตรวจเงื่อนไข $B \\ge 0$ เสมอ หากแทนคำตอบแล้ว $B < 0$ ต้องตัดทิ้ง',
      'เจอ $|A| = |B|$ ยกกำลังสองทั้งสองข้างแล้วแยกผลต่างกำลังสอง $(A - B)(A + B) = 0$ ได้ทันที',
    ],
  },
  'quadratic-vertex-form': {
    headlineTh: 'หลักคิดไวจุดยอดพาราโบลา: หาแกนสมมาตร $h = -b/(2a)$ แล้วแทนหา $k = f(h)$',
    checklistTh: [
      'หา $h = -\\frac{b}{2a}$ ก่อนเสมอ แล้วแทนค่า $k = f(h)$ เพื่อได้ค่าสูงสุด–ต่ำสุดทันทีโดยไม่ต้องจัดรูปยาว',
      'เครื่องหมาย $a > 0$ กราฟหงาย (มีค่าต่ำสุด $k$), $a < 0$ กราฟคว่ำ (มีค่าสูงสุด $k$)',
      'หากรู้จุดตัดแกน $x$ ที่ $r_1, r_2$ แกนสมมาตรอยู่กึ่งกลางพอดี $h = \\frac{r_1 + r_2}{2}$',
    ],
  },
  'quadratic-discriminant-roots': {
    headlineTh: 'หลักคิดไวดิสคริมิแนนต์และผลบวก-ผลคูณราก: ใช้สูตรลัดแทนการถอดรากทีละตัว',
    checklistTh: [
      'เช็กจำนวนรากจริงด้วย $\\Delta = b^2 - 4ac$ ($>0$ สองราก, $=0$ รากซ้ำ, $<0$ ไม่มีรากจริง)',
      'ใช้ผลบวกราก $\\alpha + \\beta = -\\frac{b}{a}$ และผลคูณราก $\\alpha\\beta = \\frac{c}{a}$ แทนการแก้หารากจริง',
      'เงื่อนไข $ax^2+bx+c > 0$ ทุก $x \\in \\mathbb{R}$ ต้องตรวจทั้ง $a > 0$ และ $\\Delta < 0$ รวมถึงกรณี $a = 0$',
    ],
  },
  'quadratic-domain-range-apps': {
    headlineTh: 'หลักคิดไวโดเมน เรนจ์ และอินเวอร์ส: สลับ $x \\leftrightarrow y$ แล้วจัดรูป $y$ ใหม่',
    checklistTh: [
      'หาช่วงค่าสูงสุด–ต่ำสุดบน $[p, q]$: เช็กก่อนว่าจุดยอด $h$ อยู่ในช่วงหรือไม่ ถ้าอยู่ให้เทียบ $f(p), f(h), f(q)$',
      'หาอินเวอร์ส $f^{-1}(x)$ ให้สลับ $x$ กับ $y$ แล้วแก้หา $y$ พร้อมตรวจว่า $D_{f^{-1}} = R_f$ เสมอ',
      'หาฟังก์ชันประกอบ $(f \\circ g)(x)$ ให้ทำจากด้านในออกนอกคือหา $g(x)$ ก่อนแล้วแทนลงใน $f$',
    ],
  },
  'exp-powers-graphs': {
    headlineTh: 'หลักคิดไวเลขยกกำลังและกราฟเอกซ์โพเนนเชียล: แปลงเป็นฐานเฉพาะและเช็ก $a > 1$ เทียบ $0 < a < 1$',
    checklistTh: [
      'แปลงทุกพจน์ให้เป็นฐานจำนวนเฉพาะเดียวกัน (เช่น $4 = 2^2, 8 = 2^3, 9 = 3^2$) ก่อนยุบเลขชี้กำลัง',
      'กราฟ $y = a^x$ ผ่าน $(0, 1)$ เสมอและอยู่เหนือแกน $x$ ($a^x > 0$ ทุก $x \\in \\mathbb{R}$)',
      'ฐาน $a > 1$ เป็นฟังก์ชันเพิ่ม (ค่ามากตาม $x$) · ฐาน $0 < a < 1$ เป็นฟังก์ชันลด (ต้องกลับเครื่องหมายอสมการ!)',
    ],
  },
  'log-properties-graphs': {
    headlineTh: 'หลักคิดไวสมบัติลอการิทึม: แปลงรูป $y = \\log_a x \\iff a^y = x$ และเช็กโดเมนหลังลอก $> 0$',
    checklistTh: [
      'ผลบวกลอกฐานเดียวกันรวมเป็นผลคูณ $\\log_a M + \\log_a N = \\log_a(MN)$ และผลลบเป็นผลหาร',
      'ตบเลขชี้กำลังได้ทั้งตัวหลังลอกและฐาน: $\\log_{a^n}(b^m) = \\frac{m}{n}\\log_a b$',
      'เปลี่ยนฐานเร็วด้วย $\\log_a b = \\frac{\\log b}{\\log a}$ และ $\\log_a b \\cdot \\log_b c = \\log_a c$',
    ],
  },
  'exp-log-equations-inequalities': {
    headlineTh: 'หลักคิดไวสมการ-อสมการเอกซ์โพและลอก: ตรวจคำตอบหลังลอก $> 0$ และระวังฐาน $0 < a < 1$',
    checklistTh: [
      'แทน $t = a^x$ ในสมการกำลังสอง อย่าลืมว่า $t > 0$ เสมอ — รากที่ $t \\le 0$ ใช้ไม่ได้',
      'ทุกคำตอบที่ได้จากสมการลอการิทึมต้องนำไปตรวจว่า **หลังลอกทุกตัวต้องมากกว่า $0$** และฐาน $> 0, \\neq 1$',
      'ปลดฐานในอสมการ: ถ้า $a > 1$ เครื่องหมายเหมือนเดิม แต่ถ้า $0 < a < 1$ ต้อง **กลับเครื่องหมายอสมการทันที**',
    ],
  },
  'analytic-line-circle': {
    headlineTh: 'หลักคิดไวระยะจุด-เส้นตรงและวงกลม: จัดรูป $Ax + By + C = 0$ และสังเกตอัตราส่วน 3-4-5',
    checklistTh: [
      'สูตรระยะห่าง $d = \\frac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}$ — ตัวส่วนมักลงตัวเป็น $3\\text{-}4\\text{-}5$ หรือ $5\\text{-}12\\text{-}13$',
      'เส้นตรงสัมผัสวงกลม $\\iff$ ระยะจากจุดศูนย์กลางถึงเส้นตรงเท่ากับรัศมี $r$ พอดี',
      'อ่านจุดศูนย์กลางจาก $x^2+y^2+Dx+Ey+F=0$ ด้วย $(-\\frac{D}{2}, -\\frac{E}{2})$ ได้ทันที',
    ],
  },
  'ellipse-hyperbola': {
    headlineTh: 'หลักคิดไววงรีเทียบไฮเพอร์โบลา: แยกสูตร $c^2$ ให้ขาดจากเครื่องหมายตรงกลาง',
    checklistTh: [
      'วงรี (เครื่องหมายบวก) ใช้ $c^2 = a^2 - b^2$ · ไฮเพอร์โบลา (เครื่องหมายลบ) ใช้ $c^2 = a^2 + b^2$',
      'วงรีดู $a^2$ จากตัวส่วนที่ใหญ่กว่า · ไฮเพอร์โบลาดู $a^2$ จากตัวส่วนใต้พจน์ที่เป็นบวกเสมอ',
      'อ่านโจทย์ตอนท้ายให้ดีว่าถามระยะโฟกัส $c$ หรือระยะห่างระหว่างโฟกัสทั้งสอง $2c$',
    ],
  },
  'conic-parabola-focal': {
    headlineTh: 'หลักคิดไวพาราโบลารูป 4c: อ่านทิศเปิดและระยะโฟกัส $|c|$ จากตัวแปรกำลังหนึ่ง',
    checklistTh: [
      'ดูตัวแปรกำลังหนึ่งเป็นหลัก: $(x-h)^2 = 4c(y-k)$ เปิดขึ้น/ลง · $(y-k)^2 = 4c(x-h)$ เปิดขวา/ซ้าย',
      'หารสัมประสิทธิ์หน้าพจน์กำลังหนึ่งด้วย $4$ ได้ค่า $c$ ทันที — โฟกัสและไดเรกตริกซ์ห่างจากจุดยอดเท่ากันคือ $|c|$',
      'ความยาวเลตัสเรกตัม (Latus Rectum) เท่ากับ $|4c|$ เสมอ',
    ],
  },
};

export interface MarkSchemePanelProps {
  question: Question;
  isOpen: boolean;
  onToggle: () => void;
  defaultTab?: 'ipst' | 'shortcut';
}

/**
 * Expandable Step-by-Step Solution & Quick-Thinking Tip Panel (`วิธีทำทีละขั้น` / `ทางลัดคิดไว`).
 */
export function MarkSchemePanel({
  question,
  isOpen,
  onToggle,
  defaultTab = 'ipst',
}: MarkSchemePanelProps) {
  const [solutionMode, setSolutionMode] = useState<'ipst' | 'shortcut'>(defaultTab);
  const subtopicHack =
    SUBTOPIC_SHORTCUTS[question.subtopicId] ??
    SUBTOPIC_SHORTCUTS['sets-operations'];

  const firstHintTh = question.hintsTh[0] ?? null;

  const formatHackTh =
    question.type === 'mcq5' && question.statementsTh && question.statementsTh.length > 0
      ? 'แนวทางโจทย์ ก./ข./ค.: เริ่มตรวจข้อความที่คิดเลขสั้นที่สุดก่อน — หากรู้ว่าเท็จเพียง 1 ข้อ จะตัดตัวเลือกผิดออกได้ทันที'
      : question.type === 'numeric_fill'
        ? 'ข้อเติมตัวเลข: ตรวจเครื่องหมายและทศนิยมให้ครบก่อนส่งคำตอบทุกครั้ง'
        : null;

  return (
    <div className="editorial-stack">
      <div>
        <Button
          variant="secondary"
          size="sm"
          data-testid="practice-solution-toggle"
          aria-expanded={isOpen}
          rightIcon={isOpen ? <ChevronUp size={15} aria-hidden="true" /> : <ChevronDown size={15} aria-hidden="true" />}
          onClick={onToggle}
        >
          {isOpen ? 'ซ่อนเฉลยละเอียด' : 'ดูเฉลยทีละขั้นและทางลัดคิดไว'}
        </Button>
      </div>

      {isOpen ? (
        <section
          className="mark-scheme-panel"
          data-testid="practice-mark-scheme"
          aria-label="เฉลยละเอียดและแนวทางคิดไว"
        >
          <div className="mark-scheme-header">
            <strong>เฉลยละเอียด ({question.points} คะแนน)</strong>
            <Badge variant="emerald" size="sm">
              {question.type === 'mcq5'
                ? `คำตอบที่ถูกต้อง: ตัวเลือกที่ ${question.correctOptionId}`
                : `คำตอบที่ถูกต้อง: ${question.numericSpec?.canonicalDisplayTh ?? ''}`}
            </Badge>
          </div>

          <div className="solution-mode-tabs" role="tablist" aria-label="เลือกมุมมองเฉลย">
            <button
              type="button"
              role="tab"
              aria-selected={solutionMode === 'ipst'}
              className={`solution-mode-tab ${solutionMode === 'ipst' ? 'is-active' : ''}`}
              data-testid="solution-tab-ipst"
              onClick={() => setSolutionMode('ipst')}
            >
              <ListChecks size={14} aria-hidden="true" />
              <span>วิธีทำทีละขั้น</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={solutionMode === 'shortcut'}
              className={`solution-mode-tab ${solutionMode === 'shortcut' ? 'is-active' : ''}`}
              data-testid="solution-tab-shortcut"
              onClick={() => setSolutionMode('shortcut')}
            >
              <Zap size={14} aria-hidden="true" />
              <span>ทางลัดคิดไว</span>
            </button>
          </div>

          {solutionMode === 'ipst' ? (
            <>
              <ol className="mark-scheme-steps">
                {question.markScheme.map((step, idx) => (
                  <li key={idx} className="mark-scheme-step">
                    <div className="mark-scheme-step__badges">
                      <Badge variant="cobalt" size="sm">
                        ขั้นที่ {idx + 1} · +{step.marks} คะแนน
                      </Badge>
                    </div>
                    <div className="editorial-stack" style={{ gap: 'var(--space-2)' }}>
                      <RichMathText text={step.criterionTh} />
                      {step.mathLatex ? <MathFormula latex={step.mathLatex} displayMode /> : null}
                      {step.explanationTh ? (
                        <RichMathText as="p" text={step.explanationTh} className="mcq-option__distractor" />
                      ) : null}
                    </div>
                  </li>
                ))}
              </ol>

              <p className="note-prose-p" style={{ fontSize: 'var(--text-sm)' }}>
                <strong>สรุปวิธีคิด: </strong>
                <RichMathText text={question.workedSolutionSummaryTh} />
              </p>

              {question.examinerTipTh ? (
                <Callout variant="tip" title="ข้อควรระวังในห้องสอบ">
                  <RichMathText text={question.examinerTipTh} />
                </Callout>
              ) : null}
            </>
          ) : (
            <div className="exam-hack-box" data-testid="practice-exam-hack">
              <div className="exam-hack-box__lead">
                <Zap size={16} aria-hidden="true" />
                <strong>{subtopicHack.headlineTh}</strong>
              </div>

              {firstHintTh ? (
                <div className="exam-hack-box__summary">
                  <span className="exam-hack-box__label">จุดเริ่มคิดข้อนี้</span>
                  <RichMathText as="p" text={firstHintTh} />
                </div>
              ) : null}

              <div className="exam-hack-box__summary">
                <span className="exam-hack-box__label">สรุปคำตอบเร็ว</span>
                <RichMathText as="p" text={question.workedSolutionSummaryTh} />
              </div>

              <ul className="exam-hack-box__list">
                {formatHackTh ? (
                  <li>
                    <RichMathText text={formatHackTh} />
                  </li>
                ) : null}
                {subtopicHack.checklistTh.map((item, idx) => (
                  <li key={idx}>
                    <RichMathText text={item} />
                  </li>
                ))}
              </ul>

              {question.examinerTipTh ? (
                <Callout variant="warning" title="จุดที่มักพลาดบ่อย">
                  <RichMathText text={question.examinerTipTh} />
                </Callout>
              ) : null}
            </div>
          )}

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
            <Link
              to={buildNotePath(question.topicId, question.subtopicId)}
              className="btn btn--ghost btn--sm"
            >
              <BookOpen size={14} aria-hidden="true" />
              <span>ทบทวนบทเรียนหัวข้อนี้</span>
            </Link>
            {question.relatedLabId ? (
              <Link to={buildLabPath(question.relatedLabId)} className="btn btn--ghost btn--sm">
                <FlaskConical size={14} aria-hidden="true" />
                <span>เปิดห้องทดลองที่เกี่ยวข้อง</span>
              </Link>
            ) : null}
          </div>
        </section>
      ) : null}
    </div>
  );
}
