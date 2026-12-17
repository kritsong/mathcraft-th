import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Layers, Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react';
import type { TopicId } from '../../types';
import { MathFormula } from '../../components/math/MathFormula';
import './notes.css';

interface ProofSceneMeta {
  titleTh: string;
  captionTh: string;
  latex: string;
  /** Normalized start progress [0, 1]. */
  startT: number;
}

interface ChapterProofConfig {
  topicId: TopicId;
  headlineTh: string;
  subtitleTh: string;
  durationMs: number;
  scenes: readonly ProofSceneMeta[];
}

const CHAPTER_PROOFS: Record<TopicId, ChapterProofConfig> = {
  sets: {
    topicId: 'sets',
    headlineTh: 'ทำไมต้องลบ n(A ∩ B) และที่มาของกฎเดอมอร์แกน',
    subtitleTh: 'ดูวงเซต A และ B เลื่อนมาซ้อนทับกัน เพื่อเห็นบริเวณที่ถูกนับซ้ำสองครั้งอย่างชัดเจน',
    durationMs: 11000,
    scenes: [
      {
        titleTh: '1. แยกเซต A และ B ออกจากกัน',
        captionTh: 'ถ้าเซต A กับ B ไม่มีสมาชิกร่วมกันเลย จำนวนสมาชิกรวมคือ n(A) + n(B) ตรงๆ',
        latex: 'n(A) + n(B)',
        startT: 0,
      },
      {
        titleTh: '2. เลื่อนมาซ้อนทับเกิดส่วนซ้ำ',
        captionTh: 'เมื่อมีส่วนซ้ำ A ∩ B การบวก n(A) + n(B) ทำให้พื้นที่สีทองตรงกลางถูกนับซ้ำ 2 รอบ',
        latex: 'n(A) + n(B) = n(A \\cup B) + n(A \\cap B)',
        startT: 0.28,
      },
      {
        titleTh: '3. หักส่วนที่นับซ้ำออก 1 ครั้ง',
        captionTh: 'จึงต้องลบ n(A ∩ B) ออกหนึ่งครั้ง เพื่อให้ทุกบริเวณถูกนับพอดี 1 รอบ',
        latex: 'n(A \\cup B) = n(A) + n(B) - n(A \\cap B)',
        startT: 0.58,
      },
      {
        titleTh: '4. กลับด้านเอกภพ → กฎเดอมอร์แกน',
        captionTh: 'พื้นที่นอกวง A ∪ B (สีเขียวด้านนอก) คือบริเวณที่ไม่อยู่ใน A และไม่อยู่ใน B พร้อมกัน',
        latex: "(A \\cup B)' = A' \\cap B'",
        startT: 0.82,
      },
    ],
  },
  logic: {
    topicId: 'logic',
    headlineTh: 'ทำไม p → q จึงเหมือนกับ ~p ∨ q',
    subtitleTh: 'เทียบค่าความจริงครบทั้ง 4 กรณี เพื่อเห็นเหตุผลที่ p → q เป็นเท็จได้เพียงกรณีเดียว',
    durationMs: 12000,
    scenes: [
      {
        titleTh: '1. ค่าความจริงครบ 4 กรณี',
        captionTh: 'แจกแจงทุกคู่ที่เป็นไปได้ของ (p, q) ได้แก่ (T, T), (T, F), (F, T) และ (F, F)',
        latex: 'p,\\; q \\in \\{T, F\\}',
        startT: 0,
      },
      {
        titleTh: '2. p → q เป็นเท็จกรณีเดียว',
        captionTh: 'เมื่อเหตุ p เป็นจริง (T) แต่ผล q เป็นเท็จ (F) ประพจน์ p → q จึงเป็น F เพียงแถวเดียว',
        latex: '(T \\to F) \\equiv F',
        startT: 0.25,
      },
      {
        titleTh: '3. กลับ p เป็น ~p แล้วเชื่อม ∨',
        captionTh: 'พลิกคอลัมน์ p เป็น ~p จะพบว่าแถวที่สองกลายเป็น (F, F) ซึ่งเป็นแถวเดียวที่ ~p ∨ q เป็น F',
        latex: '\\sim p \\lor q',
        startT: 0.55,
      },
      {
        titleTh: '4. ตรงกันทุกแถว → สมมูล',
        captionTh: 'คอลัมน์ p → q และ ~p ∨ q ให้ค่า T, F, T, T เหมือนกันทั้ง 4 กรณี จึงแทนกันได้เสมอ',
        latex: 'p \\to q \\equiv \\sim p \\lor q',
        startT: 0.8,
      },
    ],
  },
  'real-numbers': {
    topicId: 'real-numbers',
    headlineTh: 'ทำไม |x − a| < r ถึงแปลว่าระยะห่างบนเส้นจำนวน',
    subtitleTh: 'มองค่าสัมบูรณ์เป็นระยะห่างจากจุดกึ่งกลาง a = 2 ที่กางออกไปซ้าย-ขวาเท่ากับรัศมี r = 3',
    durationMs: 11500,
    scenes: [
      {
        titleTh: '1. ปักหมุดจุดกึ่งกลาง a = 2',
        captionTh: 'ค่าสัมบูรณ์ |x − 2| หมายถึงระยะห่างระหว่างจุด x กับจุดอ้างอิง 2 บนเส้นจำนวน',
        latex: '|x - 2| = \\operatorname{dist}(x, 2)',
        startT: 0,
      },
      {
        titleTh: '2. กางรัศมี r = 3 ออกสองข้าง',
        captionTh: 'วัดระยะห่างออกไปซ้าย 3 หน่วยถึง 2 − 3 = −1 และขวา 3 หน่วยถึง 2 + 3 = 5 อย่างสมมาตร',
        latex: '2 - 3 = -1,\\quad 2 + 3 = 5',
        startT: 0.25,
      },
      {
        titleTh: '3. จุด x ภายในมีระยะน้อยกว่า 3',
        captionTh: 'ทุกจุด x ระหว่าง −1 ถึง 5 จะมีระยะห่าง |x − 2| น้อยกว่า 3 เสมอ โดยไม่รวมจุดปลาย',
        latex: '|x - 2| < 3 \\iff -3 < x - 2 < 3',
        startT: 0.55,
      },
      {
        titleTh: '4. สรุปคำตอบเป็นช่วงเปิด (−1, 5)',
        captionTh: 'บวก 2 ตลอดอสมการได้ −1 < x < 5 จึงอ่านช่วงเปิด (a − r, a + r) ได้ทันทีไม่ต้องแยกกรณี',
        latex: '|x - a| < r \\iff x \\in (a - r,\\, a + r)',
        startT: 0.8,
      },
    ],
  },
  'functions-quadratic': {
    topicId: 'functions-quadratic',
    headlineTh: 'ทำไมต้องบวก (b/2)² เพื่อจัดรูปกำลังสองสมบูรณ์',
    subtitleTh: 'แบ่งแถบ 6x ออกครึ่งหนึ่งมาประกบข้างสี่เหลี่ยม x² เพื่อเห็นช่องว่างมุมขวาล่างที่ต้องเติม',
    durationMs: 11000,
    scenes: [
      {
        titleTh: '1. เริ่มจากพื้นที่ x² + 6x',
        captionTh: 'วางสี่เหลี่ยมจัตุรัส x² คู่กับสี่เหลี่ยมผืนผ้ากว้าง 6 ยาว x ได้พื้นที่รวม x² + 6x',
        latex: 'x^2 + 6x',
        startT: 0,
      },
      {
        titleTh: '2. ผ่าครึ่ง 6x เป็น 2 แถบเท่ากัน',
        captionTh: 'แบ่งแถบ 6x ออกเป็นแถบละ 3x แล้วหมุนหนึ่งแถบมาประกบด้านล่างของสี่เหลี่ยม x²',
        latex: 'x^2 + 3x + 3x',
        startT: 0.28,
      },
      {
        titleTh: '3. เติมมุม 3² = 9 ให้เต็มจัตุรัส',
        captionTh: 'ช่องว่างมุมขวาล่างคือสี่เหลี่ยม 3 × 3 = 9 พอดี จึงบวก 9 เข้าและลบ 9 ออกเพื่อคงค่าเดิม',
        latex: 'x^2 + 6x + 9 - 9',
        startT: 0.58,
      },
      {
        titleTh: '4. ได้รูปจุดยอด (x + 3)² − 9',
        captionTh: 'จัดรูปเป็นกำลังสองสมบูรณ์ได้ทันทีและอ่านพิกัดจุดยอด (−3, −9) ได้อย่างแม่นยำ',
        latex: 'x^2 + 6x = (x + 3)^2 - 9',
        startT: 0.82,
      },
    ],
  },
  'exp-log': {
    topicId: 'exp-log',
    headlineTh: 'ทำไมกราฟ logₐ x จึงเป็นเงาสะท้อนของ aˣ',
    subtitleTh: 'สลับพิกัด (t, 2ᵗ) เป็น (2ᵗ, t) ข้ามเส้นตรง y = x เพื่อเห็นที่มาของกราฟลอการิทึม',
    durationMs: 12000,
    scenes: [
      {
        titleTh: '1. วาดกราฟ y = 2ˣ ผ่านจุดหลัก',
        captionTh: 'เริ่มจากกราฟเอกซ์โพเนนเชียล y = 2ˣ ที่ผ่าน (0, 1), (1, 2), (2, 4) และลู่เข้าแกน x',
        latex: 'y = 2^x',
        startT: 0,
      },
      {
        titleTh: '2. ลากเส้นสะท้อน y = x',
        captionTh: 'ฟังก์ชันผกผันเกิดจากการสลับค่า x กับ y ซึ่งในระนาบพิกัดคือการสะท้อนข้ามเส้น y = x',
        latex: 'y = x',
        startT: 0.25,
      },
      {
        titleTh: '3. พลิกพิกัด (t, 2ᵗ) ↦ (2ᵗ, t)',
        captionTh: 'สะท้อนจุด (0, 1) → (1, 0), (1, 2) → (2, 1) และ (2, 4) → (4, 2) ตั้งฉากข้ามเส้น y = x',
        latex: '(t,\\, 2^t) \\mapsto (2^t,\\, t)',
        startT: 0.5,
      },
      {
        titleTh: '4. เชื่อมจุดได้กราฟ y = log₂ x',
        captionTh: 'กราฟเงาสะท้อนคือ y = log₂ x ซึ่งผ่าน (1, 0) เสมอ และมีเส้นกำกับแนวตั้งที่ x = 0',
        latex: 'y = 2^x \\iff x = \\log_2 y',
        startT: 0.78,
      },
    ],
  },
  conics: {
    topicId: 'conics',
    headlineTh: 'ทำไมผลบวกระยะจากโฟกัสวงรีจึงเท่ากับ 2a เสมอ',
    subtitleTh: 'ไม่ว่าจุด P จะเคลื่อนไปตำแหน่งใดบนวงรี ผลบวกระยะทางจากโฟกัส F₁ และ F₂ จะคงที่เท่ากับ 2a',
    durationMs: 12000,
    scenes: [
      {
        titleTh: '1. ปักหมุดโฟกัส F₁ และ F₂',
        captionTh: 'วางโฟกัสสองจุดห่างจากจุดศูนย์กลางข้างละ c หน่วย แล้วขึงเส้นเชื่อมยาวรวม 2a',
        latex: 'F_1(-c, 0),\\; F_2(c, 0)',
        startT: 0,
      },
      {
        titleTh: '2. กวาดจุด P รอบวงรี (d₁ หด, d₂ ยืด)',
        captionTh: 'สังเกตระยะสีฟ้า d₁ กับสีทอง d₂ แม้แต่ละเส้นจะเปลี่ยน แต่ผลบวก d₁ + d₂ คงที่เท่าเดิมเสมอ',
        latex: 'd_1 + d_2 = 2a = 10.00',
        startT: 0.25,
      },
      {
        titleTh: '3. จุดยอดแกนโทเผยสามเหลี่ยมมุมฉาก',
        captionTh: 'เมื่อจุด P ขึ้นไปอยู่บนสุด d₁ = d₂ = a เกิดสามเหลี่ยมมุมฉากด้าน a, b, c ทันที',
        latex: 'a^2 = b^2 + c^2',
        startT: 0.58,
      },
      {
        titleTh: '4. ย้ายข้างได้สูตร c² = a² − b²',
        captionTh: 'นี่คือเหตุผลเชิงเรขาคณิตว่าทำไมวงรีต้องใช้เครื่องหมายลบ (a² − b²) ไม่สับสนกับไฮเพอร์โบลา',
        latex: 'c^2 = a^2 - b^2',
        startT: 0.82,
      },
    ],
  },
};

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function easeInOut(t: number): number {
  const c = clamp01(t);
  return c < 0.5 ? 2 * c * c : 1 - Math.pow(-2 * c + 2, 2) / 2;
}

function formatCleanNum(val: number): string {
  const rounded = Math.round(val * 10) / 10;
  if (Math.abs(rounded) < 0.05) return '0';
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}

const LOGIC_ROWS = [
  { p: true, q: true, imp: true, notP: false, alt: true },
  { p: true, q: false, imp: false, notP: false, alt: false },
  { p: false, q: true, imp: true, notP: true, alt: true },
  { p: false, q: false, imp: true, notP: true, alt: true },
] as const;

const EXP_ANCHORS: ReadonlyArray<readonly [number, number]> = [
  [0, 1],
  [1, 2],
  [2, 4],
];

function renderProofSvg(topicId: TopicId, progress: number, uid: string) {
  const t = clamp01(progress);

  if (topicId === 'sets') {
    const clipId = `proof-set-a-${uid}`;
    const mergeP = easeInOut((t - 0.05) / 0.28);
    const liftP = t > 0.55 && t < 0.8 ? easeInOut((t - 0.55) / 0.2) : 0;
    const demorgan = t >= 0.8;
    const cxA = 176 + 54 * mergeP;
    const cxB = 364 - 54 * mergeP;
    const cy = 122;
    const r = 70;
    const isOverlapping = cxB - cxA < r * 2 - 4;

    return (
      <svg viewBox="0 0 540 245" className="cinema-svg" role="img" aria-label="ภาพเคลื่อนไหวอธิบายสูตรรวมเข้าตัดออกและกฎเดอมอร์แกน">
        <defs>
          <clipPath id={clipId}>
            <circle cx={cxA} cy={cy} r={r} />
          </clipPath>
        </defs>
        <rect
          x="18"
          y="16"
          width="504"
          height="213"
          rx="12"
          fill={demorgan ? 'rgba(131, 193, 103, 0.24)' : 'rgba(27, 44, 79, 0.65)'}
          stroke={demorgan ? '#83C167' : 'rgba(241, 245, 249, 0.18)'}
          strokeWidth="2"
        />
        <text x="32" y="38" fill="#CBD5E1" fontSize="13" fontWeight="700">U</text>

        <circle
          cx={cxA}
          cy={cy}
          r={r}
          fill={demorgan ? '#101B32' : 'rgba(88, 196, 221, 0.34)'}
          stroke="#58C4DD"
          strokeWidth="2.6"
        />
        <circle
          cx={cxB}
          cy={cy}
          r={r}
          fill={demorgan ? '#101B32' : 'rgba(131, 193, 103, 0.32)'}
          stroke="#83C167"
          strokeWidth="2.6"
        />

        {!demorgan && isOverlapping ? (
          <g clipPath={`url(#${clipId})`}>
            <circle cx={cxB} cy={cy} r={r} fill="rgba(244, 208, 63, 0.68)" />
          </g>
        ) : null}

        {!demorgan && isOverlapping && liftP <= 0.05 ? (
          <text x="270" y={cy + 5} fill="#101B32" fontSize="12" fontWeight="800" textAnchor="middle">
            A ∩ B (×2)
          </text>
        ) : null}

        {liftP > 0.05 ? (
          <g transform={`translate(270, ${cy - 44 * liftP})`} opacity={liftP}>
            <rect x="-56" y="-16" width="112" height="32" rx="16" fill="#101B32" stroke="#FC6255" strokeWidth="2" />
            <text x="0" y="5" fill="#FC6255" fontSize="12" fontWeight="700" textAnchor="middle">
              − n(A ∩ B)
            </text>
          </g>
        ) : null}

        <text x={cxA - 28} y={cy + 6} fill="#F1F5F9" fontSize="16" fontWeight="700" textAnchor="middle">A</text>
        <text x={cxB + 28} y={cy + 6} fill="#F1F5F9" fontSize="16" fontWeight="700" textAnchor="middle">B</text>
        {demorgan ? (
          <text x="442" y="212" fill="#83C167" fontSize="13" fontWeight="700" textAnchor="middle">
            (A ∪ B)&prime; = A&prime; ∩ B&prime;
          </text>
        ) : null}
      </svg>
    );
  }

  if (topicId === 'logic') {
    const impP = easeInOut((t - 0.16) / 0.18);
    const flipP = easeInOut((t - 0.48) / 0.16);
    const orP = easeInOut((t - 0.64) / 0.16);
    const matchP = easeInOut((t - 0.8) / 0.14);

    const renderTruthPill = (x: number, y: number, val: boolean, emphasis = false) => (
      <g>
        <rect
          x={x - 15}
          y={y - 12}
          width="30"
          height="24"
          rx="6"
          fill={val ? 'rgba(131, 193, 103, 0.22)' : 'rgba(252, 98, 85, 0.28)'}
          stroke={val ? '#83C167' : '#FC6255'}
          strokeWidth={emphasis ? '2.2' : '1.4'}
        />
        <text
          x={x}
          y={y + 4.5}
          fill={val ? '#83C167' : '#FC6255'}
          fontSize="12.5"
          fontWeight="700"
          textAnchor="middle"
        >
          {val ? 'T' : 'F'}
        </text>
      </g>
    );

    return (
      <svg viewBox="0 0 540 245" className="cinema-svg" role="img" aria-label="ภาพเคลื่อนไหวตารางค่าความจริงพิสูจน์ว่า p แล้ว q สมมูลกับ นิเสธ p หรือ q">
        {/* Left Truth Table Panel */}
        <rect
          x="16"
          y="18"
          width="338"
          height="209"
          rx="10"
          fill="rgba(27, 44, 79, 0.68)"
          stroke="rgba(241, 245, 249, 0.16)"
          strokeWidth="1.5"
        />

        {/* Table Column Headers */}
        <text x="46" y="42" fill="#CBD5E1" fontSize="13" fontWeight="700" textAnchor="middle">p</text>
        <text x="92" y="42" fill="#CBD5E1" fontSize="13" fontWeight="700" textAnchor="middle">q</text>
        <text
          x="154"
          y="42"
          fill="#58C4DD"
          fontSize="13"
          fontWeight="700"
          textAnchor="middle"
          opacity={0.45 + 0.55 * impP}
        >
          p → q
        </text>
        {flipP > 0.02 ? (
          <text x="218" y="42" fill="#F4D03F" fontSize="13" fontWeight="700" textAnchor="middle" opacity={flipP}>
            ~p
          </text>
        ) : null}
        {orP > 0.02 ? (
          <text x="294" y="42" fill="#83C167" fontSize="13" fontWeight="700" textAnchor="middle" opacity={orP}>
            ~p ∨ q
          </text>
        ) : null}

        {/* Curved flip indicator p -> ~p */}
        {flipP > 0.05 && matchP < 0.9 ? (
          <path
            d="M 52 26 Q 135 6 210 26"
            fill="none"
            stroke="#F4D03F"
            strokeWidth="1.5"
            strokeDasharray="3 3"
            opacity={flipP * (1 - matchP * 0.5)}
          />
        ) : null}

        <line x1="26" y1="53" x2="344" y2="53" stroke="rgba(241, 245, 249, 0.16)" strokeWidth="1.2" />

        {/* 4 Truth Table Rows */}
        {LOGIC_ROWS.map((row, idx) => {
          const cy = 77 + idx * 40;
          const isOnlyFalse = idx === 1;
          return (
            <g key={`${String(row.p)}-${String(row.q)}`}>
              {isOnlyFalse && impP > 0.05 ? (
                <rect
                  x="24"
                  y={cy - 17}
                  width="322"
                  height="34"
                  rx="7"
                  fill={`rgba(252, 98, 85, ${(0.16 * impP).toFixed(2)})`}
                  stroke={`rgba(252, 98, 85, ${(0.75 * impP).toFixed(2)})`}
                  strokeWidth="1.4"
                />
              ) : null}

              {renderTruthPill(46, cy, row.p, false)}
              {renderTruthPill(92, cy, row.q, false)}

              <g opacity={0.35 + 0.65 * impP}>
                {renderTruthPill(154, cy, row.imp, isOnlyFalse && impP > 0.5)}
              </g>

              {flipP > 0.02 ? (
                <g opacity={flipP} transform={`translate(${(1 - flipP) * -14}, 0)`}>
                  <rect
                    x={218 - 15}
                    y={cy - 12}
                    width="30"
                    height="24"
                    rx="6"
                    fill="rgba(244, 208, 63, 0.16)"
                    stroke="#F4D03F"
                    strokeWidth="1.4"
                  />
                  <text x="218" y={cy + 4.5} fill="#F4D03F" fontSize="12.5" fontWeight="700" textAnchor="middle">
                    {row.notP ? 'T' : 'F'}
                  </text>
                </g>
              ) : null}

              {orP > 0.02 ? (
                <g opacity={orP} transform={`translate(${(1 - orP) * -10}, 0)`}>
                  {renderTruthPill(294, cy, row.alt, isOnlyFalse && orP > 0.5)}
                </g>
              ) : null}

              {matchP > 0.05 ? (
                <text
                  x="256"
                  y={cy + 4.5}
                  fill="#83C167"
                  fontSize="13"
                  fontWeight="700"
                  textAnchor="middle"
                  opacity={matchP}
                >
                  ≡
                </text>
              ) : null}
            </g>
          );
        })}

        {/* Right Switch Transformation Card */}
        <g transform="translate(366, 18)">
          <rect
            x="0"
            y="0"
            width="158"
            height="209"
            rx="10"
            fill="rgba(27, 44, 79, 0.68)"
            stroke={matchP > 0.4 ? '#83C167' : 'rgba(241, 245, 249, 0.16)'}
            strokeWidth="1.5"
          />
          <text x="79" y="28" fill="#F1F5F9" fontSize="12.5" fontWeight="700" textAnchor="middle">
            สวิตช์กรณีเท็จเดียว
          </text>
          <line x1="14" y1="40" x2="144" y2="40" stroke="rgba(241, 245, 249, 0.14)" />

          {/* Active case diagram */}
          {flipP < 0.45 ? (
            <g>
              <text x="79" y="64" fill="#94A3B8" fontSize="11.5" textAnchor="middle">
                ตรวจสอบแถว (T, F)
              </text>
              <rect x="20" y="78" width="46" height="28" rx="6" fill="rgba(131, 193, 103, 0.2)" stroke="#83C167" strokeWidth="1.6" />
              <text x="43" y="96" fill="#83C167" fontSize="12" fontWeight="700" textAnchor="middle">p = T</text>

              <text x="79" y="97" fill="#58C4DD" fontSize="15" fontWeight="700" textAnchor="middle">→</text>

              <rect x="92" y="78" width="46" height="28" rx="6" fill="rgba(252, 98, 85, 0.24)" stroke="#FC6255" strokeWidth="1.6" />
              <text x="115" y="96" fill="#FC6255" fontSize="12" fontWeight="700" textAnchor="middle">q = F</text>

              <line x1="79" y1="112" x2="79" y2="128" stroke="#FC6255" strokeWidth="1.8" />
              <rect x="28" y="132" width="102" height="30" rx="8" fill="rgba(252, 98, 85, 0.26)" stroke="#FC6255" strokeWidth="1.8" />
              <text x="79" y="151" fill="#FC6255" fontSize="12.5" fontWeight="700" textAnchor="middle">
                ผลลัพธ์ = F
              </text>
              <text x="79" y="186" fill="#CBD5E1" fontSize="11" textAnchor="middle">
                อีก 3 แถวเป็นจริง (T) ทั้งหมด
              </text>
            </g>
          ) : (
            <g>
              <text x="79" y="64" fill="#F4D03F" fontSize="11.5" fontWeight="600" textAnchor="middle">
                พลิก p เป็น ~p แล้วเชื่อม ∨
              </text>
              <rect x="16" y="78" width="52" height="28" rx="6" fill="rgba(244, 208, 63, 0.2)" stroke="#F4D03F" strokeWidth="1.6" />
              <text x="42" y="96" fill="#F4D03F" fontSize="11.5" fontWeight="700" textAnchor="middle">~p = F</text>

              <text x="79" y="97" fill="#83C167" fontSize="15" fontWeight="700" textAnchor="middle">∨</text>

              <rect x="90" y="78" width="52" height="28" rx="6" fill="rgba(252, 98, 85, 0.24)" stroke="#FC6255" strokeWidth="1.6" />
              <text x="116" y="96" fill="#FC6255" fontSize="11.5" fontWeight="700" textAnchor="middle">q = F</text>

              <line x1="79" y1="112" x2="79" y2="128" stroke="#FC6255" strokeWidth="1.8" />
              <rect x="26" y="132" width="106" height="28" rx="8" fill="rgba(252, 98, 85, 0.26)" stroke="#FC6255" strokeWidth="1.6" />
              <text x="79" y="150" fill="#FC6255" fontSize="12" fontWeight="700" textAnchor="middle">
                F ∨ F = F เช่นกัน
              </text>

              {matchP > 0.15 ? (
                <g opacity={matchP}>
                  <rect x="14" y="170" width="130" height="28" rx="14" fill="rgba(131, 193, 103, 0.22)" stroke="#83C167" strokeWidth="1.5" />
                  <text x="79" y="188" fill="#83C167" fontSize="11.5" fontWeight="700" textAnchor="middle">
                    T, F, T, T ตรงกันเป๊ะ!
                  </text>
                </g>
              ) : (
                <text x="79" y="186" fill="#CBD5E1" fontSize="11" textAnchor="middle">
                  เทียบผลลัพธ์ทีละแถว
                </text>
              )}
            </g>
          )}
        </g>
      </svg>
    );
  }

  if (topicId === 'real-numbers') {
    const a = 2;
    const maxR = 3;
    const expandP = easeInOut((t - 0.12) / 0.34);
    const curR = maxR * expandP;
    const leftBound = a - curR;
    const rightBound = a + curR;

    const xMin = -3.4;
    const xMax = 7.4;
    const yLine = 156;
    const sx = (val: number) => 32 + ((val - xMin) / (xMax - xMin)) * 476;

    const showPoint = t >= 0.48;
    const ptPhase = clamp01((t - 0.48) / 0.48);
    const xVal = a + 2.35 * Math.sin(ptPhase * Math.PI * 1.65);
    const dist = Math.abs(xVal - a);
    const midCaliperX = Math.max(96, Math.min(444, (sx(a) + sx(xVal)) / 2));

    return (
      <svg viewBox="0 0 540 245" className="cinema-svg" role="img" aria-label="ภาพเคลื่อนไหวเส้นจำนวนแสดงช่วงเปิดของอสมการค่าสัมบูรณ์">
        {/* Top Readout Strip */}
        <rect
          x="22"
          y="16"
          width="496"
          height="42"
          rx="8"
          fill="rgba(27, 44, 79, 0.72)"
          stroke="rgba(241, 245, 249, 0.16)"
          strokeWidth="1.4"
        />
        <text x="40" y="42" fill="#F4D03F" fontSize="12.5" fontWeight="700">
          จุดกึ่งกลาง a = 2
        </text>
        <text x="206" y="42" fill="#58C4DD" fontSize="12.5" fontWeight="700">
          รัศมี r = {curR.toFixed(1)}
        </text>
        <text x="336" y="42" fill="#83C167" fontSize="12.5" fontWeight="700">
          ช่วงเปิด ({formatCleanNum(leftBound)}, {formatCleanNum(rightBound)})
        </text>

        {/* Symmetric Open Interval Ribbon */}
        {curR > 0.08 ? (
          <g>
            <rect
              x={sx(leftBound)}
              y="102"
              width={sx(rightBound) - sx(leftBound)}
              height="54"
              rx="4"
              fill="rgba(88, 196, 221, 0.14)"
            />
            {/* Radius bracket lines */}
            <line x1={sx(a) - 3} y1="90" x2={sx(leftBound) + 4} y2="90" stroke="#58C4DD" strokeWidth="1.8" strokeDasharray="3 3" />
            <line x1={sx(a) + 3} y1="90" x2={sx(rightBound) - 4} y2="90" stroke="#58C4DD" strokeWidth="1.8" strokeDasharray="3 3" />
            {curR > 0.9 ? (
              <>
                <text x={(sx(a) + sx(leftBound)) / 2} y="82" fill="#58C4DD" fontSize="11.5" fontWeight="700" textAnchor="middle">
                  −r ({formatCleanNum(-curR)})
                </text>
                <text x={(sx(a) + sx(rightBound)) / 2} y="82" fill="#58C4DD" fontSize="11.5" fontWeight="700" textAnchor="middle">
                  +r (+{formatCleanNum(curR)})
                </text>
              </>
            ) : null}
          </g>
        ) : null}

        {/* Base Number Line */}
        <line x1="22" y1={yLine} x2="518" y2={yLine} stroke="rgba(241, 245, 249, 0.36)" strokeWidth="2" />
        <polygon points="518,156 510,151 510,161" fill="rgba(241, 245, 249, 0.5)" />
        <polygon points="22,156 30,151 30,161" fill="rgba(241, 245, 249, 0.5)" />

        {/* Ticks -3 .. 7 */}
        {[-3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7].map((tick) => {
          const isCenter = tick === a;
          const isEdge = expandP > 0.9 && (tick === -1 || tick === 5);
          return (
            <g key={tick}>
              <line
                x1={sx(tick)}
                y1={yLine - 6}
                x2={sx(tick)}
                y2={yLine + 6}
                stroke={isCenter ? '#F4D03F' : isEdge ? '#58C4DD' : '#94A3B8'}
                strokeWidth={isCenter || isEdge ? '2' : '1.2'}
              />
              <text
                x={sx(tick)}
                y={yLine + 24}
                fill={isCenter ? '#F4D03F' : isEdge ? '#58C4DD' : '#94A3B8'}
                fontSize="12"
                fontWeight={isCenter || isEdge ? '700' : '500'}
                textAnchor="middle"
              >
                {tick < 0 ? `−${Math.abs(tick)}` : tick}
              </text>
            </g>
          );
        })}

        {/* Active Open Interval Bar + Open Hollow Endpoints */}
        {curR > 0.08 ? (
          <g>
            <line
              x1={sx(leftBound)}
              y1={yLine}
              x2={sx(rightBound)}
              y2={yLine}
              stroke="#58C4DD"
              strokeWidth="4.2"
            />
            <circle cx={sx(leftBound)} cy={yLine} r="6.5" fill="#101B32" stroke="#58C4DD" strokeWidth="2.8" />
            <circle cx={sx(rightBound)} cy={yLine} r="6.5" fill="#101B32" stroke="#58C4DD" strokeWidth="2.8" />
          </g>
        ) : null}

        {/* Center Anchor a = 2 */}
        <circle cx={sx(a)} cy={yLine} r="5.5" fill="#F4D03F" stroke="#101B32" strokeWidth="2" />

        {/* Moving Test Point x & Live Distance Caliper */}
        {showPoint ? (
          <g>
            <line x1={sx(a)} y1="128" x2={sx(xVal)} y2="128" stroke="#83C167" strokeWidth="3" />
            <line x1={sx(a)} y1="128" x2={sx(a)} y2={yLine - 6} stroke="#83C167" strokeWidth="1.4" strokeDasharray="3 2" />
            <line x1={sx(xVal)} y1="128" x2={sx(xVal)} y2={yLine - 6} stroke="#83C167" strokeWidth="1.4" strokeDasharray="3 2" />
            <circle cx={sx(xVal)} cy={yLine} r="6" fill="#83C167" stroke="#101B32" strokeWidth="2" />

            <rect
              x={midCaliperX - 74}
              y="100"
              width="148"
              height="24"
              rx="12"
              fill="#101B32"
              stroke="#83C167"
              strokeWidth="1.6"
            />
            <text x={midCaliperX} y="116" fill="#83C167" fontSize="11.5" fontWeight="700" textAnchor="middle">
              |x − 2| = {dist.toFixed(2)} &lt; 3
            </text>
          </g>
        ) : null}

        {/* Bottom Caption inside SVG */}
        <text x="270" y="218" fill="#CBD5E1" fontSize="12" textAnchor="middle">
          {expandP > 0.85
            ? 'จุดปลายโปร่งที่ −1 และ 5 แสดงว่าไม่รวมจุดปลาย (เครื่องหมาย <)'
            : 'กำลังขยายระยะห่างจากจุดกึ่งกลาง a = 2 ออกซ้ายและขวาเท่าๆ กัน'}
        </text>
      </svg>
    );
  }

  if (topicId === 'functions-quadratic') {
    const splitP = easeInOut((t - 0.18) / 0.32);
    const cornerP = easeInOut((t - 0.56) / 0.28);
    const s = 112;
    const w = 44;
    const x0 = 60;
    const y0 = 32;

    const strip2X = x0 + (s + w) * (1 - splitP);
    const strip2Y = y0 + s * splitP;
    const strip2W = w + (s - w) * splitP;
    const strip2H = s - (s - w) * splitP;

    return (
      <svg viewBox="0 0 540 245" className="cinema-svg" role="img" aria-label="ภาพเคลื่อนไหวจัดรูปกำลังสองสมบูรณ์เชิงเรขาคณิต">
        <rect x={x0} y={y0} width={s} height={s} fill="rgba(88, 196, 221, 0.2)" stroke="#58C4DD" strokeWidth="2.4" />
        <text x={x0 + s / 2} y={y0 + s / 2 + 6} fill="#58C4DD" fontSize="20" fontWeight="700" textAnchor="middle">
          x²
        </text>
        <text x={x0 + s / 2} y={y0 - 10} fill="#CBD5E1" fontSize="12" textAnchor="middle">x</text>

        <rect x={x0 + s} y={y0} width={w} height={s} fill="rgba(131, 193, 103, 0.24)" stroke="#83C167" strokeWidth="2" />
        <text x={x0 + s + w / 2} y={y0 + s / 2 + 5} fill="#83C167" fontSize="14" fontWeight="700" textAnchor="middle">
          3x
        </text>
        <text x={x0 + s + w / 2} y={y0 - 10} fill="#83C167" fontSize="12" fontWeight="700" textAnchor="middle">3</text>

        <rect
          x={strip2X}
          y={strip2Y}
          width={strip2W}
          height={strip2H}
          fill="rgba(131, 193, 103, 0.24)"
          stroke="#83C167"
          strokeWidth="2"
        />
        <text
          x={strip2X + strip2W / 2}
          y={strip2Y + strip2H / 2 + 5}
          fill="#83C167"
          fontSize="14"
          fontWeight="700"
          textAnchor="middle"
        >
          3x
        </text>

        {cornerP > 0.02 ? (
          <g transform={`translate(${(1 - cornerP) * 70}, ${(1 - cornerP) * 24})`} opacity={cornerP}>
            <rect
              x={x0 + s}
              y={y0 + s}
              width={w}
              height={w}
              fill="rgba(244, 208, 63, 0.36)"
              stroke="#F4D03F"
              strokeWidth="2.4"
            />
            <text x={x0 + s + w / 2} y={y0 + s + w / 2 + 5} fill="#F4D03F" fontSize="15" fontWeight="700" textAnchor="middle">
              +9
            </text>
          </g>
        ) : splitP > 0.7 ? (
          <rect
            x={x0 + s}
            y={y0 + s}
            width={w}
            height={w}
            fill="none"
            stroke="#F4D03F"
            strokeWidth="1.8"
            strokeDasharray="4 4"
          />
        ) : null}

        <g transform="translate(285, 34)">
          <rect x="0" y="0" width="232" height="174" rx="10" fill="rgba(27, 44, 79, 0.72)" stroke="rgba(241, 245, 249, 0.16)" />
          <text x="16" y="30" fill="#F1F5F9" fontSize="13" fontWeight="700">
            เรขาคณิตกำลังสองสมบูรณ์
          </text>
          <text x="16" y="60" fill="#58C4DD" fontSize="13">ด้านเดิม = x (พื้นที่ x²)</text>
          <text x="16" y="88" fill="#83C167" fontSize="13">ผ่าครึ่ง 6x = 3x + 3x</text>
          <text x="16" y="116" fill="#F4D03F" fontSize="13" fontWeight="700">
            เติมมุม (b/2)² = 3² = 9
          </text>
          <text x="16" y="150" fill="#F1F5F9" fontSize="14" fontWeight="700">
            = (x + 3)² − 9
          </text>
        </g>
      </svg>
    );
  }

  if (topicId === 'exp-log') {
    const plotClipId = `proof-explog-${uid}`;
    const xLeft = 40;
    const yTop = 14;
    const size = 216; // Exact 1:1 pixel ratio so reflection across y = x is truly perpendicular
    const minVal = -1.5;
    const span = 6.0;
    const sx = (v: number) => xLeft + ((v - minVal) / span) * size;
    const sy = (v: number) => yTop + size - ((v - minVal) / span) * size;

    const expDrawP = easeInOut(t / 0.24);
    const mirrorP = easeInOut((t - 0.24) / 0.22);
    const flipP = easeInOut((t - 0.48) / 0.28);
    const logDrawP = easeInOut((t - 0.72) / 0.24);

    const uMin = -1.5;
    const uMax = 2.15;
    const expEndU = uMin + (uMax - uMin) * expDrawP;
    const logEndU = uMin + (uMax - uMin) * logDrawP;

    const expPts: string[] = [];
    for (let u = uMin; u <= expEndU + 0.001; u += 0.08) {
      const clampedU = Math.min(u, expEndU);
      expPts.push(`${sx(clampedU).toFixed(1)},${sy(Math.pow(2, clampedU)).toFixed(1)}`);
    }

    const logPts: string[] = [];
    if (logDrawP > 0.02) {
      for (let u = uMin; u <= logEndU + 0.001; u += 0.08) {
        const clampedU = Math.min(u, logEndU);
        logPts.push(`${sx(Math.pow(2, clampedU)).toFixed(1)},${sy(clampedU).toFixed(1)}`);
      }
    }

    const mirrorEnd = minVal + span * mirrorP;

    return (
      <svg viewBox="0 0 540 245" className="cinema-svg" role="img" aria-label="ภาพเคลื่อนไหวสะท้อนกราฟ 2 กำลัง x ข้ามเส้นตรง y เท่ากับ x เป็นกราฟลอการิทึมฐาน 2">
        <defs>
          <clipPath id={plotClipId}>
            <rect x={xLeft} y={yTop} width={size} height={size} rx="6" />
          </clipPath>
        </defs>

        {/* Coordinate Plot Frame */}
        <rect
          x={xLeft}
          y={yTop}
          width={size}
          height={size}
          rx="6"
          fill="rgba(27, 44, 79, 0.45)"
          stroke="rgba(241, 245, 249, 0.16)"
          strokeWidth="1.2"
        />

        {/* Grid & Axes */}
        <g clipPath={`url(#${plotClipId})`}>
          {[1, 2, 3, 4].map((g) => (
            <g key={g}>
              <line x1={sx(g)} y1={yTop} x2={sx(g)} y2={yTop + size} stroke="rgba(241, 245, 249, 0.07)" strokeWidth="1" />
              <line x1={xLeft} y1={sy(g)} x2={xLeft + size} y2={sy(g)} stroke="rgba(241, 245, 249, 0.07)" strokeWidth="1" />
            </g>
          ))}
          <line x1={xLeft} y1={sy(0)} x2={xLeft + size} y2={sy(0)} stroke="rgba(241, 245, 249, 0.34)" strokeWidth="1.4" />
          <line x1={sx(0)} y1={yTop} x2={sx(0)} y2={yTop + size} stroke="rgba(241, 245, 249, 0.34)" strokeWidth="1.4" />

          {/* Mirror Line y = x */}
          {mirrorP > 0.02 ? (
            <line
              x1={sx(minVal)}
              y1={sy(minVal)}
              x2={sx(mirrorEnd)}
              y2={sy(mirrorEnd)}
              stroke="#F4D03F"
              strokeWidth="1.8"
              strokeDasharray="5 4"
            />
          ) : null}

          {/* Exponential curve y = 2^x */}
          {expPts.length > 1 ? (
            <polyline fill="none" stroke="#58C4DD" strokeWidth="2.8" strokeLinecap="round" points={expPts.join(' ')} />
          ) : null}

          {/* Logarithmic curve y = log_2 x */}
          {logPts.length > 1 ? (
            <polyline fill="none" stroke="#83C167" strokeWidth="2.8" strokeLinecap="round" points={logPts.join(' ')} />
          ) : null}

          {/* Anchor points + animated perpendicular reflections */}
          {EXP_ANCHORS.map(([px, py]) => {
            const visibleExp = expEndU >= px - 0.05;
            if (!visibleExp) return null;
            const curX = px + (py - px) * flipP;
            const curY = py + (px - py) * flipP;
            return (
              <g key={`${px}-${py}`}>
                {flipP > 0.02 ? (
                  <>
                    <line
                      x1={sx(px)}
                      y1={sy(py)}
                      x2={sx(curX)}
                      y2={sy(curY)}
                      stroke="rgba(244, 208, 63, 0.65)"
                      strokeWidth="1.5"
                      strokeDasharray="3 3"
                    />
                    <circle cx={sx(curX)} cy={sy(curY)} r="4.8" fill="#83C167" stroke="#101B32" strokeWidth="1.6" />
                  </>
                ) : null}
                <circle cx={sx(px)} cy={sy(py)} r="4.8" fill="#58C4DD" stroke="#101B32" strokeWidth="1.6" />
              </g>
            );
          })}
        </g>

        {/* Axis labels */}
        <text x={xLeft + size - 10} y={sy(0) - 6} fill="#94A3B8" fontSize="11.5" fontWeight="600">x</text>
        <text x={sx(0) + 8} y={yTop + 14} fill="#94A3B8" fontSize="11.5" fontWeight="600">y</text>
        {mirrorP > 0.7 ? (
          <text x={xLeft + size - 36} y={yTop + 26} fill="#F4D03F" fontSize="11.5" fontWeight="700">y = x</text>
        ) : null}

        {/* Right Coordinate Reflection Panel */}
        <g transform="translate(282, 18)">
          <rect
            x="0"
            y="0"
            width="240"
            height="209"
            rx="10"
            fill="rgba(27, 44, 79, 0.68)"
            stroke="rgba(241, 245, 249, 0.16)"
            strokeWidth="1.4"
          />
          <text x="16" y="28" fill="#F1F5F9" fontSize="13" fontWeight="700">
            การสลับพิกัดข้ามเส้น y = x
          </text>

          <line x1="16" y1="48" x2="36" y2="48" stroke="#58C4DD" strokeWidth="3" />
          <text x="44" y="52" fill="#58C4DD" fontSize="12" fontWeight="600">y = 2ˣ  (ผ่าน (0, 1))</text>

          <line x1="16" y1="70" x2="36" y2="70" stroke="#F4D03F" strokeWidth="2" strokeDasharray="4 3" />
          <text x="44" y="74" fill="#F4D03F" fontSize="12" fontWeight="600">เส้นกระจกสะท้อน y = x</text>

          <line x1="16" y1="92" x2="36" y2="92" stroke="#83C167" strokeWidth="3" />
          <text x="44" y="96" fill="#83C167" fontSize="12" fontWeight="600">y = log₂ x  (ผ่าน (1, 0))</text>

          <line x1="16" y1="110" x2="224" y2="110" stroke="rgba(241, 245, 249, 0.14)" />

          {EXP_ANCHORS.map(([px, py], idx) => (
            <g key={`pair-${px}`} transform={`translate(16, ${132 + idx * 22})`}>
              <text x="0" y="0" fill="#58C4DD" fontSize="12.5" fontWeight="700">
                ({px}, {py})
              </text>
              <text x="64" y="0" fill="#F4D03F" fontSize="12.5" fontWeight="700" opacity={0.35 + 0.65 * flipP}>
                ↦
              </text>
              <text x="90" y="0" fill="#83C167" fontSize="12.5" fontWeight="700" opacity={0.25 + 0.75 * flipP}>
                ({py}, {px})
              </text>
            </g>
          ))}

          <text x="16" y="198" fill="#CBD5E1" fontSize="11">
            เงื่อนไขสลับกัน: y &gt; 0 ของ 2ˣ ↦ x &gt; 0 ของ log₂ x
          </text>
        </g>
      </svg>
    );
  }

  // Conics: Pin-and-string ellipse locus (a = 5, b = 3, c = 4 => d1 + d2 = 10 ALWAYS)
  const cx = 270;
  const cy = 122;
  const scale = 30;
  const a = 5;
  const b = 3;
  const c = 4;
  const angle = t < 0.72 ? (t / 0.72) * Math.PI * 1.5 : Math.PI * 0.5;
  const px = a * Math.cos(angle);
  const py = b * Math.sin(angle);
  const d1 = Math.hypot(px + c, py);
  const d2 = Math.hypot(px - c, py);
  const sx = (x: number) => cx + x * scale;
  const sy = (y: number) => cy - y * scale;

  return (
    <svg viewBox="0 0 540 245" className="cinema-svg" role="img" aria-label="ภาพเคลื่อนไหวเส้นเชื่อมโฟกัสของวงรีแสดงผลบวกระยะทางคงที่">
      <line x1="40" y1={cy} x2="500" y2={cy} stroke="rgba(241,245,249,0.22)" strokeWidth="1.2" />
      <line x1={cx} y1="18" x2={cx} y2="226" stroke="rgba(241,245,249,0.22)" strokeWidth="1.2" />
      <ellipse
        cx={cx}
        cy={cy}
        rx={a * scale}
        ry={b * scale}
        fill="rgba(88, 196, 221, 0.08)"
        stroke="#58C4DD"
        strokeWidth="2.4"
      />

      {t >= 0.72 ? (
        <polygon
          points={`${sx(0)},${sy(0)} ${sx(c)},${sy(0)} ${sx(0)},${sy(b)}`}
          fill="rgba(244, 208, 63, 0.22)"
          stroke="#F4D03F"
          strokeWidth="2"
        />
      ) : null}

      <line x1={sx(-c)} y1={sy(0)} x2={sx(px)} y2={sy(py)} stroke="#58C4DD" strokeWidth="2.8" />
      <line x1={sx(c)} y1={sy(0)} x2={sx(px)} y2={sy(py)} stroke="#F4D03F" strokeWidth="2.8" />

      <circle cx={sx(-c)} cy={sy(0)} r="5.5" fill="#FC6255" />
      <circle cx={sx(c)} cy={sy(0)} r="5.5" fill="#FC6255" />
      <text x={sx(-c)} y={sy(0) + 18} fill="#FC6255" fontSize="12" fontWeight="700" textAnchor="middle">F₁(−4, 0)</text>
      <text x={sx(c)} y={sy(0) + 18} fill="#FC6255" fontSize="12" fontWeight="700" textAnchor="middle">F₂(4, 0)</text>

      <circle cx={sx(px)} cy={sy(py)} r="6" fill="#83C167" stroke="#101B32" strokeWidth="2" />

      <text x="20" y="28" fill="#58C4DD" fontSize="12" fontWeight="700">d₁ = {d1.toFixed(2)}</text>
      <text x="115" y="28" fill="#F4D03F" fontSize="12" fontWeight="700">d₂ = {d2.toFixed(2)}</text>
      <text x="220" y="28" fill="#83C167" fontSize="13" fontWeight="700">
        d₁ + d₂ = {(d1 + d2).toFixed(2)} = 2a (คงที่)
      </text>
    </svg>
  );
}

export interface VisualProofCinemaProps {
  topicId: TopicId;
  headingLevel?: 'h2' | 'h3';
}

/**
 * Interactive animated visual intuition player for all 6 Grade 10 (ม.4) chapters.
 * Provides synchronized SVG geometry, interactive timeline scrubber, 4 step chapters,
 * and KaTeX formulas with concise Thai explanations.
 */
export function VisualProofCinema({ topicId, headingLevel = 'h2' }: VisualProofCinemaProps) {
  const rawUid = useId();
  const uid = rawUid.replace(/[^a-zA-Z0-9_-]/g, '');
  const config = CHAPTER_PROOFS[topicId];
  const [progress, setProgress] = useState<number>(0.32);
  const [playing, setPlaying] = useState<boolean>(false);
  const [speed, setSpeed] = useState<number>(1);
  const lastFrameRef = useRef<number | null>(null);

  useEffect(() => {
    setProgress(0.32);
    setPlaying(false);
    lastFrameRef.current = null;
  }, [topicId]);

  useEffect(() => {
    if (!playing) {
      lastFrameRef.current = null;
      return;
    }

    let rafId = 0;
    const tick = (now: number) => {
      if (lastFrameRef.current !== null) {
        const dt = now - lastFrameRef.current;
        setProgress((prev) => {
          const next = prev + (dt * speed) / config.durationMs;
          if (next >= 1) {
            setPlaying(false);
            return 1;
          }
          return next;
        });
      }
      lastFrameRef.current = now;
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [playing, speed, config.durationMs]);

  const activeSceneIdx = useMemo(() => {
    let idx = 0;
    for (let i = 0; i < config.scenes.length; i += 1) {
      if (progress >= config.scenes[i].startT - 0.001) idx = i;
    }
    return idx;
  }, [config.scenes, progress]);

  const activeScene = config.scenes[activeSceneIdx];
  const HeadingTag = headingLevel;

  const handleTogglePlay = () => {
    if (progress >= 0.99) {
      setProgress(0);
      setPlaying(true);
      return;
    }
    setPlaying((p) => !p);
  };

  const jumpToScene = (idx: number) => {
    const safeIdx = Math.max(0, Math.min(config.scenes.length - 1, idx));
    setPlaying(false);
    setProgress(config.scenes[safeIdx].startT + 0.04);
  };

  return (
    <section
      id="note-visual-proof"
      className="visual-cinema"
      data-testid={`visual-proof-cinema-${topicId}`}
      aria-label={config.headlineTh}
    >
      <header className="visual-cinema__header">
        <div>
          <span className="visual-cinema__eyebrow">
            <Layers size={14} aria-hidden="true" />
            <span>ภาพเคลื่อนไหวอธิบายที่มา · เห็นภาพก่อนจำสูตร</span>
          </span>
          <HeadingTag className="visual-cinema__title">{config.headlineTh}</HeadingTag>
          <p className="visual-cinema__subtitle">{config.subtitleTh}</p>
        </div>
      </header>

      <div className="visual-cinema__stage" data-testid="visual-proof-cinema">
        {renderProofSvg(topicId, progress, uid)}

        <div className="visual-cinema__caption-bar">
          <div className="visual-cinema__eq">
            <MathFormula latex={activeScene.latex} />
          </div>
          <p className="visual-cinema__caption">{activeScene.captionTh}</p>
        </div>
      </div>

      {/* Transport controls + scrubber */}
      <div className="visual-cinema__controls">
        <div className="visual-cinema__buttons">
          <button
            type="button"
            className="cinema-btn cinema-btn--primary"
            data-testid="cinema-play-toggle"
            onClick={handleTogglePlay}
          >
            {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
            <span>{playing ? 'หยุดชั่วคราว' : progress >= 0.99 ? 'เล่นซ้ำ' : 'เล่นภาพเคลื่อนไหว'}</span>
          </button>

          <button
            type="button"
            className="cinema-btn"
            aria-label="ขั้นตอนก่อนหน้า"
            onClick={() => jumpToScene(activeSceneIdx - 1)}
          >
            <SkipBack size={14} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="cinema-btn"
            aria-label="ขั้นตอนถัดไป"
            onClick={() => jumpToScene(activeSceneIdx + 1)}
          >
            <SkipForward size={14} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="cinema-btn"
            aria-label="เริ่มใหม่"
            onClick={() => {
              setPlaying(false);
              setProgress(0);
            }}
          >
            <RotateCcw size={14} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="cinema-btn tabular-nums"
            aria-label="ปรับความเร็วภาพเคลื่อนไหว"
            onClick={() => setSpeed((prev) => (prev === 1 ? 1.5 : prev === 1.5 ? 0.5 : 1))}
          >
            {speed}×
          </button>
        </div>

        <label className="visual-cinema__scrubber">
          <span className="sr-only">เลื่อนช่วงเวลาภาพเคลื่อนไหวอธิบายที่มา</span>
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={Math.round(progress * 100)}
            onChange={(e) => {
              setPlaying(false);
              setProgress(Number(e.target.value) / 100);
            }}
          />
          <span className="tabular-nums">{Math.round(progress * 100)}%</span>
        </label>
      </div>

      {/* 4 Synchronized Step Chapters */}
      <div className="visual-cinema__scenes" role="tablist" aria-label="เลือกขั้นตอนอธิบายที่มา">
        {config.scenes.map((scene, idx) => (
          <button
            key={scene.titleTh}
            type="button"
            role="tab"
            aria-selected={idx === activeSceneIdx}
            className={`visual-cinema__scene-btn ${idx === activeSceneIdx ? 'is-active' : ''}`}
            onClick={() => jumpToScene(idx)}
          >
            {scene.titleTh}
          </button>
        ))}
      </div>
    </section>
  );
}
