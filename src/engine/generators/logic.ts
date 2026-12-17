import type { Difficulty, ProceduralQuestion } from '../../types';
import { createSeededRng, normalizeSeed } from '../prng';
import { buildOmrNumericSpec, buildUniqueMcqOptions, deriveSeed, type McqOptionCandidate } from './helpers';

interface Bool3 {
  p: boolean;
  q: boolean;
  r: boolean;
}

interface CompoundExpr3 {
  latex: string;
  eval: (v: Bool3) => boolean;
  stepLatex: (v: Bool3) => string;
}

const imp = (a: boolean, b: boolean): boolean => !a || b;
const iff = (a: boolean, b: boolean): boolean => a === b;
const tf = (b: boolean): string => (b ? 'T' : 'F');

/**
 * 16 balanced 3-variable compound expressions arranged in 8 complementary pairs.
 * For EVERY assignment (p, q, r), exactly 8 evaluate to T and 8 evaluate to F.
 */
const COMPOUND_POOL_3: readonly CompoundExpr3[] = [
  {
    latex: '(p \\land q) \\to r',
    eval: ({ p, q, r }) => imp(p && q, r),
    stepLatex: ({ p, q, r }) => `(${tf(p)} \\land ${tf(q)}) \\to ${tf(r)} \\equiv ${tf(p && q)} \\to ${tf(r)} \\equiv ${tf(imp(p && q, r))}`,
  },
  {
    latex: '(p \\land q) \\land \\sim r',
    eval: ({ p, q, r }) => p && q && !r,
    stepLatex: ({ p, q, r }) => `(${tf(p)} \\land ${tf(q)}) \\land ${tf(!r)} \\equiv ${tf(p && q)} \\land ${tf(!r)} \\equiv ${tf(p && q && !r)}`,
  },
  {
    latex: '(p \\lor q) \\to \\sim r',
    eval: ({ p, q, r }) => imp(p || q, !r),
    stepLatex: ({ p, q, r }) => `(${tf(p)} \\lor ${tf(q)}) \\to ${tf(!r)} \\equiv ${tf(p || q)} \\to ${tf(!r)} \\equiv ${tf(imp(p || q, !r))}`,
  },
  {
    latex: '(p \\lor q) \\land r',
    eval: ({ p, q, r }) => (p || q) && r,
    stepLatex: ({ p, q, r }) => `(${tf(p)} \\lor ${tf(q)}) \\land ${tf(r)} \\equiv ${tf(p || q)} \\land ${tf(r)} \\equiv ${tf((p || q) && r)}`,
  },
  {
    latex: '(p \\to q) \\lor r',
    eval: ({ p, q, r }) => imp(p, q) || r,
    stepLatex: ({ p, q, r }) => `(${tf(p)} \\to ${tf(q)}) \\lor ${tf(r)} \\equiv ${tf(imp(p, q))} \\lor ${tf(r)} \\equiv ${tf(imp(p, q) || r)}`,
  },
  {
    latex: '(p \\land \\sim q) \\land \\sim r',
    eval: ({ p, q, r }) => p && !q && !r,
    stepLatex: ({ p, q, r }) => `(${tf(p)} \\land ${tf(!q)}) \\land ${tf(!r)} \\equiv ${tf(p && !q)} \\land ${tf(!r)} \\equiv ${tf(p && !q && !r)}`,
  },
  {
    latex: '(\\sim p \\lor q) \\land r',
    eval: ({ p, q, r }) => (!p || q) && r,
    stepLatex: ({ p, q, r }) => `(${tf(!p)} \\lor ${tf(q)}) \\land ${tf(r)} \\equiv ${tf(!p || q)} \\land ${tf(r)} \\equiv ${tf((!p || q) && r)}`,
  },
  {
    latex: '(p \\land \\sim q) \\lor \\sim r',
    eval: ({ p, q, r }) => (p && !q) || !r,
    stepLatex: ({ p, q, r }) => `(${tf(p)} \\land ${tf(!q)}) \\lor ${tf(!r)} \\equiv ${tf(p && !q)} \\lor ${tf(!r)} \\equiv ${tf((p && !q) || !r)}`,
  },
  {
    latex: '(p \\leftrightarrow q) \\to r',
    eval: ({ p, q, r }) => imp(iff(p, q), r),
    stepLatex: ({ p, q, r }) => `(${tf(p)} \\leftrightarrow ${tf(q)}) \\to ${tf(r)} \\equiv ${tf(iff(p, q))} \\to ${tf(r)} \\equiv ${tf(imp(iff(p, q), r))}`,
  },
  {
    latex: '(p \\leftrightarrow q) \\land \\sim r',
    eval: ({ p, q, r }) => iff(p, q) && !r,
    stepLatex: ({ p, q, r }) => `(${tf(p)} \\leftrightarrow ${tf(q)}) \\land ${tf(!r)} \\equiv ${tf(iff(p, q))} \\land ${tf(!r)} \\equiv ${tf(iff(p, q) && !r)}`,
  },
  {
    latex: '(\\sim p \\to q) \\land \\sim r',
    eval: ({ p, q, r }) => imp(!p, q) && !r,
    stepLatex: ({ p, q, r }) => `(${tf(!p)} \\to ${tf(q)}) \\land ${tf(!r)} \\equiv ${tf(imp(!p, q))} \\land ${tf(!r)} \\equiv ${tf(imp(!p, q) && !r)}`,
  },
  {
    latex: '(\\sim p \\land \\sim q) \\lor r',
    eval: ({ p, q, r }) => (!p && !q) || r,
    stepLatex: ({ p, q, r }) => `(${tf(!p)} \\land ${tf(!q)}) \\lor ${tf(r)} \\equiv ${tf(!p && !q)} \\lor ${tf(r)} \\equiv ${tf((!p && !q) || r)}`,
  },
  {
    latex: '(q \\to r) \\leftrightarrow p',
    eval: ({ p, q, r }) => iff(imp(q, r), p),
    stepLatex: ({ p, q, r }) => `(${tf(q)} \\to ${tf(r)}) \\leftrightarrow ${tf(p)} \\equiv ${tf(imp(q, r))} \\leftrightarrow ${tf(p)} \\equiv ${tf(iff(imp(q, r), p))}`,
  },
  {
    latex: '(q \\to r) \\leftrightarrow \\sim p',
    eval: ({ p, q, r }) => iff(imp(q, r), !p),
    stepLatex: ({ p, q, r }) => `(${tf(q)} \\to ${tf(r)}) \\leftrightarrow ${tf(!p)} \\equiv ${tf(imp(q, r))} \\leftrightarrow ${tf(!p)} \\equiv ${tf(iff(imp(q, r), !p))}`,
  },
  {
    latex: '(p \\land \\sim r) \\lor q',
    eval: ({ p, q, r }) => (p && !r) || q,
    stepLatex: ({ p, q, r }) => `(${tf(p)} \\land ${tf(!r)}) \\lor ${tf(q)} \\equiv ${tf(p && !r)} \\lor ${tf(q)} \\equiv ${tf((p && !r) || q)}`,
  },
  {
    latex: '(\\sim p \\lor r) \\land \\sim q',
    eval: ({ p, q, r }) => (!p || r) && !q,
    stepLatex: ({ p, q, r }) => `(${tf(!p)} \\lor ${tf(r)}) \\land ${tf(!q)} \\equiv ${tf(!p || r)} \\land ${tf(!q)} \\equiv ${tf((!p || r) && !q)}`,
  },
];

function litLatex(name: string, neg: boolean): string {
  return neg ? `\\sim ${name}` : name;
}

function litEval(val: boolean, neg: boolean): boolean {
  return neg ? !val : val;
}

const ALL_BOOL3: readonly Bool3[] = [
  { p: true, q: true, r: true },
  { p: true, q: true, r: false },
  { p: true, q: false, r: true },
  { p: true, q: false, r: false },
  { p: false, q: true, r: true },
  { p: false, q: true, r: false },
  { p: false, q: false, r: true },
  { p: false, q: false, r: false },
];

export function generateLogicQuestion(difficulty: Difficulty, seed: number): ProceduralQuestion {
  const normalizedSeed = normalizeSeed(seed);
  const rng = createSeededRng(deriveSeed('logic', difficulty, normalizedSeed));
  const id = `proc-logic-${difficulty}-${normalizedSeed}`;

  if (difficulty === 'easy') {
    const p = rng.int(0, 1) === 1;
    const q = rng.int(0, 1) === 1;
    const r = rng.int(0, 1) === 1;
    const vals: Bool3 = { p, q, r };
    const variant = rng.int(0, 1);

    if (variant === 0) {
      const target = rng.int(0, 1) === 1;
      const matching = rng.shuffle(COMPOUND_POOL_3.filter((item) => item.eval(vals) === target));
      const nonMatching = rng.shuffle(COMPOUND_POOL_3.filter((item) => item.eval(vals) !== target));

      const correctExpr = matching[0]!;
      const distractors: McqOptionCandidate[] = nonMatching.slice(0, 6).map((item) => ({
        content: `$${item.latex}$`,
        distractorNoteTh: `เมื่อแทนค่าแล้วประพจน์นี้มีค่าความจริงเป็น $${tf(!target)}$ โดย $${item.stepLatex(vals)}$`,
      }));

      const { options, correctOptionId } = buildUniqueMcqOptions(
        rng,
        { content: `$${correctExpr.latex}$` },
        distractors,
        (k) => {
          const fb = nonMatching[k % nonMatching.length]!;
          return { content: `$${fb.latex}$` };
        },
      );

      return {
        id,
        topicId: 'logic',
        subtopicId: 'logic-propositions-tables',
        examTrack: 'term1',
        difficulty: 'easy',
        type: 'mcq5',
        points: 3,
        stemTh: `กำหนดให้ $p \\equiv ${tf(p)}$, $q \\equiv ${tf(q)}$ และ $r \\equiv ${tf(r)}$ ประพจน์ในข้อใดต่อไปนี้มีค่าความจริงเป็น $${tf(target)}$`,
        options,
        correctOptionId,
        hintsTh: [
          `เริ่มจากเขียนค่านิเสธไว้ข้างๆ: $\\sim p \\equiv ${tf(!p)}$, $\\sim q \\equiv ${tf(!q)}$ และ $\\sim r \\equiv ${tf(!r)}$`,
          'คำนวณค่าความจริงในวงเล็บย่อยแต่ละตัวเลือกก่อน แล้วจึงเชื่อมด้วยตัวเชื่อมหลักนอกวงเล็บ',
        ],
        markScheme: [
          {
            marks: 1,
            criterionTh: 'ระบุค่าความจริงของประพจน์ย่อยและนิเสธได้ถูกต้อง',
            mathLatex: `p \\equiv ${tf(p)},\\quad q \\equiv ${tf(q)},\\quad r \\equiv ${tf(r)}`,
          },
          {
            marks: 1,
            criterionTh: 'แทนค่าความจริงลงในวงเล็บย่อยของตัวเลือกที่ถูกต้องได้แม่นยำ',
            mathLatex: correctExpr.stepLatex(vals),
          },
          {
            marks: 1,
            criterionTh: `สรุปตัวเลือกที่มีค่าความจริงเป็น $${tf(target)}$ ได้ถูกต้อง`,
            mathLatex: `${correctExpr.latex} \\equiv ${tf(target)}`,
          },
        ],
        workedSolutionSummaryTh: `เมื่อแทน $p \\equiv ${tf(p)}$, $q \\equiv ${tf(q)}$ และ $r \\equiv ${tf(r)}$ ลงใน $${correctExpr.latex}$ จะได้ $${correctExpr.stepLatex(vals)}$ ซึ่งเป็นเพียงข้อเดียวที่มีค่าความจริงเป็น $${tf(target)}$`,
        examinerTipTh: 'จำกรณีเฉพาะของตัวเชื่อมหลักให้แม่น เช่น ถ้าพบ $F \\to (\\dots)$ หรือ $T \\lor (\\dots)$ จะได้ $T$ ทันทีโดยไม่ต้องคิดอีกฝั่ง',
        relatedLabId: 'lab-logic',
        isProcedural: true,
        seed: normalizedSeed,
        generatorId: 'gen-logic-easy-truth-eval',
      };
    }

    // Variant 1: Evaluate 3 compound propositions in order and match the ordered triple
    const picked = rng.shuffle(COMPOUND_POOL_3).slice(0, 3);
    const e1 = picked[0]!;
    const e2 = picked[1]!;
    const e3 = picked[2]!;
    const v1 = e1.eval(vals);
    const v2 = e2.eval(vals);
    const v3 = e3.eval(vals);
    const ansStr = `$${tf(v1)}, ${tf(v2)}, ${tf(v3)}$`;

    const allTriples: readonly [boolean, boolean, boolean][] = [
      [!v1, v2, v3],
      [v1, !v2, v3],
      [v1, v2, !v3],
      [!v1, !v2, v3],
      [v1, !v2, !v3],
      [!v1, v2, !v3],
      [!v1, !v2, !v3],
    ];

    const distractorCandidates: McqOptionCandidate[] = allTriples.map(([a, b, c]) => {
      const wrongPositions: string[] = [];
      if (a !== v1) wrongPositions.push('ประพจน์ที่ 1');
      if (b !== v2) wrongPositions.push('ประพจน์ที่ 2');
      if (c !== v3) wrongPositions.push('ประพจน์ที่ 3');
      return {
        content: `$${tf(a)}, ${tf(b)}, ${tf(c)}$`,
        distractorNoteTh: `ค่าความจริงของ${wrongPositions.join('และ')}คลาดเคลื่อน ลองตรวจสอบการแทนค่าอีกครั้ง`,
      };
    });

    const { options, correctOptionId } = buildUniqueMcqOptions(
      rng,
      { content: ansStr },
      distractorCandidates,
      (k) => {
        const t = allTriples[k % allTriples.length]!;
        return { content: `$${tf(t[0])}, ${tf(t[1])}, ${tf(t[2])}$` };
      },
    );

    return {
      id,
      topicId: 'logic',
      subtopicId: 'logic-propositions-tables',
      examTrack: 'term1',
      difficulty: 'easy',
      type: 'mcq5',
      points: 3,
      stemTh: `กำหนดให้ $p \\equiv ${tf(p)}$, $q \\equiv ${tf(q)}$ และ $r \\equiv ${tf(r)}$ จงหาค่าความจริงของประพจน์ $${e1.latex}$, $${e2.latex}$ และ $${e3.latex}$ ตามลำดับ`,
      options,
      correctOptionId,
      hintsTh: [
        'คิดค่าความจริงแยกทีละประพจน์จากซ้ายไปขวา โดยทำภายในวงเล็บให้เสร็จก่อน',
        `ตรวจสอบประพจน์แรกก่อน: $${e1.latex}$ มีค่าความจริงเป็น $${tf(v1)}$ เพื่อช่วยตัดตัวเลือก`,
      ],
      markScheme: [
        {
          marks: 1,
          criterionTh: 'หาค่าความจริงของประพจน์ที่ 1 ได้ถูกต้อง',
          mathLatex: e1.stepLatex(vals),
        },
        {
          marks: 1,
          criterionTh: 'หาค่าความจริงของประพจน์ที่ 2 ได้ถูกต้อง',
          mathLatex: e2.stepLatex(vals),
        },
        {
          marks: 1,
          criterionTh: 'หาค่าความจริงของประพจน์ที่ 3 และสรุปลำดับคำตอบได้ถูกต้อง',
          mathLatex: e3.stepLatex(vals),
        },
      ],
      workedSolutionSummaryTh: `แทนค่าทีละประพจน์ได้ $${e1.latex} \\equiv ${tf(v1)}$, $${e2.latex} \\equiv ${tf(v2)}$ และ $${e3.latex} \\equiv ${tf(v3)}$ จึงตอบ $${tf(v1)}, ${tf(v2)}, ${tf(v3)}$`,
      examinerTipTh: 'ในโจทย์ถามค่าความจริงตามลำดับ หากหาตัวแรกและตัวที่สองได้แม่นยำมักจะตัดตัวเลือกผิดออกไปได้ทันที $3$ ข้อ',
      relatedLabId: 'lab-logic',
      isProcedural: true,
      seed: normalizedSeed,
      generatorId: 'gen-logic-easy-truth-eval',
    };
  }

  if (difficulty === 'medium') {
    const variant = rng.int(0, 1);

    if (variant === 0) {
      // Variant 0: Count rows in an 8-row truth table where a parameterized 3-variable proposition is T or F
      const negP = rng.int(0, 1) === 1;
      const negQ = rng.int(0, 1) === 1;
      const negR = rng.int(0, 1) === 1;
      const lp = litLatex('p', negP);
      const lq = litLatex('q', negQ);
      const lr = litLatex('r', negR);
      const pattern = rng.int(0, 4);
      const askTrue = rng.int(0, 1) === 1;

      let exprLatex = '';
      let evalFn: (v: Bool3) => boolean;
      let structureHint = '';

      if (pattern === 0) {
        exprLatex = `(${lp} \\lor ${lq}) \\to ${lr}`;
        evalFn = ({ p, q, r }) => imp(litEval(p, negP) || litEval(q, negQ), litEval(r, negR));
        structureHint = `ประพจน์รูป $(A \\lor B) \\to C$ จะเป็น $F$ เฉพาะเมื่อ $A \\lor B \\equiv T$ ($3$ คู่) และ $C \\equiv F$ ($1$ กรณี)`;
      } else if (pattern === 1) {
        exprLatex = `(${lp} \\land ${lq}) \\to ${lr}`;
        evalFn = ({ p, q, r }) => imp(litEval(p, negP) && litEval(q, negQ), litEval(r, negR));
        structureHint = `ประพจน์รูป $(A \\land B) \\to C$ จะเป็น $F$ เฉพาะเมื่อ $A \\equiv T$, $B \\equiv T$ และ $C \\equiv F$ (เพียง $1$ กรณี)`;
      } else if (pattern === 2) {
        exprLatex = `${lp} \\to (${lq} \\land ${lr})`;
        evalFn = ({ p, q, r }) => imp(litEval(p, negP), litEval(q, negQ) && litEval(r, negR));
        structureHint = `ประพจน์รูป $A \\to (B \\land C)$ จะเป็น $F$ เฉพาะเมื่อ $A \\equiv T$ และ $B \\land C \\equiv F$ ($3$ คู่ของ $B, C$)`;
      } else if (pattern === 3) {
        exprLatex = `(${lp} \\land ${lq}) \\lor (${lq} \\land ${lr})`;
        evalFn = ({ p, q, r }) =>
          (litEval(p, negP) && litEval(q, negQ)) || (litEval(q, negQ) && litEval(r, negR));
        structureHint = `ดึงตัวร่วมได้เป็น $${lq} \\land (${lp} \\lor ${lr})$ ซึ่งจะเป็น $T$ เฉพาะเมื่อ $${lq} \\equiv T$ และ $${lp} \\lor ${lr} \\equiv T$`;
      } else {
        exprLatex = `(${lp} \\to ${lq}) \\land (${lq} \\to ${lr})`;
        evalFn = ({ p, q, r }) =>
          imp(litEval(p, negP), litEval(q, negQ)) && imp(litEval(q, negQ), litEval(r, negR));
        structureHint = `แยกกรณีตามค่าความจริงของ $${lq}$: เมื่อ $${lq} \\equiv T$ ต้องได้ $${lr} \\equiv T$ ($2$ กรณี) และเมื่อ $${lq} \\equiv F$ ต้องได้ $${lp} \\equiv F$ ($2$ กรณี)`;
      }

      const trueCount = ALL_BOOL3.filter(evalFn).length;
      const falseCount = 8 - trueCount;
      const answerCount = askTrue ? trueCount : falseCount;
      const targetStr = tf(askTrue);

      return {
        id,
        topicId: 'logic',
        subtopicId: 'logic-propositions-tables',
        examTrack: 'term1',
        difficulty: 'medium',
        type: 'numeric_fill',
        points: 5,
        stemTh: `ในการสร้างตารางค่าความจริงทั้งหมด $8$ กรณีของประพจน์ $${exprLatex}$ จะมีกี่กรณีที่ประพจน์นี้มีค่าความจริงเป็น $${targetStr}$`,
        numericSpec: buildOmrNumericSpec(answerCount),
        hintsTh: [
          'ประพจน์ย่อย $3$ ตัว ($p, q, r$) มีแถวในตารางค่าความจริงทั้งหมด $2^3 = 8$ กรณี',
          structureHint,
        ],
        markScheme: [
          {
            marks: 2,
            criterionTh: 'ระบุจำนวนกรณีทั้งหมดของตารางค่าความจริง $3$ ประพจน์ย่อยคือ $8$ กรณี และวิเคราะห์เงื่อนไขของตัวเชื่อมหลัก',
            mathLatex: 'N = 2^3 = 8',
          },
          {
            marks: 2,
            criterionTh: `นับจำนวนกรณีที่เป็นจริงได้ $${trueCount}$ กรณี และกรณีที่เป็นเท็จได้ $${falseCount}$ กรณี`,
            mathLatex: `n(T) = ${trueCount},\\qquad n(F) = ${falseCount}`,
          },
          {
            marks: 1,
            criterionTh: `สรุปจำนวนกรณีที่มีค่าความจริงเป็น $${targetStr}$ ได้เท่ากับ $${answerCount}$ กรณี`,
            mathLatex: `n(${targetStr}) = ${answerCount}`,
          },
        ],
        workedSolutionSummaryTh: `ตารางค่าความจริงของ $${exprLatex}$ มีทั้งหมด $8$ กรณี โดยเป็น $T$ จำนวน $${trueCount}$ กรณี และเป็น $F$ จำนวน $${falseCount}$ กรณี ดังนั้นคำตอบคือ $${answerCount}$`,
        examinerTipTh: 'สังเกตว่าการใส่ $\\sim$ หน้าตัวแปรใดตัวแปรหนึ่งเพียงแค่สลับลำดับแถวในตาราง แต่ไม่เปลี่ยนจำนวนแถวที่เป็น $T$ หรือ $F$',
        relatedLabId: 'lab-logic',
        isProcedural: true,
        seed: normalizedSeed,
        generatorId: 'gen-logic-medium-truth-rows',
      };
    }

    // Variant 1: Reverse truth deduction from a false 4-variable implication (A -> B === F)
    const negP = rng.int(0, 1) === 1;
    const negQ = rng.int(0, 1) === 1;
    const negR = rng.int(0, 1) === 1;
    const negS = rng.int(0, 1) === 1;

    // A = (litP /\ litQ) === T  => litP = T, litQ = T  => p = !negP, q = !negQ
    // B = (litR \/ litS) === F  => litR = F, litS = F  => r = negR, s = negS
    const pVal = !negP;
    const qVal = !negQ;
    const rVal = negR;
    const sVal = negS;

    const exprLatex = `(${litLatex('p', negP)} \\land ${litLatex('q', negQ)}) \\to (${litLatex('r', negR)} \\lor ${litLatex('s', negS)})`;
    const formatTuple = (a: boolean, b: boolean, c: boolean, d: boolean): string =>
      `$(${tf(a)}, ${tf(b)}, ${tf(c)}, ${tf(d)})$`;

    const distractors: McqOptionCandidate[] = [
      {
        content: formatTuple(!pVal, qVal, rVal, sVal),
        distractorNoteTh: 'ค่าความจริงของ $p$ สลับผิดด้าน ตรวจสอบนิเสธในวงเล็บหน้าอีกครั้ง',
      },
      {
        content: formatTuple(pVal, !qVal, rVal, sVal),
        distractorNoteTh: 'ค่าความจริงของ $q$ สลับผิดด้าน ทำให้วงเล็บหน้ากลายเป็น $F$',
      },
      {
        content: formatTuple(pVal, qVal, !rVal, sVal),
        distractorNoteTh: 'ค่าความจริงของ $r$ สลับผิดด้าน ทำให้วงเล็บหลังกลายเป็น $T$',
      },
      {
        content: formatTuple(pVal, qVal, rVal, !sVal),
        distractorNoteTh: 'ค่าความจริงของ $s$ สลับผิดด้าน ทำให้วงเล็บหลังกลายเป็น $T$',
      },
      {
        content: formatTuple(!pVal, !qVal, !rVal, !sVal),
        distractorNoteTh: 'สลับเงื่อนไขส่วนหน้าและส่วนหลังของตัวเชื่อม $\\to$ เป็นตรงข้ามทั้งหมด',
      },
    ];

    const { options, correctOptionId } = buildUniqueMcqOptions(
      rng,
      { content: formatTuple(pVal, qVal, rVal, sVal) },
      distractors,
      (k) => {
        const bits = (k + 1) % 16;
        return {
          content: formatTuple(
            Boolean(bits & 8) ? !pVal : pVal,
            Boolean(bits & 4) ? !qVal : qVal,
            Boolean(bits & 2) ? !rVal : rVal,
            Boolean(bits & 1) ? !sVal : sVal,
          ),
        };
      },
    );

    return {
      id,
      topicId: 'logic',
      subtopicId: 'logic-equivalence-tautology',
      examTrack: 'term1',
      difficulty: 'medium',
      type: 'mcq5',
      points: 3,
      stemTh: `กำหนดให้ประพจน์ $${exprLatex}$ มีค่าความจริงเป็น $F$ ข้อใดระบุค่าความจริงของ $(p, q, r, s)$ ตามลำดับได้ถูกต้อง`,
      options,
      correctOptionId,
      hintsTh: [
        'การที่ประพจน์รูป $A \\to B$ มีค่าความจริงเป็น $F$ บังคับให้ส่วนหน้าเป็น $T$ และส่วนหลังเป็น $F$',
        `แกะแยกทีละวงเล็บ: $${litLatex('p', negP)} \\land ${litLatex('q', negQ)} \\equiv T$ และ $${litLatex('r', negR)} \\lor ${litLatex('s', negS)} \\equiv F$`,
      ],
      markScheme: [
        {
          marks: 1,
          criterionTh: 'แตกเงื่อนไขตัวเชื่อม $\\to$ เป็นเท็จได้วงเล็บหน้าเป็น $T$ และวงเล็บหลังเป็น $F$',
          mathLatex: `${litLatex('p', negP)} \\land ${litLatex('q', negQ)} \\equiv T,\\qquad ${litLatex('r', negR)} \\lor ${litLatex('s', negS)} \\equiv F`,
        },
        {
          marks: 1,
          criterionTh: `หาค่าความจริงจากวงเล็บหน้าได้ $p \\equiv ${tf(pVal)}$ และ $q \\equiv ${tf(qVal)}$`,
          mathLatex: `p \\equiv ${tf(pVal)},\\quad q \\equiv ${tf(qVal)}`,
        },
        {
          marks: 1,
          criterionTh: `หาค่าความจริงจากวงเล็บหลังได้ $r \\equiv ${tf(rVal)}$ และ $s \\equiv ${tf(sVal)}$`,
          mathLatex: `(p, q, r, s) = (${tf(pVal)}, ${tf(qVal)}, ${tf(rVal)}, ${tf(sVal)})`,
        },
      ],
      workedSolutionSummaryTh: `จากวงเล็บหน้าเป็น $T$ ได้ $p \\equiv ${tf(pVal)}, q \\equiv ${tf(qVal)}$ และจากวงเล็บหลังเป็น $F$ ได้ $r \\equiv ${tf(rVal)}, s \\equiv ${tf(sVal)}$ จึงตอบ $(${tf(pVal)}, ${tf(qVal)}, ${tf(rVal)}, ${tf(sVal)})$`,
      examinerTipTh: 'ตรวจคำตอบย้อนกลับได้เร็วโดยแทนทั้ง $4$ ค่าลงในประโยคเดิมแล้วเช็กว่าได้ $T \\to F \\equiv F$ พอดี',
      relatedLabId: 'lab-logic',
      isProcedural: true,
      seed: normalizedSeed,
      generatorId: 'gen-logic-medium-reverse-imp',
    };
  }

  // Hard: Count integers x in a finite universe U satisfying an open sentence with -> / /\ / \/
  const lo = rng.int(-5, -3);
  const hi = rng.int(4, 6);
  const k = rng.int(2, 3);
  const kSq = k * k;
  const form = rng.int(0, 2);

  let exprLatex = '';
  let predicate: (x: number) => boolean;
  let hintDetail = '';

  if (form === 0) {
    // Implication: (x^2 < k^2) -> (x > c)
    const c = rng.int(-1, 2);
    exprLatex = `(x^2 < ${kSq}) \\to (x > ${c})`;
    predicate = (x) => imp(x * x < kSq, x > c);
    hintDetail = `ประโยคเปิดรูป $P(x) \\to Q(x)$ จะเป็น $F$ เฉพาะเมื่อ $x^2 < ${kSq}$ และ $x \\le ${c}$ แล้วหักจำนวนกรณีที่เป็นเท็จออกจากจำนวนสมาชิกทั้งหมด`;
  } else if (form === 1) {
    // Conjunction: (x^2 <= k^2) /\ (x > c) with c in [-2, k - 1] guaranteeing 1 <= count < |U|
    const c = rng.int(-2, k - 1);
    exprLatex = `(x^2 \\le ${kSq}) \\land (x > ${c})`;
    predicate = (x) => x * x <= kSq && x > c;
    hintDetail = `เงื่อนไขตัวเชื่อม $\\land$ ต้องเป็นจริงพร้อมกันทั้ง $x^2 \\le ${kSq}$ (คือ $-${k} \\le x \\le ${k}$) และ $x > ${c}$`;
  } else {
    // Disjunction: (x < c) \/ (x^2 >= k^2) with c in [-1, 1] guaranteeing 1 <= count < |U|
    const c = rng.int(-1, 1);
    exprLatex = `(x < ${c}) \\lor (x^2 \\ge ${kSq})`;
    predicate = (x) => x < c || x * x >= kSq;
    hintDetail = `เงื่อนไขตัวเชื่อม $\\lor$ จะเป็นจริงเมื่อเข้าเงื่อนไขอย่างน้อยหนึ่งข้างคือ $x < ${c}$ หรือ $|x| \\ge ${k}$ (นับแล้วระวังอย่านับตัวซ้ำสองรอบ)`;
  }

  const universe: number[] = [];
  const satisfying: number[] = [];
  for (let x = lo; x <= hi; x += 1) {
    universe.push(x);
    if (predicate(x)) {
      satisfying.push(x);
    }
  }
  const totalU = universe.length;
  const count = satisfying.length;

  return {
    id,
    topicId: 'logic',
    subtopicId: 'logic-quantifiers',
    examTrack: 'term1',
    difficulty: 'hard',
    type: 'numeric_fill',
    points: 5,
    stemTh: `กำหนดเอกภพสัมพัทธ์ $\\mathcal{U} = \\{x \\in \\mathbb{Z} \\mid ${lo} \\le x \\le ${hi}\\}$ จงหาจำนวนสมาชิก $x \\in \\mathcal{U}$ ทั้งหมดที่ทำให้ประโยคเปิด $${exprLatex}$ มีค่าความจริงเป็น $T$`,
    numericSpec: buildOmrNumericSpec(count),
    hintsTh: [
      `เอกภพสัมพัทธ์ $\\mathcal{U}$ มีจำนวนเต็มทั้งหมด $${hi} - (${lo}) + 1 = ${totalU}$ จำนวน`,
      hintDetail,
    ],
    markScheme: [
      {
        marks: 2,
        criterionTh: `ระบุจำนวนสมาชิกทั้งหมดในเอกภพสัมพัทธ์ได้ $|\\mathcal{U}| = ${totalU}$ และวิเคราะห์เงื่อนไขของประโยคเปิด`,
        mathLatex: `|\\mathcal{U}| = ${hi} - (${lo}) + 1 = ${totalU}`,
      },
      {
        marks: 2,
        criterionTh: 'แจกแจงเซตของสมาชิก $x \\in \\mathcal{U}$ ที่ทำให้ประโยคเปิดมีค่าความจริงเป็น $T$ ได้ครบถ้วน',
        mathLatex: `S = \\{${satisfying.join(', ')}\\}`,
      },
      {
        marks: 1,
        criterionTh: `นับจำนวนสมาชิกที่สอดคล้องทั้งหมดได้เท่ากับ $${count}$ จำนวน`,
        mathLatex: `n(S) = ${count}`,
      },
    ],
    workedSolutionSummaryTh: `เมื่อตรวจสอบสมาชิกทั้ง $${totalU}$ จำนวนใน $\\mathcal{U}$ พบว่าสมาชิกที่ทำให้ $${exprLatex}$ เป็นจริงคือ $\\{${satisfying.join(', ')}\\}$ รวมทั้งหมด $${count}$ จำนวน`,
    examinerTipTh: 'ระวังขอบเขตของอสมการแบบเคร่งครัด ($<, >$) กับแบบรวมเท่ากับ ($\\le, \\ge$) และอย่าลืมว่า $F \\to F$ มีค่าความจริงเป็น $T$',
    relatedLabId: 'lab-logic',
    isProcedural: true,
    seed: normalizedSeed,
    generatorId: 'gen-logic-hard-quantifier-count',
  };
}
