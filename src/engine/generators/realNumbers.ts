import type { Difficulty, ProceduralQuestion } from '../../types';
import { createSeededRng, normalizeSeed } from '../prng';
import {
  buildOmrNumericSpec,
  buildUniqueMcqOptions,
  deriveSeed,
  formatFractionLatex,
  formatLinearShift,
  formatPolyTerms,
} from './helpers';

const NONZERO_K_POOL = [-3, -2, -1, 1, 2, 3] as const;
const NONZERO_A_POOL = [-4, -3, -2, -1, 1, 2, 3, 4] as const;
const NONZERO_B_POOL = [-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6] as const;
const NONZERO_C_POOL = [-9, -8, -7, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 8, 9] as const;
const ABS_CENTER_POOL = [-8, -7, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 8] as const;

function formatSignedSum(terms: readonly number[]): string {
  return terms
    .map((val, idx) => {
      if (idx === 0) return String(val);
      return val >= 0 ? `+ ${val}` : `- ${Math.abs(val)}`;
    })
    .join(' ');
}

function formatCubicSubstitution(a: number, b: number, c: number, k: number): string {
  const kParen = `(${k})`;
  const parts: string[] = [`${kParen}^3`];

  if (a !== 0) {
    const absA = Math.abs(a);
    const coeff = absA === 1 ? '' : String(absA);
    parts.push(`${a > 0 ? '+' : '-'} ${coeff}${kParen}^2`);
  }

  if (b !== 0) {
    const absB = Math.abs(b);
    const coeff = absB === 1 ? '' : String(absB);
    parts.push(`${b > 0 ? '+' : '-'} ${coeff}${kParen}`);
  }

  if (c !== 0) {
    parts.push(`${c > 0 ? '+' : '-'} ${Math.abs(c)}`);
  }

  return parts.join(' ');
}

function formatProductFactors(roots: readonly number[]): string {
  const hasZero = roots.includes(0);
  const nonZero = roots.filter((r) => r !== 0);
  const parts: string[] = [];
  if (hasZero) {
    parts.push('x');
  }
  for (const r of nonZero) {
    parts.push(formatLinearShift('x', r));
  }
  return parts.join('');
}

export function generateRealNumbersQuestion(
  difficulty: Difficulty,
  seed: number,
): ProceduralQuestion {
  const normalizedSeed = normalizeSeed(seed);
  const rng = createSeededRng(deriveSeed('real-numbers', difficulty, normalizedSeed));
  const id = `proc-real-numbers-${difficulty}-${normalizedSeed}`;

  if (difficulty === 'easy') {
    const k = rng.pick(NONZERO_K_POOL);
    const a = rng.pick(NONZERO_A_POOL);
    const b = rng.pick(NONZERO_B_POOL);
    const c = rng.pick(NONZERO_C_POOL);

    const polyLatex = formatPolyTerms([
      { coeff: 1, varLatex: 'x^3' },
      { coeff: a, varLatex: 'x^2' },
      { coeff: b, varLatex: 'x' },
      { coeff: c, varLatex: '' },
    ]);
    const divisorLatex = formatPolyTerms([
      { coeff: 1, varLatex: 'x' },
      { coeff: -k, varLatex: '' },
    ]);

    const t3 = k * k * k;
    const t2 = a * k * k;
    const t1 = b * k;
    const t0 = c;
    const remainder = t3 + t2 + t1 + t0;

    const wrongSignVal = -t3 + t2 - t1 + t0;
    const subLatex = formatCubicSubstitution(a, b, c, k);
    const sumLatex = formatSignedSum([t3, t2, t1, t0]);

    const { options, correctOptionId } = buildUniqueMcqOptions(
      rng,
      { content: `$${remainder}$` },
      [
        {
          content: `$${wrongSignVal}$`,
          distractorNoteTh: `แทนค่าผิดเครื่องหมายเป็น $x = ${-k}$ แทนที่จะเป็น $x = ${k}$`,
        },
        {
          content: `$${remainder - c}$`,
          distractorNoteTh: 'ลืมรวมพจน์คงตัวในขั้นตอนสุดท้าย',
        },
        {
          content: `$${remainder - 2 * c}$`,
          distractorNoteTh: 'สลับเครื่องหมายของพจน์คงตัวตอนรวมผลลัพธ์',
        },
        {
          content: `$${remainder - 2 * t2}$`,
          distractorNoteTh: 'คำนวณเครื่องหมายของพจน์กำลังสองคลาดเคลื่อน',
        },
      ],
      (attempt) => {
        const delta = (attempt % 2 === 0 ? 1 : -1) * (Math.floor(attempt / 2) + 1);
        return { content: `$${remainder + delta}$` };
      },
    );

    return {
      id,
      topicId: 'real-numbers',
      subtopicId: 'real-polynomial-factoring',
      examTrack: 'term1',
      difficulty: 'easy',
      type: 'mcq5',
      points: 3,
      stemTh: `กำหนดให้ $P(x) = ${polyLatex}$ เศษจากการหาร $P(x)$ ด้วย $${divisorLatex}$ เท่ากับข้อใด`,
      options,
      correctOptionId,
      hintsTh: [
        'ใช้ทฤษฎีบทเศษเหลือ: เศษจากการหาร $P(x)$ ด้วย $x - c$ เท่ากับ $P(c)$',
        `จับตัวหาร $${divisorLatex} = 0$ จะได้ $x = ${k}$ แล้วแทนลงใน $P(x)$`,
      ],
      markScheme: [
        {
          marks: 1,
          criterionTh: `ระบุค่าที่ต้องแทนตามทฤษฎีบทเศษเหลือคือ $P(${k})$`,
          mathLatex: `${divisorLatex} = 0 \\implies x = ${k}`,
        },
        {
          marks: 1,
          criterionTh: `แทนค่า $x = ${k}$ ลงในพหุนาม $P(x)$ ได้ถูกต้อง`,
          mathLatex: `P(${k}) = ${subLatex}`,
        },
        {
          marks: 1,
          criterionTh: 'คำนวณผลบวกลบได้เศษจากการหารที่ถูกต้อง',
          mathLatex: `P(${k}) = ${sumLatex} = ${remainder}`,
        },
      ],
      workedSolutionSummaryTh: `จากทฤษฎีบทเศษเหลือ เศษจากการหารด้วย $${divisorLatex}$ คือ $P(${k}) = ${sumLatex} = ${remainder}$`,
      examinerTipTh: 'จับตัวหารเท่ากับ $0$ ก่อนแทนค่าทุกครั้ง และระวังว่าจำนวนลบยกกำลังคู่ได้บวก ส่วนยกกำลังคี่ได้ลบ',
      relatedLabId: 'lab-real-numbers',
      isProcedural: true,
      seed: normalizedSeed,
      generatorId: 'gen-real-easy-remainder',
    };
  }

  if (difficulty === 'medium') {
    const variant = rng.int(0, 1);

    if (variant === 0) {
      const r1 = rng.int(-7, 4);
      const gap = rng.int(3, 14);
      const r2 = r1 + gap;
      const p = -(r1 + r2);
      const q = r1 * r2;
      const count = r2 - r1 + 1;

      const quadLatex = formatPolyTerms([
        { coeff: 1, varLatex: 'x^2' },
        { coeff: p, varLatex: 'x' },
        { coeff: q, varLatex: '' },
      ]);
      const factoredLatex = formatProductFactors([r1, r2]);

      return {
        id,
        topicId: 'real-numbers',
        subtopicId: 'real-inequalities-sign-chart',
        examTrack: 'term1',
        difficulty: 'medium',
        type: 'numeric_fill',
        points: 5,
        stemTh: `จงหาว่ามีจำนวนเต็มกี่จำนวนที่สอดคล้องกับอสมการ $${quadLatex} \\le 0$`,
        numericSpec: buildOmrNumericSpec(count),
        hintsTh: [
          `แยกตัวประกอบพหุนามกำลังสองให้อยู่ในรูปผลคูณสองวงเล็บ $${factoredLatex} \\le 0$`,
          `จำนวนเต็มในช่วงปิด $[a, b]$ มีทั้งหมด $b - a + 1$ จำนวน (อย่าลืมบวก $1$ เพื่อนับรวมปลายทั้งสองข้าง)`,
        ],
        markScheme: [
          {
            marks: 2,
            criterionTh: 'แยกตัวประกอบพหุนามและหาจุดวิกฤตได้ถูกต้อง',
            mathLatex: `${factoredLatex} \\le 0`,
          },
          {
            marks: 1,
            criterionTh: `อ่านช่วงคำตอบบนเส้นจำนวนได้ $[${r1}, ${r2}]$`,
            mathLatex: `x \\in [${r1}, ${r2}]`,
          },
          {
            marks: 2,
            criterionTh: `นับจำนวนเต็มในช่วงปิดได้ทั้งหมด $${count}$ จำนวน`,
            mathLatex: `${r2} - (${r1}) + 1 = ${count}`,
          },
        ],
        workedSolutionSummaryTh: `แยกตัวประกอบได้ $${factoredLatex} \\le 0$ จึงได้ช่วงคำตอบ $[${r1}, ${r2}]$ ซึ่งมีจำนวนเต็มทั้งหมด $${r2} - (${r1}) + 1 = ${count}$ จำนวน`,
        examinerTipTh: 'เมื่อนับจำนวนเต็มในช่วงปิด $[a, b]$ ต้องใช้สูตร $b - a + 1$ เสมอ ไม่ใช่ $b - a$',
        relatedLabId: 'lab-real-numbers',
        isProcedural: true,
        seed: normalizedSeed,
        generatorId: 'gen-real-medium-quad-ineq-count',
      };
    }

    const center = rng.pick(ABS_CENTER_POOL);
    const radius = rng.int(2, 12);
    const low = center - radius;
    const high = center + radius;
    const count = high - low + 1;
    const innerLatex = formatPolyTerms([
      { coeff: 1, varLatex: 'x' },
      { coeff: -center, varLatex: '' },
    ]);

    return {
      id,
      topicId: 'real-numbers',
      subtopicId: 'real-absolute-value',
      examTrack: 'term1',
      difficulty: 'medium',
      type: 'numeric_fill',
      points: 5,
      stemTh: `จงหาว่ามีจำนวนเต็มกี่จำนวนที่สอดคล้องกับอสมการ $|${innerLatex}| \\le ${radius}$`,
      numericSpec: buildOmrNumericSpec(count),
      hintsTh: [
        `ปลดค่าสัมบูรณ์ด้วยสมบัติ $|A| \\le k \\iff -k \\le A \\le k$ จะได้ $-${radius} \\le ${innerLatex} \\le ${radius}$`,
        `หาช่วงปิด $[${low}, ${high}]$ แล้วนับจำนวนเต็มทั้งหมดด้วยสูตรปลายขวา ลบปลายซ้าย บวก $1$`,
      ],
      markScheme: [
        {
          marks: 2,
          criterionTh: 'ปลดเครื่องหมายค่าสัมบูรณ์เป็นอสมการต่อเนื่องได้ถูกต้อง',
          mathLatex: `-${radius} \\le ${innerLatex} \\le ${radius}`,
        },
        {
          marks: 1,
          criterionTh: `แก้หาช่วงคำตอบของ $x$ ได้ $[${low}, ${high}]$`,
          mathLatex: `${low} \\le x \\le ${high}`,
        },
        {
          marks: 2,
          criterionTh: `นับจำนวนเต็มในช่วงปิดได้ทั้งหมด $${count}$ จำนวน`,
          mathLatex: `${high} - (${low}) + 1 = ${count}`,
        },
      ],
      workedSolutionSummaryTh: `จาก $-${radius} \\le ${innerLatex} \\le ${radius}$ จะได้ $${low} \\le x \\le ${high}$ มีจำนวนเต็มทั้งหมด $${high} - (${low}) + 1 = ${count}$ จำนวน`,
      examinerTipTh: 'มอง $|x - c| \\le r$ เป็นระยะห่างจากจุด $c$ ไม่เกิน $r$ หน่วย จะได้ช่วง $[c - r, c + r]$ ที่มีจำนวนเต็ม $2r + 1$ จำนวนทันที',
      relatedLabId: 'lab-real-numbers',
      isProcedural: true,
      seed: normalizedSeed,
      generatorId: 'gen-real-medium-abs-count',
    };
  }

  // difficulty === 'hard'
  const variant = rng.int(0, 1);

  if (variant === 0) {
    const b = rng.int(3, 9);
    const a = rng.int(b + 1, b + 12);
    const lowFracLatex = formatFractionLatex(a - b, 2);
    const highFracLatex = formatFractionLatex(a + b, 2);
    const lowInt = Math.ceil((a - b) / 2);
    const highInt = Math.floor((a + b) / 2);

    const ints: number[] = [];
    let sum = 0;
    for (let x = lowInt; x <= highInt; x += 1) {
      ints.push(x);
      sum += x;
    }

    const intListLatex = ints.join(', ');
    const count = ints.length;

    return {
      id,
      topicId: 'real-numbers',
      subtopicId: 'real-absolute-value',
      examTrack: 'term1',
      difficulty: 'hard',
      type: 'numeric_fill',
      points: 5,
      stemTh: `จงหาผลบวกของจำนวนเต็มทั้งหมดที่สอดคล้องกับอสมการ $|2x - ${a}| \\le ${b}$`,
      numericSpec: buildOmrNumericSpec(sum),
      hintsTh: [
        `ปลดค่าสัมบูรณ์ได้ $-${b} \\le 2x - ${a} \\le ${b}$ แล้วบวกด้วย $${a}$ ตลอดและหารด้วย $2$`,
        `พิจารณาจำนวนเต็มทั้งหมดตั้งแต่ $${lowInt}$ ถึง $${highInt}$ แล้วรวมผลบวก`,
      ],
      markScheme: [
        {
          marks: 2,
          criterionTh: 'ปลดค่าสัมบูรณ์และแก้หาช่วงคำตอบของ $x$ ได้ถูกต้อง',
          mathLatex: `-${b} \\le 2x - ${a} \\le ${b} \\implies ${lowFracLatex} \\le x \\le ${highFracLatex}`,
        },
        {
          marks: 1,
          criterionTh: `ระบุจำนวนเต็มทั้งหมดในเซตคำตอบคือตั้งแต่ $${lowInt}$ ถึง $${highInt}$`,
          mathLatex: `x \\in \\{${intListLatex}\\}`,
        },
        {
          marks: 2,
          criterionTh: `คำนวณผลบวกของจำนวนเต็มทั้งหมดได้ $${sum}$`,
          mathLatex: `\\frac{${count}(${lowInt} + ${highInt})}{2} = ${sum}`,
        },
      ],
      workedSolutionSummaryTh: `แก้อสมการได้ $${lowFracLatex} \\le x \\le ${highFracLatex}$ จำนวนเต็มที่เป็นคำตอบคือ $${intListLatex}$ ซึ่งมีผลบวกเท่ากับ $${sum}$`,
      examinerTipTh: 'หากขอบเขตเป็นเศษส่วน เช่น $\\frac{5}{2} = 2.5$ ให้ปัดขึ้นสำหรับขอบล่างและปัดลงสำหรับขอบบนเพื่อหาจำนวนเต็มตัวแรกและตัวสุดท้าย',
      relatedLabId: 'lab-real-numbers',
      isProcedural: true,
      seed: normalizedSeed,
      generatorId: 'gen-real-hard-abs-sum',
    };
  }

  const r1 = rng.int(2, 5);
  const r2 = r1 + rng.int(2, 4);
  const r3 = r2 + rng.int(3, 6);
  const displayRoots = rng.shuffle([r1, r2, r3]);
  const productLatex = formatProductFactors(displayRoots);

  const posInts: number[] = [];
  let sum = 0;
  for (let x = 1; x < r3; x += 1) {
    if ((x - r1) * (x - r2) * (x - r3) < 0) {
      posInts.push(x);
      sum += x;
    }
  }

  const posIntListLatex = posInts.join(', ');
  const posIntSumLatex = posInts.join(' + ');

  return {
    id,
    topicId: 'real-numbers',
    subtopicId: 'real-inequalities-sign-chart',
    examTrack: 'term1',
    difficulty: 'hard',
    type: 'numeric_fill',
    points: 5,
    stemTh: `จงหาผลบวกของจำนวนเต็มบวกทั้งหมดที่สอดคล้องกับอสมการ $${productLatex} < 0$`,
    numericSpec: buildOmrNumericSpec(sum),
    hintsTh: [
      `เรียงจุดวิกฤตทั้งสามจากน้อยไปมากบนเส้นจำนวนคือ $${r1}, ${r2}, ${r3}$ (ทุกจุดเป็นจุดโปร่ง) แล้วสลับเครื่องหมาย $+, -, +, -$ จากขวาไปซ้าย`,
      `เลือกช่วงที่เป็นลบคือ $(-\\infty, ${r1}) \\cup (${r2}, ${r3})$ แล้วคัดเฉพาะจำนวนเต็มบวก ($x \\ge 1$) มารวมกัน`,
    ],
    markScheme: [
      {
        marks: 2,
        criterionTh: `เรียงจุดวิกฤต $${r1} < ${r2} < ${r3}$ และหาช่วงลบได้ $(-\\infty, ${r1}) \\cup (${r2}, ${r3})$`,
        mathLatex: `x \\in (-\\infty, ${r1}) \\cup (${r2}, ${r3})`,
      },
      {
        marks: 1,
        criterionTh: 'ระบุจำนวนเต็มบวกทั้งหมดที่อยู่ในช่วงคำตอบทั้งสองช่วงได้ครบถ้วน',
        mathLatex: `x \\in \\{${posIntListLatex}\\}`,
      },
      {
        marks: 2,
        criterionTh: `คำนวณผลบวกของจำนวนเต็มบวกทั้งหมดได้ $${sum}$`,
        mathLatex: `${posIntSumLatex} = ${sum}`,
      },
    ],
    workedSolutionSummaryTh: `จากเส้นจำนวนได้ช่วงคำตอบ $(-\\infty, ${r1}) \\cup (${r2}, ${r3})$ จำนวนเต็มบวกที่เป็นคำตอบได้แก่ $${posIntListLatex}$ มีผลบวกเท่ากับ $${sum}$`,
    examinerTipTh: 'ระวังอย่าลืมจำนวนเต็มบวกในช่วงแรก $(0, r_1)$ และอย่าเผลอนับจุดวิกฤตเพราะอสมการเป็นเครื่องหมาย $<$ แบบเคร่งครัด',
    relatedLabId: 'lab-real-numbers',
    isProcedural: true,
    seed: normalizedSeed,
    generatorId: 'gen-real-hard-cubic-pos-sum',
  };
}
