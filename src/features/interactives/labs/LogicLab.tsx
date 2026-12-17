import { useEffect, useMemo, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent } from 'react';
import type { InteractiveLabProps } from '../../../types';
import { Badge } from '../../../components/ui/Badge';
import { Callout } from '../../../components/ui/Callout';
import { MathFormula } from '../../../components/math/MathFormula';
import { InteractiveLabShell } from '../InteractiveLabShell';
import {
  LAB_PRESETS_BY_ID,
  LOGIC_PAIRS,
  QUANTIFIER_PREDICATES,
  QUANTIFIER_UNIVERSE,
  analyzeLogicPair,
  analyzeQuantifier,
  evaluateLogicPairRow,
} from './labMath';
import type { LogicPairId, LogicTruthRow, QuantifierPredicateId } from './labMath';

type LogicMode = 'propositional' | 'quantifier';

interface LogicState {
  mode: LogicMode;
  pairId: LogicPairId;
  p: boolean;
  q: boolean;
  predicateId: QuantifierPredicateId;
  inspectedX: number;
  activePresetId: string | null;
}

const LOGIC_PAIR_ORDER: readonly LogicPairId[] = [
  'implication',
  'demorgan',
  'contrapositive',
  'demorgan-or',
  'converse-trap',
];

const QUANTIFIER_PREDICATE_ORDER: readonly QuantifierPredicateId[] = [
  'x2-eq-4',
  'x2-ge-0',
  'x-gt-0',
  'x2-lt-0',
];

function makeStateForPreset(presetId?: string): LogicState {
  const base: LogicState = {
    mode: 'propositional',
    pairId: 'implication',
    p: true,
    q: false,
    predicateId: 'x2-eq-4',
    inspectedX: 2,
    activePresetId: 'implication',
  };

  switch (presetId) {
    case 'implication':
      return { ...base, mode: 'propositional', pairId: 'implication', p: true, q: false, activePresetId: 'implication' };
    case 'demorgan':
      return { ...base, mode: 'propositional', pairId: 'demorgan', p: true, q: false, activePresetId: 'demorgan' };
    case 'contrapositive':
      return { ...base, mode: 'propositional', pairId: 'contrapositive', p: true, q: false, activePresetId: 'contrapositive' };
    case 'quantifier':
      return {
        ...base,
        mode: 'quantifier',
        predicateId: 'x2-eq-4',
        inspectedX: 2,
        activePresetId: 'quantifier',
      };
    default:
      return base;
  }
}

function tfLabel(v: boolean): 'T' | 'F' {
  return v ? 'T' : 'F';
}

function tfThai(v: boolean): string {
  return v ? 'จริง (T)' : 'เท็จ (F)';
}

function wireClass(v: boolean): string {
  return v ? 'lab-logic-wire lab-logic-wire--true' : 'lab-logic-wire lab-logic-wire--false';
}

function nodeBoxClass(v: boolean): string {
  return v ? 'lab-logic-node lab-logic-node--true' : 'lab-logic-node lab-logic-node--false';
}

interface GateBoxProps {
  x: number;
  y: number;
  w?: number;
  h?: number;
  symbol: string;
  subLabel: string;
  value: boolean;
}

function GateBox({ x, y, w = 78, h = 46, symbol, subLabel, value }: GateBoxProps) {
  return (
    <g>
      <rect
        x={x - w / 2}
        y={y - h / 2}
        width={w}
        height={h}
        rx={9}
        className={nodeBoxClass(value)}
      />
      <text className="lab-logic-gate-symbol" x={x} y={y - 3} textAnchor="middle">
        {symbol}
      </text>
      <text className="lab-logic-gate-sub" x={x} y={y + 14} textAnchor="middle">
        {subLabel}: {tfLabel(value)}
      </text>
    </g>
  );
}

interface PropositionalDiagramProps {
  pairId: LogicPairId;
  activeRow: LogicTruthRow;
  isEquivalent: boolean;
  onToggleP: () => void;
  onToggleQ: () => void;
}

function PropositionalSignalDiagram({
  pairId,
  activeRow,
  isEquivalent,
  onToggleP,
  onToggleQ,
}: PropositionalDiagramProps) {
  const { p, q, lhs, rhs, iff, midLhs, midRhs1, midRhs2 } = activeRow;
  const pair = LOGIC_PAIRS[pairId];

  const handleKeyToggle = (e: ReactKeyboardEvent<SVGGElement>, fn: () => void) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      fn();
    }
  };

  return (
    <svg
      className="lab-svg"
      viewBox="0 0 560 320"
      role="group"
      aria-label={`แผนภาพสัญญาณตรรกศาสตร์เปรียบเทียบ ${pair.lhsPlain} กับ ${pair.rhsPlain} เมื่อ p เป็น ${tfThai(p)} และ q เป็น ${tfThai(q)}`}
    >
      {/* Lane Backdrop Panels */}
      <rect x={118} y={24} width={332} height={116} rx={10} className="lab-logic-lane" />
      <text className="lab-logic-lane-title" x={132} y={44}>
        ฝั่งซ้าย (LHS): {pair.lhsPlain}
      </text>

      <rect x={118} y={176} width={332} height={120} rx={10} className="lab-logic-lane" />
      <text className="lab-logic-lane-title" x={132} y={196}>
        ฝั่งขวา (RHS): {pair.rhsPlain}
      </text>

      {/* --- TOP LANE WIRES & GATES (LHS) --- */}
      {pairId === 'demorgan' || pairId === 'demorgan-or' ? (
        <>
          <path d="M 86 100 C 132 100, 140 76, 178 76" className={wireClass(p)} />
          <path d="M 86 220 C 120 220, 134 102, 178 102" className={wireClass(q)} />
          <path d="M 256 89 L 310 89" className={wireClass(Boolean(midLhs))} />
          <GateBox
            x={217}
            y={89}
            symbol={pairId === 'demorgan' ? '∧' : '∨'}
            subLabel={pairId === 'demorgan' ? 'p ∧ q' : 'p ∨ q'}
            value={Boolean(midLhs)}
          />
          <GateBox x={352} y={89} w={84} symbol="~" subLabel={pair.lhsPlain} value={lhs} />
          <path d="M 394 89 C 446 89, 456 140, 474 148" className={wireClass(lhs)} />
        </>
      ) : (
        <>
          <path d="M 86 100 C 160 100, 180 78, 240 78" className={wireClass(p)} />
          <path d="M 86 220 C 130 220, 160 104, 240 104" className={wireClass(q)} />
          <GateBox x={294} y={91} w={108} symbol="→" subLabel={pair.lhsPlain} value={lhs} />
          <path d="M 348 91 C 430 91, 454 140, 474 148" className={wireClass(lhs)} />
        </>
      )}

      {/* --- BOTTOM LANE WIRES & GATES (RHS) --- */}
      {pairId === 'implication' ? (
        <>
          <path d="M 86 100 C 124 100, 132 224, 178 224" className={wireClass(p)} />
          <path d="M 256 224 L 310 228" className={wireClass(Boolean(midRhs1))} />
          <path d="M 86 220 C 148 220, 210 264, 310 252" className={wireClass(q)} />
          <GateBox x={217} y={224} symbol="~" subLabel="~p" value={Boolean(midRhs1)} />
          <GateBox x={356} y={240} w={92} symbol="∨" subLabel="~p ∨ q" value={rhs} />
          <path d="M 402 240 C 446 240, 456 180, 474 172" className={wireClass(rhs)} />
        </>
      ) : pairId === 'converse-trap' ? (
        <>
          <path d="M 86 220 C 156 220, 186 226, 240 226" className={wireClass(q)} />
          <path d="M 86 100 C 122 100, 146 254, 240 254" className={wireClass(p)} />
          <GateBox x={294} y={240} w={108} symbol="→" subLabel="q → p" value={rhs} />
          <path d="M 348 240 C 430 240, 454 180, 474 172" className={wireClass(rhs)} />
        </>
      ) : (
        <>
          {/* Two NOT gates (~p and ~q, or ~q and ~p for contrapositive) */}
          {pairId === 'contrapositive' ? (
            <>
              <path d="M 86 220 C 134 220, 142 220, 178 220" className={wireClass(q)} />
              <path d="M 86 100 C 118 100, 128 266, 178 266" className={wireClass(p)} />
              <GateBox x={214} y={220} w={72} h={36} symbol="~" subLabel="~q" value={Boolean(midRhs1)} />
              <GateBox x={214} y={266} w={72} h={36} symbol="~" subLabel="~p" value={Boolean(midRhs2)} />
            </>
          ) : (
            <>
              <path d="M 86 100 C 122 100, 134 220, 178 220" className={wireClass(p)} />
              <path d="M 86 220 C 134 220, 144 266, 178 266" className={wireClass(q)} />
              <GateBox x={214} y={220} w={72} h={36} symbol="~" subLabel="~p" value={Boolean(midRhs1)} />
              <GateBox x={214} y={266} w={72} h={36} symbol="~" subLabel="~q" value={Boolean(midRhs2)} />
            </>
          )}
          <path d="M 250 220 C 282 220, 286 232, 310 232" className={wireClass(Boolean(midRhs1))} />
          <path d="M 250 266 C 282 266, 286 252, 310 252" className={wireClass(Boolean(midRhs2))} />
          <GateBox
            x={356}
            y={242}
            w={94}
            symbol={pairId === 'demorgan' ? '∨' : pairId === 'demorgan-or' ? '∧' : '→'}
            subLabel={pair.rhsPlain}
            value={rhs}
          />
          <path d="M 403 242 C 446 242, 456 180, 474 172" className={wireClass(rhs)} />
        </>
      )}

      {/* --- INTERACTIVE INPUT NODES (p, q) --- */}
      <g
        role="button"
        tabIndex={0}
        className="lab-logic-input-btn"
        aria-pressed={p}
        aria-label={`สลับค่าความจริงของประพจน์ p ปัจจุบันคือ ${tfThai(p)}`}
        data-testid="lab-logic-svg-toggle-p"
        onClick={onToggleP}
        onKeyDown={(e) => handleKeyToggle(e, onToggleP)}
      >
        <rect x={18} y={72} width={68} height={56} rx={12} className={nodeBoxClass(p)} />
        <text className="lab-logic-input-var" x={52} y={96} textAnchor="middle">
          p
        </text>
        <text className="lab-logic-input-val" x={52} y={117} textAnchor="middle">
          {tfLabel(p)} · คลิกสลับ
        </text>
      </g>

      <g
        role="button"
        tabIndex={0}
        className="lab-logic-input-btn"
        aria-pressed={q}
        aria-label={`สลับค่าความจริงของประพจน์ q ปัจจุบันคือ ${tfThai(q)}`}
        data-testid="lab-logic-svg-toggle-q"
        onClick={onToggleQ}
        onKeyDown={(e) => handleKeyToggle(e, onToggleQ)}
      >
        <rect x={18} y={192} width={68} height={56} rx={12} className={nodeBoxClass(q)} />
        <text className="lab-logic-input-var" x={52} y={216} textAnchor="middle">
          q
        </text>
        <text className="lab-logic-input-val" x={52} y={237} textAnchor="middle">
          {tfLabel(q)} · คลิกสลับ
        </text>
      </g>

      {/* --- EQUIVALENCE BRIDGE NODE (LHS <-> RHS) --- */}
      <g>
        <rect x={470} y={122} width={78} height={76} rx={12} className={nodeBoxClass(iff)} />
        <text className="lab-logic-gate-symbol" x={509} y={149} textAnchor="middle">
          {isEquivalent ? '≡' : '↔'}
        </text>
        <text className="lab-logic-input-var" x={509} y={171} textAnchor="middle">
          {tfLabel(iff)}
        </text>
        <text className="lab-logic-gate-sub" x={509} y={189} textAnchor="middle">
          {iff ? 'ตรงกัน' : 'ขัดแย้ง'}
        </text>
      </g>
    </svg>
  );
}

interface QuantifierDiagramProps {
  predicateId: QuantifierPredicateId;
  inspectedX: number;
  onSelectX: (x: number) => void;
}

function QuantifierSignalDiagram({
  predicateId,
  inspectedX,
  onSelectX,
}: QuantifierDiagramProps) {
  const analysis = useMemo(() => analyzeQuantifier(predicateId), [predicateId]);
  const xCoords = [72, 176, 280, 384, 488];

  const handleKeySelect = (e: ReactKeyboardEvent<SVGGElement>, xVal: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelectX(xVal);
    }
  };

  return (
    <svg
      className="lab-svg"
      viewBox="0 0 560 320"
      role="group"
      aria-label={`แผนภาพตัวบ่งปริมาณสำหรับ ${analysis.predicate.labelTh} บนเอกภพสัมพัทธ์ U`}
    >
      {/* Universe Box */}
      <rect x={18} y={16} width={524} height={134} rx={10} className="lab-logic-lane" />
      <text className="lab-logic-lane-title" x={34} y={38}>
        เอกภพสัมพัทธ์ U = &#123;-2, -1, 0, 1, 2&#125; — คลิกแต่ละสมาชิกเพื่อตรวจสอบการแทนค่า
      </text>

      {/* Wires from each element to ∀x and ∃x aggregators */}
      {analysis.elements.map((el, idx) => {
        const cx = xCoords[idx];
        return (
          <g key={`wires-${el.x}`}>
            <path
              d={`M ${cx} 134 C ${cx} 178, 168 182, 168 218`}
              className={wireClass(el.value)}
            />
            <path
              d={`M ${cx} 134 C ${cx} 178, 392 182, 392 218`}
              className={wireClass(el.value)}
            />
          </g>
        );
      })}

      {/* 5 Clickable Domain Element Nodes */}
      {analysis.elements.map((el, idx) => {
        const cx = xCoords[idx];
        const isSelected = el.x === inspectedX;
        return (
          <g
            key={`el-${el.x}`}
            role="button"
            tabIndex={0}
            className="lab-logic-input-btn"
            aria-pressed={isSelected}
            aria-label={`สมาชิก x เท่ากับ ${el.x} ได้ค่าความจริง ${tfThai(el.value)}`}
            data-testid={`lab-logic-universe-${el.x}`}
            onClick={() => onSelectX(el.x)}
            onKeyDown={(e) => handleKeySelect(e, el.x)}
          >
            <rect
              x={cx - 44}
              y={54}
              width={88}
              height={80}
              rx={10}
              className={`${nodeBoxClass(el.value)}${isSelected ? ' lab-logic-node--selected' : ''}`}
            />
            <text className="lab-logic-input-var" x={cx} y={80} textAnchor="middle">
              x = {el.x}
            </text>
            <text className="lab-logic-gate-sub" x={cx} y={102} textAnchor="middle">
              P({el.x}) = {tfLabel(el.value)}
            </text>
            <text className="lab-logic-gate-sub" x={cx} y={121} textAnchor="middle">
              {el.value ? 'จริง ✓' : 'เท็จ ✕'}
            </text>
          </g>
        );
      })}

      {/* ∀x Aggregator Gate (AND of all U) */}
      <g>
        <rect
          x={56}
          y={218}
          width={224}
          height={82}
          rx={12}
          className={nodeBoxClass(analysis.forAll)}
        />
        <text className="lab-logic-input-var" x={168} y={246} textAnchor="middle">
          ∀x [P(x)] = {tfLabel(analysis.forAll)}
        </text>
        <text className="lab-logic-gate-sub" x={168} y={268} textAnchor="middle">
          ต้องจริงทุกตัวใน U
        </text>
        <text className="lab-logic-gate-sub" x={168} y={288} textAnchor="middle">
          {analysis.forAll
            ? 'จริงครบทุกตัว ✓'
            : `ตัวอย่างค้าน: x = ${analysis.counterexampleForAll}`}
        </text>
      </g>

      {/* ∃x Aggregator Gate (OR of all U) */}
      <g>
        <rect
          x={280}
          y={218}
          width={224}
          height={82}
          rx={12}
          className={nodeBoxClass(analysis.exists)}
        />
        <text className="lab-logic-input-var" x={392} y={246} textAnchor="middle">
          ∃x [P(x)] = {tfLabel(analysis.exists)}
        </text>
        <text className="lab-logic-gate-sub" x={392} y={268} textAnchor="middle">
          จริงอย่างน้อย 1 ตัวใน U
        </text>
        <text className="lab-logic-gate-sub" x={392} y={288} textAnchor="middle">
          {analysis.exists
            ? `ตัวอย่างยืนยัน: x = ${analysis.witnessForExists}`
            : 'ไม่มี x ใดทำให้เป็นจริง'}
        </text>
      </g>
    </svg>
  );
}

/**
 * Grade 10 (M.4) Interactive Propositional Logic & Quantifiers Lab (`lab-logic`).
 * Live signal-flow circuit visualization, interactive p/q toggles, full truth table with
 * active-row highlighting, equivalence/tautology verdicts, and quantifier evaluator on U.
 */
export function LogicLab({ initialPresetId, compact = false }: InteractiveLabProps) {
  const [state, setState] = useState<LogicState>(() => makeStateForPreset(initialPresetId));

  useEffect(() => {
    if (initialPresetId) {
      const known = ['implication', 'demorgan', 'contrapositive', 'quantifier'];
      if (known.includes(initialPresetId)) {
        setState(makeStateForPreset(initialPresetId));
      }
    }
  }, [initialPresetId]);

  const pairAnalysis = useMemo(() => analyzeLogicPair(state.pairId), [state.pairId]);
  const activeRow = useMemo(
    () => evaluateLogicPairRow(state.pairId, state.p, state.q),
    [state.pairId, state.p, state.q],
  );
  const quantAnalysis = useMemo(
    () => analyzeQuantifier(state.predicateId),
    [state.predicateId],
  );
  const inspectedElement = useMemo(
    () =>
      quantAnalysis.elements.find((el) => el.x === state.inspectedX) ?? quantAnalysis.elements[0],
    [quantAnalysis, state.inspectedX],
  );

  const handleSelectPreset = (presetId: string) => {
    setState(makeStateForPreset(presetId));
  };

  const handleReset = () => {
    setState(makeStateForPreset('implication'));
  };

  const toggleP = () =>
    setState((prev) => ({ ...prev, p: !prev.p }));
  const toggleQ = () =>
    setState((prev) => ({ ...prev, q: !prev.q }));

  const ControlsHeading = compact ? 'h4' : 'h3';

  const formulaLatex =
    state.mode === 'propositional'
      ? pairAnalysis.formulaLatex
      : `\\forall x\\,[${quantAnalysis.predicate.predicateLatex}] \\equiv \\text{${tfLabel(quantAnalysis.forAll)}}, \\quad \\exists x\\,[${quantAnalysis.predicate.predicateLatex}] \\equiv \\text{${tfLabel(quantAnalysis.exists)}}`;

  const formulaSecondary =
    state.mode === 'propositional' ? (
      <span>
        ตรวจสอบสัจนิรันดร์:{' '}
        <MathFormula
          latex={`(${pairAnalysis.pair.lhsLatex}) \\leftrightarrow (${pairAnalysis.pair.rhsLatex})`}
        />{' '}
        ·{' '}
        <Badge variant={pairAnalysis.isEquivalent ? 'emerald' : 'crimson'} size="sm">
          {pairAnalysis.isEquivalent ? 'สมมูลกันทุกกรณี · สัจนิรันดร์' : 'ไม่เป็นสัจนิรันดร์'}
        </Badge>
      </span>
    ) : (
      <span>
        นิเสธตัวบ่งปริมาณ:{' '}
        <MathFormula
          latex={`\\sim[\\forall x,\\; ${quantAnalysis.predicate.predicateLatex}] \\equiv \\exists x,\\; ${quantAnalysis.predicate.negatedLatex}`}
        />{' '}
        ({tfThai(quantAnalysis.notForAll)})
      </span>
    );

  const toolbar = (
    <div className="lab-segmented" role="group" aria-label="เลือกโหมดห้องทดลองตรรกศาสตร์">
      <button
        type="button"
        className="lab-segmented__btn"
        data-testid="lab-logic-mode-propositional"
        aria-pressed={state.mode === 'propositional'}
        onClick={() => setState((prev) => ({ ...prev, mode: 'propositional' }))}
      >
        สมมูลประพจน์ &amp; ตารางค่าความจริง
      </button>
      <button
        type="button"
        className="lab-segmented__btn"
        data-testid="lab-logic-mode-quantifier"
        aria-pressed={state.mode === 'quantifier'}
        onClick={() => setState((prev) => ({ ...prev, mode: 'quantifier' }))}
      >
        ตัวบ่งปริมาณ (∀x, ∃x) บน U
      </button>
    </div>
  );

  const canvas = (
    <div className="lab-canvas-frame">
      <div className="lab-canvas-frame__header">
        <span className="lab-canvas-frame__caption">
          {state.mode === 'propositional'
            ? 'แผนภาพการไหลของค่าความจริง (คลิกที่ p หรือ q เพื่อสลับค่า T/F)'
            : 'แผนภาพการประเมินตัวบ่งปริมาณบนเอกภพสัมพัทธ์ U = {-2, -1, 0, 1, 2}'}
        </span>
        <div className="lab-legend" aria-hidden="true">
          <span className="lab-legend__item">
            <span className="lab-legend__swatch lab-legend__swatch--c2" />
            <span>จริง (T) · เส้นทึบ</span>
          </span>
          <span className="lab-legend__item">
            <span className="lab-legend__swatch lab-legend__swatch--crimson-dashed" />
            <span>เท็จ (F) · เส้นประ</span>
          </span>
        </div>
      </div>

      {state.mode === 'propositional' ? (
        <>
          <PropositionalSignalDiagram
            pairId={state.pairId}
            activeRow={activeRow}
            isEquivalent={pairAnalysis.isEquivalent}
            onToggleP={toggleP}
            onToggleQ={toggleQ}
          />

          <div
            className={`lab-alert ${pairAnalysis.isEquivalent ? 'lab-alert--success' : 'lab-alert--error'}`}
            data-testid="lab-logic-verdict-banner"
          >
            <strong>สรุปผลตารางค่าความจริง:</strong> {pairAnalysis.verdictTh} —{' '}
            {pairAnalysis.pair.summaryTh}
          </div>

          <div className="lab-truth-table-wrap">
            <table
              className="lab-truth-table"
              data-testid="lab-logic-truth-table"
              aria-label={`ตารางค่าความจริงเปรียบเทียบ ${pairAnalysis.pair.lhsPlain} กับ ${pairAnalysis.pair.rhsPlain}`}
            >
              <thead>
                <tr>
                  <th scope="col">p</th>
                  <th scope="col">q</th>
                  <th scope="col">
                    <MathFormula latex={pairAnalysis.pair.lhsLatex} />
                  </th>
                  <th scope="col">
                    <MathFormula latex={pairAnalysis.pair.rhsLatex} />
                  </th>
                  <th scope="col">
                    <MathFormula latex="\text{LHS} \leftrightarrow \text{RHS}" />
                  </th>
                </tr>
              </thead>
              <tbody>
                {pairAnalysis.rows.map((row) => {
                  const isActive = row.p === state.p && row.q === state.q;
                  const rowKey = `${tfLabel(row.p)}-${tfLabel(row.q)}`;
                  return (
                    <tr
                      key={rowKey}
                      className={
                        isActive ? 'lab-truth-table__row lab-truth-table__row--active' : 'lab-truth-table__row'
                      }
                      data-testid={`lab-logic-row-${rowKey}`}
                      data-active={isActive ? 'true' : 'false'}
                      onClick={() => setState((prev) => ({ ...prev, p: row.p, q: row.q }))}
                    >
                      <td>
                        <span className={`lab-tf-pill lab-tf-pill--${row.p ? 'true' : 'false'}`}>
                          {tfLabel(row.p)}
                        </span>
                      </td>
                      <td>
                        <span className={`lab-tf-pill lab-tf-pill--${row.q ? 'true' : 'false'}`}>
                          {tfLabel(row.q)}
                        </span>
                      </td>
                      <td>
                        <span className={`lab-tf-pill lab-tf-pill--${row.lhs ? 'true' : 'false'}`}>
                          {tfLabel(row.lhs)}
                        </span>
                      </td>
                      <td>
                        <span className={`lab-tf-pill lab-tf-pill--${row.rhs ? 'true' : 'false'}`}>
                          {tfLabel(row.rhs)}
                        </span>
                      </td>
                      <td>
                        <span className={`lab-tf-pill lab-tf-pill--${row.iff ? 'true' : 'false'}`}>
                          {tfLabel(row.iff)}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <>
          <QuantifierSignalDiagram
            predicateId={state.predicateId}
            inspectedX={state.inspectedX}
            onSelectX={(x) => setState((prev) => ({ ...prev, inspectedX: x }))}
          />

          <div className="lab-truth-table-wrap">
            <table
              className="lab-truth-table"
              data-testid="lab-logic-quantifier-table"
              aria-label="ตารางการแทนค่าสมาชิกในเอกภพสัมพัทธ์ U"
            >
              <thead>
                <tr>
                  <th scope="col">x ∈ U</th>
                  <th scope="col">การแทนค่าใน P(x)</th>
                  <th scope="col">
                    <MathFormula latex="P(x)" />
                  </th>
                  <th scope="col">
                    <MathFormula latex="\sim P(x)" />
                  </th>
                </tr>
              </thead>
              <tbody>
                {quantAnalysis.elements.map((el) => {
                  const isSelected = el.x === state.inspectedX;
                  return (
                    <tr
                      key={`qrow-${el.x}`}
                      className={
                        isSelected
                          ? 'lab-truth-table__row lab-truth-table__row--active'
                          : 'lab-truth-table__row'
                      }
                      data-active={isSelected ? 'true' : 'false'}
                      onClick={() => setState((prev) => ({ ...prev, inspectedX: el.x }))}
                    >
                      <td className="lab-truth-table__mono">{el.x}</td>
                      <td>{el.stepTh}</td>
                      <td>
                        <span className={`lab-tf-pill lab-tf-pill--${el.value ? 'true' : 'false'}`}>
                          {tfLabel(el.value)}
                        </span>
                      </td>
                      <td>
                        <span
                          className={`lab-tf-pill lab-tf-pill--${el.negatedValue ? 'true' : 'false'}`}
                        >
                          {tfLabel(el.negatedValue)}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );

  const controls = (
    <div className="lab-controls-panel">
      <ControlsHeading className="lab-controls-panel__heading">
        {state.mode === 'propositional'
          ? 'กำหนดค่าความจริงและคู่ประพจน์'
          : 'เลือกประโยคเปิด P(x) และสมาชิกใน U'}
      </ControlsHeading>

      {state.mode === 'propositional' ? (
        <>
          <div className="lab-control-field">
            <span className="lab-control-field__label">ค่าความจริงของประพจน์ p</span>
            <div className="lab-quick-row" role="group" aria-label="เลือกค่าความจริงของประพจน์ p">
              <button
                type="button"
                className="lab-quick-btn"
                data-testid="lab-logic-p-true"
                aria-pressed={state.p}
                onClick={() => setState((prev) => ({ ...prev, p: true }))}
              >
                p = T (จริง)
              </button>
              <button
                type="button"
                className="lab-quick-btn"
                data-testid="lab-logic-p-false"
                aria-pressed={!state.p}
                onClick={() => setState((prev) => ({ ...prev, p: false }))}
              >
                p = F (เท็จ)
              </button>
            </div>
          </div>

          <div className="lab-control-field">
            <span className="lab-control-field__label">ค่าความจริงของประพจน์ q</span>
            <div className="lab-quick-row" role="group" aria-label="เลือกค่าความจริงของประพจน์ q">
              <button
                type="button"
                className="lab-quick-btn"
                data-testid="lab-logic-q-true"
                aria-pressed={state.q}
                onClick={() => setState((prev) => ({ ...prev, q: true }))}
              >
                q = T (จริง)
              </button>
              <button
                type="button"
                className="lab-quick-btn"
                data-testid="lab-logic-q-false"
                aria-pressed={!state.q}
                onClick={() => setState((prev) => ({ ...prev, q: false }))}
              >
                q = F (เท็จ)
              </button>
            </div>
          </div>

          <div className="lab-control-field">
            <label htmlFor="logic-pair-select" className="lab-control-field__label">
              คู่ประพจน์ที่ต้องการตรวจสอบสมมูล
            </label>
            <select
              id="logic-pair-select"
              className="lab-select"
              data-testid="lab-logic-pair-select"
              value={state.pairId}
              onChange={(e) => {
                const nextPair = e.target.value as LogicPairId;
                const matchedPreset =
                  nextPair === 'implication' || nextPair === 'demorgan' || nextPair === 'contrapositive'
                    ? nextPair
                    : null;
                setState((prev) => ({
                  ...prev,
                  pairId: nextPair,
                  activePresetId: matchedPreset,
                }));
              }}
            >
              {LOGIC_PAIR_ORDER.map((id) => {
                const item = LOGIC_PAIRS[id];
                return (
                  <option key={id} value={id}>
                    {item.titleTh}: {item.lhsPlain} กับ {item.rhsPlain}
                  </option>
                );
              })}
            </select>
          </div>
        </>
      ) : (
        <>
          <div className="lab-control-field">
            <label htmlFor="logic-predicate-select" className="lab-control-field__label">
              ประโยคเปิด P(x) บนเอกภพสัมพัทธ์ U = &#123;-2, -1, 0, 1, 2&#125;
            </label>
            <select
              id="logic-predicate-select"
              className="lab-select"
              data-testid="lab-logic-predicate-select"
              value={state.predicateId}
              onChange={(e) =>
                setState((prev) => ({
                  ...prev,
                  predicateId: e.target.value as QuantifierPredicateId,
                }))
              }
            >
              {QUANTIFIER_PREDICATE_ORDER.map((id) => (
                <option key={id} value={id}>
                  {QUANTIFIER_PREDICATES[id].labelTh}
                </option>
              ))}
            </select>
          </div>

          <div className="lab-control-field">
            <span className="lab-control-field__label">เลือกตรวจสอบสมาชิก x ∈ U</span>
            <div className="lab-quick-row" role="group" aria-label="เลือกสมาชิก x เพื่อตรวจสอบ">
              {QUANTIFIER_UNIVERSE.map((val) => (
                <button
                  key={val}
                  type="button"
                  className="lab-quick-btn"
                  aria-pressed={state.inspectedX === val}
                  onClick={() => setState((prev) => ({ ...prev, inspectedX: val }))}
                >
                  x = {val}
                </button>
              ))}
            </div>
          </div>

          <div className="lab-alert lab-alert--info">
            <strong>ตรวจนิเสธตัวบ่งปริมาณ:</strong>{' '}
            <MathFormula latex="\sim[\forall x, P(x)] \equiv \exists x, \sim P(x)" /> ได้{' '}
            <strong>{tfLabel(quantAnalysis.notForAll)}</strong> และ{' '}
            <MathFormula latex="\sim[\exists x, P(x)] \equiv \forall x, \sim P(x)" /> ได้{' '}
            <strong>{tfLabel(quantAnalysis.notExists)}</strong>
          </div>
        </>
      )}
    </div>
  );

  const readouts =
    state.mode === 'propositional' ? (
      <dl className="lab-readouts" aria-label="ผลลัพธ์การประเมินค่าความจริงและสมมูลตรรกศาสตร์">
        <div className="lab-metric-item">
          <dt className="lab-metric-item__label">กรณีที่เลือก (p, q)</dt>
          <dd
            className="lab-metric-item__value lab-metric-item__value--accent"
            data-testid="lab-logic-output-inputs"
          >
            p = {tfLabel(state.p)}, q = {tfLabel(state.q)}
          </dd>
          <dd className="lab-metric-item__sub">
            คลิกที่ปุ่มหรือแถวในตารางเพื่อสลับกรณี
          </dd>
        </div>

        <div className="lab-metric-item">
          <dt className="lab-metric-item__label">ฝั่งซ้าย ({pairAnalysis.pair.lhsPlain})</dt>
          <dd className="lab-metric-item__value" data-testid="lab-logic-output-lhs">
            {tfThai(activeRow.lhs)}
          </dd>
          <dd className="lab-metric-item__sub">
            <MathFormula latex={pairAnalysis.pair.lhsLatex} />
          </dd>
        </div>

        <div className="lab-metric-item">
          <dt className="lab-metric-item__label">ฝั่งขวา ({pairAnalysis.pair.rhsPlain})</dt>
          <dd className="lab-metric-item__value" data-testid="lab-logic-output-rhs">
            {tfThai(activeRow.rhs)}
          </dd>
          <dd className="lab-metric-item__sub">
            <MathFormula latex={pairAnalysis.pair.rhsLatex} />
          </dd>
        </div>

        <div className="lab-metric-item">
          <dt className="lab-metric-item__label">สถานะสมมูล / สัจนิรันดร์</dt>
          <dd
            className={`lab-metric-item__value ${pairAnalysis.isEquivalent ? 'lab-metric-item__value--emerald' : ''}`}
            data-testid="lab-logic-output-verdict"
          >
            {pairAnalysis.isEquivalent ? 'สมมูลกันทุกกรณี' : 'ไม่สมมูลกัน'}
          </dd>
          <dd className="lab-metric-item__sub">
            <Badge variant={pairAnalysis.isEquivalent ? 'emerald' : 'crimson'} size="sm">
              {pairAnalysis.isEquivalent
                ? 'สัจนิรันดร์ (T ทั้ง 4 กรณี)'
                : `ขัดแย้งเมื่อ p=${tfLabel(pairAnalysis.counterexample?.p ?? true)}, q=${tfLabel(pairAnalysis.counterexample?.q ?? false)}`}
            </Badge>
          </dd>
        </div>
      </dl>
    ) : (
      <dl className="lab-readouts" aria-label="ผลลัพธ์การประเมินตัวบ่งปริมาณ">
        <div className="lab-metric-item">
          <dt className="lab-metric-item__label">ค่าความจริง ∀x [P(x)]</dt>
          <dd
            className={`lab-metric-item__value ${quantAnalysis.forAll ? 'lab-metric-item__value--emerald' : ''}`}
            data-testid="lab-logic-output-forall"
          >
            {tfThai(quantAnalysis.forAll)}
          </dd>
          <dd className="lab-metric-item__sub">
            {quantAnalysis.forAll
              ? 'จริงทุกตัวใน U'
              : `พบตัวอย่างค้านที่ x = ${quantAnalysis.counterexampleForAll}`}
          </dd>
        </div>

        <div className="lab-metric-item">
          <dt className="lab-metric-item__label">ค่าความจริง ∃x [P(x)]</dt>
          <dd
            className={`lab-metric-item__value ${quantAnalysis.exists ? 'lab-metric-item__value--emerald' : ''}`}
            data-testid="lab-logic-output-exists"
          >
            {tfThai(quantAnalysis.exists)}
          </dd>
          <dd className="lab-metric-item__sub">
            {quantAnalysis.exists
              ? `พบตัวอย่างยืนยันที่ x = ${quantAnalysis.witnessForExists}`
              : 'ไม่มี x ใน U ที่ทำให้เป็นจริง'}
          </dd>
        </div>

        <div className="lab-metric-item">
          <dt className="lab-metric-item__label">สมาชิกที่กำลังตรวจ (x = {inspectedElement.x})</dt>
          <dd className="lab-metric-item__value lab-metric-item__value--accent">
            {inspectedElement.stepTh}
          </dd>
          <dd className="lab-metric-item__sub">
            P({inspectedElement.x}) = {tfThai(inspectedElement.value)}
          </dd>
        </div>
      </dl>
    );

  const liveSummaryTh =
    state.mode === 'propositional'
      ? `โหมดสมมูลประพจน์ p เป็น ${tfThai(state.p)} q เป็น ${tfThai(state.q)} ฝั่งซ้ายได้ ${tfThai(activeRow.lhs)} ฝั่งขวาได้ ${tfThai(activeRow.rhs)} ผลสรุป ${pairAnalysis.verdictTh}`
      : `โหมดตัวบ่งปริมาณ ${quantAnalysis.predicate.labelTh} สำหรับทุก x ได้ ${tfThai(quantAnalysis.forAll)} และสำหรับบาง x ได้ ${tfThai(quantAnalysis.exists)}`;

  return (
    <InteractiveLabShell
      labId="lab-logic"
      titleTh="ห้องทดลองตรรกศาสตร์ สมมูล และตัวบ่งปริมาณ"
      subtitleTh="สลับค่าความจริง p และ q เพื่อสังเกตเส้นทางสัญญาณ ตารางค่าความจริง สัจนิรันดร์ และตัวบ่งปริมาณ ∀x, ∃x"
      gradeLabel="ม.4"
      trackLabel="ม.4 เทอม 1"
      presets={LAB_PRESETS_BY_ID['lab-logic']}
      activePresetId={state.activePresetId}
      onSelectPreset={handleSelectPreset}
      onReset={handleReset}
      formulaLatex={formulaLatex}
      formulaSecondary={formulaSecondary}
      toolbar={toolbar}
      canvas={canvas}
      controls={controls}
      readouts={readouts}
      footerNote={
        <Callout variant="tip" title="หลักจำตรรกศาสตร์ ม.4 ที่ใช้บ่อยที่สุด">
          รูปแบบสมมูลสำคัญคือ <MathFormula latex="p \to q \equiv \sim p \lor q \equiv \sim q \to \sim p" />{' '}
          (แย้งสลับที่สมมูล แต่บทกลับ <MathFormula latex="q \to p" /> ไม่สมมูล!) และเมื่อกระจายนิเสธเข้าตัวบ่งปริมาณให้สลับ{' '}
          <MathFormula latex="\forall \leftrightarrow \exists" /> เสมอ
        </Callout>
      }
      liveSummaryTh={liveSummaryTh}
      compact={compact}
    />
  );
}
