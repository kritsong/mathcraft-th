import type { Difficulty, ProceduralQuestion } from '../../types';
import { createSeededRng, normalizeSeed } from '../prng';
import {
  buildOmrNumericSpec,
  buildUniqueMcqOptions,
  deriveSeed,
  formatLinearShift,
  formatPolyTerms,
  formatTrailingConst,
} from './helpers';

interface BasePowerChoice {
  base: number;
  exp: number;
}

interface HardLogSumTuple {
  a: number;
  k: number;
  u: number;
  v: number;
}

const EASY_LOG_POOL: readonly BasePowerChoice[] = [
  { base: 2, exp: 2 },
  { base: 2, exp: 3 },
  { base: 2, exp: 4 },
  { base: 2, exp: 5 },
  { base: 2, exp: 6 },
  { base: 3, exp: 2 },
  { base: 3, exp: 3 },
  { base: 3, exp: 4 },
  { base: 4, exp: 2 },
  { base: 4, exp: 3 },
  { base: 5, exp: 2 },
  { base: 5, exp: 3 },
  { base: 6, exp: 2 },
  { base: 7, exp: 2 },
] as const;

const EASY_EXP_BASE_POOL: readonly BasePowerChoice[] = [
  { base: 2, exp: 3 },
  { base: 2, exp: 4 },
  { base: 2, exp: 5 },
  { base: 2, exp: 6 },
  { base: 3, exp: 2 },
  { base: 3, exp: 3 },
  { base: 3, exp: 4 },
  { base: 5, exp: 2 },
  { base: 5, exp: 3 },
] as const;

const MEDIUM_LOG_LINEAR_POOL: readonly BasePowerChoice[] = [
  { base: 2, exp: 3 },
  { base: 2, exp: 4 },
  { base: 2, exp: 5 },
  { base: 3, exp: 2 },
  { base: 3, exp: 3 },
  { base: 4, exp: 2 },
  { base: 4, exp: 3 },
  { base: 5, exp: 2 },
  { base: 5, exp: 3 },
] as const;

const HARD_LOG_SUM_TUPLES: readonly HardLogSumTuple[] = [
  { a: 2, k: 2, u: 1, v: 4 },
  { a: 2, k: 3, u: 1, v: 8 },
  { a: 2, k: 3, u: 2, v: 4 },
  { a: 2, k: 4, u: 2, v: 8 },
  { a: 2, k: 5, u: 4, v: 8 },
  { a: 3, k: 2, u: 1, v: 9 },
  { a: 3, k: 3, u: 3, v: 9 },
  { a: 4, k: 2, u: 2, v: 8 },
  { a: 5, k: 2, u: 1, v: 25 },
  { a: 6, k: 2, u: 3, v: 12 },
] as const;

export function generateExpLogQuestion(difficulty: Difficulty, seed: number): ProceduralQuestion {
  const normalizedSeed = normalizeSeed(seed);
  const rng = createSeededRng(deriveSeed('exp-log', difficulty, normalizedSeed));
  const id = `proc-exp-log-${difficulty}-${normalizedSeed}`;

  if (difficulty === 'easy') {
    const variant = rng.int(0, 1);

    if (variant === 0) {
      // Evaluate exact log_a(a^k) +/- log_b(b^m) with distinct bases
      const first = rng.pick(EASY_LOG_POOL);
      const secondChoices = EASY_LOG_POOL.filter((item) => item.base !== first.base);
      const second = rng.pick(secondChoices);
      const op = rng.pick(['+', '-'] as const);

      const a = first.base;
      const k = first.exp;
      const b = second.base;
      const m = second.exp;
      const valA = a ** k;
      const valB = b ** m;
      const ans = op === '+' ? k + m : k - m;
      const wrongSign = op === '+' ? k - m : k + m;

      const { options, correctOptionId } = buildUniqueMcqOptions(
        rng,
        { content: `$${ans}$` },
        [
          {
            content: `$${wrongSign}$`,
            distractorNoteTh: 'ใช้เครื่องหมายบวกและลบระหว่างสองพจน์สลับกัน',
          },
          {
            content: `$${k * m}$`,
            distractorNoteTh: 'นำค่าลอการิทึมมาคูณกันแทนที่จะบวกหรือลบตามโจทย์',
          },
          {
            content: `$${ans + 1}$`,
            distractorNoteTh: 'นับเลขชี้กำลังของพจน์ใดพจน์หนึ่งเกินมา $1$',
          },
          {
            content: `$${ans - 1}$`,
            distractorNoteTh: 'นับเลขชี้กำลังของพจน์ใดพจน์หนึ่งขาดไป $1$',
          },
          {
            content: `$${a + b}$`,
            distractorNoteTh: 'นำฐานของลอการิทึมมาบวกกันแทนที่จะหาค่าเลขชี้กำลัง',
          },
        ],
        (idx) => ({ content: `$${ans + idx + 2}$` }),
      );

      return {
        id,
        topicId: 'exp-log',
        subtopicId: 'log-properties-graphs',
        examTrack: 'term2',
        difficulty: 'easy',
        type: 'mcq5',
        points: 3,
        stemTh: `จงหาค่าของ $\\log_{${a}} ${valA} ${op} \\log_{${b}} ${valB}$`,
        options,
        correctOptionId,
        hintsTh: [
          `เขียนตัวเลขหลังลอกในรูปเลขยกกำลังของฐานเดียวกัน: $${valA} = ${a}^{${k}}$ และ $${valB} = ${b}^{${m}}$`,
          'ใช้สมบัติ $\\log_a(a^k) = k$ แล้วนำผลลัพธ์ของทั้งสองพจน์มาคำนวณตามเครื่องหมาย',
        ],
        markScheme: [
          {
            marks: 1,
            criterionTh: `หาค่า $\\log_{${a}} ${valA}$ จากนิยามลอการิทึมได้ถูกต้อง`,
            mathLatex: `\\log_{${a}} ${valA} = \\log_{${a}}(${a}^{${k}}) = ${k}`,
          },
          {
            marks: 1,
            criterionTh: `หาค่า $\\log_{${b}} ${valB}$ จากนิยามลอการิทึมได้ถูกต้อง`,
            mathLatex: `\\log_{${b}} ${valB} = \\log_{${b}}(${b}^{${m}}) = ${m}`,
          },
          {
            marks: 1,
            criterionTh: 'คำนวณผลลัพธ์สุดท้ายได้ถูกต้อง',
            mathLatex: `${k} ${op} ${m} = ${ans}`,
          },
        ],
        workedSolutionSummaryTh: `จาก $\\log_{${a}}(${a}^{${k}}) = ${k}$ และ $\\log_{${b}}(${b}^{${m}}) = ${m}$ จะได้ผลลัพธ์เท่ากับ $${k} ${op} ${m} = ${ans}$`,
        examinerTipTh: 'ทุกครั้งที่เห็นค่าหลังลอกเป็นกำลังเต็มของฐาน ให้แปลงเป็น $\\log_a(a^k) = k$ โดยตรงจะเร็วและแม่นยำที่สุด',
        relatedLabId: 'lab-exp-log',
        isProcedural: true,
        seed: normalizedSeed,
        generatorId: 'gen-explog-easy-log-eval',
      };
    }

    // Variant 1: Solve a^(c*x + d) = a^k for exact integer x
    const choice = rng.pick(EASY_EXP_BASE_POOL);
    const a = choice.base;
    const k = choice.exp;
    const rhs = a ** k;
    const c = rng.pick([2, 3] as const);
    const candidateXs = [-2, -1, 1, 2, 3, 4].filter((cand) => k - c * cand !== 0);
    const xAns = rng.pick(candidateXs);
    const d = k - c * xAns;
    const expLatex = formatPolyTerms([
      { coeff: c, varLatex: 'x' },
      { coeff: d, varLatex: '' },
    ]);

    const { options, correctOptionId } = buildUniqueMcqOptions(
      rng,
      { content: `$${xAns}$` },
      [
        {
          content: `$${-xAns}$`,
          distractorNoteTh: 'เครื่องหมายของคำตอบสลับด้านตอนย้ายข้างสมการเชิงเส้น',
        },
        {
          content: `$${xAns + 1}$`,
          distractorNoteTh: 'แปลงเลขชี้กำลังของด้านขวาหรือแก้สมการเชิงเส้นคลาดเคลื่อนไป $1$',
        },
        {
          content: `$${xAns - 1}$`,
          distractorNoteTh: 'แปลงเลขชี้กำลังของด้านขวาหรือแก้สมการเชิงเส้นคลาดเคลื่อนไป $1$',
        },
        {
          content: `$${k - d}$`,
          distractorNoteTh: `ลืมหารด้วยสัมประสิทธิ์หน้า $x$ คือ $${c}$`,
        },
        {
          content: `$${xAns + 2}$`,
          distractorNoteTh: 'ตรวจสอบการย้ายข้างค่าคงตัวและการหารด้วยสัมประสิทธิ์หน้า $x$ อีกครั้ง',
        },
      ],
      (idx) => ({ content: `$${xAns + idx + 3}$` }),
    );

    return {
      id,
      topicId: 'exp-log',
      subtopicId: 'exp-log-equations-inequalities',
      examTrack: 'term2',
      difficulty: 'easy',
      type: 'mcq5',
      points: 3,
      stemTh: `จงหาค่า $x$ ที่สอดคล้องกับสมการ $${a}^{${expLatex}} = ${rhs}$`,
      options,
      correctOptionId,
      hintsTh: [
        `เปลี่ยนด้านขวาของสมการให้มีฐานเป็น $${a}$ เดียวกับด้านซ้าย: $${rhs} = ${a}^{${k}}$`,
        `เมื่อฐานเท่ากันแล้ว จับเลขชี้กำลังมาเท่ากันเป็น $${expLatex} = ${k}$ แล้วแก้หาค่า $x$`,
      ],
      markScheme: [
        {
          marks: 1,
          criterionTh: `ทำฐานทั้งสองข้างของสมการให้เท่ากันเป็นฐาน $${a}$`,
          mathLatex: `${a}^{${expLatex}} = ${a}^{${k}}`,
        },
        {
          marks: 1,
          criterionTh: 'เทียบเลขชี้กำลังของฐานที่เท่ากันได้ถูกต้อง',
          mathLatex: `${expLatex} = ${k}`,
        },
        {
          marks: 1,
          criterionTh: 'แก้สมการเชิงเส้นได้ค่า $x$ ถูกต้อง',
          mathLatex: `${c}x = ${k - d} \\implies x = ${xAns}`,
        },
      ],
      workedSolutionSummaryTh: `เปลี่ยน $${rhs} = ${a}^{${k}}$ แล้วเทียบเลขชี้กำลังจะได้ $${expLatex} = ${k}$ นั่นคือ $${c}x = ${k - d}$ จึงได้ $x = ${xAns}$`,
      examinerTipTh: 'เพราะ $y = a^x$ ($a > 0, a \\neq 1$) เป็นฟังก์ชัน $1$-$1$ เมื่อทำฐานให้เท่ากันได้จึงจับเลขชี้กำลังเท่ากันได้ทันที',
      relatedLabId: 'lab-exp-log',
      isProcedural: true,
      seed: normalizedSeed,
      generatorId: 'gen-explog-easy-exp-eq',
    };
  }

  if (difficulty === 'medium') {
    const variant = rng.int(0, 1);

    if (variant === 0) {
      // Solve log_a(p*x + q) = k for exact positive integer x
      const choice = rng.pick(MEDIUM_LOG_LINEAR_POOL);
      const a = choice.base;
      const k = choice.exp;
      const rhs = a ** k;
      const p = rng.pick([2, 3, 4, 5] as const);
      const candidateXs = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter(
        (cand) => rhs - p * cand !== 0,
      );
      const xAns = rng.pick(candidateXs);
      const q = rhs - p * xAns;
      const innerLatex = formatPolyTerms([
        { coeff: p, varLatex: 'x' },
        { coeff: q, varLatex: '' },
      ]);

      return {
        id,
        topicId: 'exp-log',
        subtopicId: 'exp-log-equations-inequalities',
        examTrack: 'term2',
        difficulty: 'medium',
        type: 'numeric_fill',
        points: 5,
        stemTh: `จงหาคำตอบ $x$ ที่เป็นจำนวนจริงของสมการ $\\log_{${a}}(${innerLatex}) = ${k}$`,
        numericSpec: buildOmrNumericSpec(xAns),
        hintsTh: [
          `ใช้นิยามลอการิทึมเปลี่ยนรูปสมการเป็น $${innerLatex} = ${a}^{${k}}$`,
          `คำนวณ $${a}^{${k}} = ${rhs}$ แล้วแก้สมการเชิงเส้นเพื่อหา $x$ พร้อมตรวจว่าค่าหลังลอกมากกว่า $0$`,
        ],
        markScheme: [
          {
            marks: 2,
            criterionTh: 'เปลี่ยนสมการลอการิทึมเป็นรูปเลขยกกำลังด้วยนิยามได้ถูกต้อง',
            mathLatex: `${innerLatex} = ${a}^{${k}} = ${rhs}`,
          },
          {
            marks: 2,
            criterionTh: 'แก้สมการเชิงเส้นหาค่า $x$ ได้ถูกต้อง',
            mathLatex: `${p}x = ${rhs - q} \\implies x = ${xAns}`,
          },
          {
            marks: 1,
            criterionTh: 'ตรวจสอบเงื่อนไขค่าหลังลอกมากกว่า $0$ ยืนยันคำตอบ',
            mathLatex: `${p}(${xAns})${formatTrailingConst(q)} = ${rhs} > 0`,
          },
        ],
        workedSolutionSummaryTh: `จากนิยามลอการิทึมได้ $${innerLatex} = ${a}^{${k}} = ${rhs}$ จึงได้ $${p}x = ${rhs - q}$ นั่นคือ $x = ${xAns}$ ซึ่งทำให้ค่าหลังลอกเท่ากับ $${rhs} > 0$`,
        examinerTipTh: 'เมื่อสมการมีลอการิทึมเพียงพจน์เดียว ให้ใช้นิยาม $\\log_a M = k \\iff M = a^k$ ปลดลอกทันทีแล้วตรวจว่า $M > 0$',
        relatedLabId: 'lab-exp-log',
        isProcedural: true,
        seed: normalizedSeed,
        generatorId: 'gen-explog-medium-log-linear',
      };
    }

    // Variant 1: Exponential quadratic (b^2)^x - (r1 + r2) * b^x + r1*r2 = 0 -> sum of real roots
    const b = rng.pick([2, 3] as const);
    const maxExp = b === 2 ? 5 : 3;
    const expPairs: Array<[number, number]> = [];
    for (let e1 = 0; e1 < maxExp; e1 += 1) {
      for (let e2 = e1 + 1; e2 <= maxExp; e2 += 1) {
        expPairs.push([e1, e2]);
      }
    }
    const [e1, e2] = rng.pick(expPairs);
    const bSq = b * b;
    const r1 = b ** e1;
    const r2 = b ** e2;
    const sumR = r1 + r2;
    const prodR = r1 * r2;
    const sumRoots = e1 + e2;

    return {
      id,
      topicId: 'exp-log',
      subtopicId: 'exp-log-equations-inequalities',
      examTrack: 'term2',
      difficulty: 'medium',
      type: 'numeric_fill',
      points: 5,
      stemTh: `จงหาผลบวกของคำตอบที่เป็นจำนวนจริงทั้งหมดของสมการ $${bSq}^x - ${sumR} \\cdot ${b}^x + ${prodR} = 0$`,
      numericSpec: buildOmrNumericSpec(sumRoots),
      hintsTh: [
        `สังเกตว่า $${bSq}^x = (${b}^x)^2$ แล้วแทนตัวแปร $t = ${b}^x > 0$ จะได้ $t^2 - ${sumR}t + ${prodR} = 0$`,
        `แยกตัวประกอบหาค่า $t$ ทั้งสองตัวที่มากกว่า $0$ แล้วแปลงกลับเป็นค่า $x$ จาก $${b}^x = t$ ก่อนบวกกัน`,
      ],
      markScheme: [
        {
          marks: 2,
          criterionTh: `แทนตัวแปร $t = ${b}^x > 0$ และจัดรูปเป็นสมการกำลังสองได้ถูกต้อง`,
          mathLatex: `t^2 - ${sumR}t + ${prodR} = 0 \\implies (t - ${r1})(t - ${r2}) = 0`,
        },
        {
          marks: 2,
          criterionTh: `แทนกลับเพื่อหาคำตอบ $x$ ที่สอดคล้องกับ $t > 0$ ทั้งสองกรณี`,
          mathLatex: `${b}^x = ${r1} \\implies x = ${e1},\\qquad ${b}^x = ${r2} \\implies x = ${e2}`,
        },
        {
          marks: 1,
          criterionTh: 'หาผลบวกของคำตอบทั้งหมดได้ถูกต้อง',
          mathLatex: `x_1 + x_2 = ${e1} + ${e2} = ${sumRoots}`,
        },
      ],
      workedSolutionSummaryTh: `แทน $t = ${b}^x > 0$ ได้ $(t - ${r1})(t - ${r2}) = 0$ จึงได้ $${b}^x = ${r1}$ ($x = ${e1}$) หรือ $${b}^x = ${r2}$ ($x = ${e2}$) ผลบวกของคำตอบคือ $${e1} + ${e2} = ${sumRoots}$`,
      examinerTipTh: `วิธีลัดตรวจซ้ำ: เมื่อ $t_1, t_2 > 0$ ทั้งสองราก ผลคูณ $t_1 t_2 = ${b}^{x_1 + x_2} = ${prodR} = ${b}^{${sumRoots}}$ จึงได้ $x_1 + x_2 = ${sumRoots}$`,
      relatedLabId: 'lab-exp-log',
      isProcedural: true,
      seed: normalizedSeed,
      generatorId: 'gen-explog-medium-exp-quad',
    };
  }

  // Hard: Logarithmic sum equation log_a(x - c) + log_a(x - d) = k
  // Constructed with a^k = u * v (1 <= u < v), c in [1, min(v - 1, 9)] \ {v - u},
  // giving unique valid root xValid = c + u > max(c, d) = c and guaranteed strictly negative extraneous root xExt = c - v < 0.
  const tuple = rng.pick(HARD_LOG_SUM_TUPLES);
  const { a, k, u, v } = tuple;
  const rhs = a ** k;
  const maxC = Math.min(v - 1, 9);
  const validCs: number[] = [];
  for (let cand = 1; cand <= maxC; cand += 1) {
    if (cand !== v - u) {
      validCs.push(cand);
    }
  }
  const c = rng.pick(validCs);
  const xValid = c + u;
  const d = xValid - v;
  const xExt = c - v;

  const term1 = formatLinearShift('x', c);
  const term2 = formatLinearShift('x', d);
  const bCoeff = -(c + d);
  const cCoeff = c * d - rhs;
  const quadLatex = formatPolyTerms([
    { coeff: 1, varLatex: 'x^2' },
    { coeff: bCoeff, varLatex: 'x' },
    { coeff: cCoeff, varLatex: '' },
  ]);
  const factoredLatex = `(x - ${xValid})(x + ${Math.abs(xExt)}) = 0`;

  return {
    id,
    topicId: 'exp-log',
    subtopicId: 'exp-log-equations-inequalities',
    examTrack: 'term2',
    difficulty: 'hard',
    type: 'numeric_fill',
    points: 5,
    stemTh: `จงหาคำตอบ $x$ ที่เป็นจำนวนจริงของสมการ $\\log_{${a}}${term1} + \\log_{${a}}${term2} = ${k}$`,
    numericSpec: buildOmrNumericSpec(xValid),
    hintsTh: [
      `ตั้งเงื่อนไขโดเมนของค่าหลังลอกทั้งสองพจน์ก่อน: $${term1.slice(1, -1)} > 0$ และ $${term2.slice(1, -1)} > 0$ ซึ่งลดรูปเหลือ $x > ${c}$`,
      `รวมลอการิทึมด้วยกฎผลคูณเป็น $${term1}${term2} = ${a}^{${k}} = ${rhs}$ แล้วแยกตัวประกอบพร้อมตัดรากปลอมที่ไม่สอดคล้องกับ $x > ${c}$`,
    ],
    markScheme: [
      {
        marks: 1,
        criterionTh: `ระบุเงื่อนไขโดเมนของค่าหลังลอกทั้งสองพจน์ได้ถูกต้องคือ $x > ${c}$`,
        mathLatex: `x > ${c} \\;\\land\\; x > ${d} \\implies x > ${c}`,
      },
      {
        marks: 2,
        criterionTh: 'รวมลอการิทึมด้วยกฎผลคูณและจัดรูปเป็นสมการกำลังสองได้ถูกต้อง',
        mathLatex: `${term1}${term2} = ${a}^{${k}} = ${rhs} \\implies ${quadLatex} = 0`,
      },
      {
        marks: 2,
        criterionTh: `แยกตัวประกอบได้ $x = ${xValid}$ หรือ $x = ${xExt}$ และตัดรากปลอม $x = ${xExt}$ ออกเพราะทำให้ค่าหลังลอกติดลบ`,
        mathLatex: `${factoredLatex} \\implies x = ${xValid}`,
      },
    ],
    workedSolutionSummaryTh: `เงื่อนไขโดเมนบังคับให้ $x > ${c}$ จากการรวมลอการิทึมได้ $${term1}${term2} = ${rhs}$ จัดรูปเป็น $${quadLatex} = 0$ แยกตัวประกอบได้ $${factoredLatex}$ จะได้ $x = ${xValid}$ หรือ $x = ${xExt}$ แต่ $x = ${xExt}$ ทำให้ค่าหลังลอกติดลบจึงต้องตัดทิ้ง เหลือคำตอบเดียวคือ $x = ${xValid}$`,
    examinerTipTh: `ทุกครั้งที่รวมผลบวกลอการิทึมเป็นผลคูณ ต้องตรวจคำตอบกับเงื่อนไข $x > \\max(${c}, ${d}) = ${c}$ เสมอเพื่อตัดรากปลอมที่ติดลบออก`,
    relatedLabId: 'lab-exp-log',
    isProcedural: true,
    seed: normalizedSeed,
    generatorId: 'gen-explog-hard-log-sum-domain',
  };
}
