import { useEffect, useMemo, useState } from 'react';
import type { InteractiveLabProps } from '../../../types';
import { Badge } from '../../../components/ui/Badge';
import { Callout } from '../../../components/ui/Callout';
import { MathFormula } from '../../../components/math/MathFormula';
import { InteractiveLabShell } from '../InteractiveLabShell';
import {
  LAB_PRESETS_BY_ID,
  analyzeAbsoluteInequality,
  analyzePolynomialInequality,
  clampRange,
  fmtNum,
  inequalityOpToPlain,
} from './labMath';
import type { InequalityOp, SolutionSegment } from './labMath';

type RealNumbersMode = 'polynomial' | 'absolute';

interface RealNumbersState {
  mode: RealNumbersMode;
  r1: number;
  r2: number;
  r3: number;
  evenMiddle: boolean;
  a: number;
  r: number;
  op: InequalityOp;
  probeX: number;
  activePresetId: string | null;
}

const OPERATORS: ReadonlyArray<{ op: InequalityOp; label: string; ariaTh: string }> = [
  { op: '<', label: '<', ariaTh: 'น้อยกว่า' },
  { op: '<=', label: '≤', ariaTh: 'น้อยกว่าหรือเท่ากับ' },
  { op: '>', label: '>', ariaTh: 'มากกว่า' },
  { op: '>=', label: '≥', ariaTh: 'มากกว่าหรือเท่ากับ' },
];

const SVG_WIDTH = 560;
const SVG_HEIGHT = 236;
const AXIS_Y = 148;
const LINE_X_MIN = -8;
const LINE_X_MAX = 8;
const PAD_X = 34;
const INNER_W = SVG_WIDTH - PAD_X * 2;
const AXIS_TICKS = [-7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7];

function toLineX(x: number): number {
  const clamped = clampRange(x, LINE_X_MIN, LINE_X_MAX);
  return Number((PAD_X + ((clamped - LINE_X_MIN) / (LINE_X_MAX - LINE_X_MIN)) * INNER_W).toFixed(2));
}

function makeStateForPreset(presetId?: string): RealNumbersState {
  const base: RealNumbersState = {
    mode: 'polynomial',
    r1: -3,
    r2: 1,
    r3: 4,
    evenMiddle: false,
    a: 2,
    r: 3,
    op: '<=',
    probeX: 2,
    activePresetId: 'cubic-sign',
  };

  switch (presetId) {
    case 'cubic-sign':
      return {
        ...base,
        mode: 'polynomial',
        r1: -3,
        r2: 1,
        r3: 4,
        evenMiddle: false,
        op: '<=',
        probeX: 2,
        activePresetId: 'cubic-sign',
      };
    case 'even-power':
      return {
        ...base,
        mode: 'polynomial',
        r1: -2,
        r2: 1,
        r3: 4,
        evenMiddle: true,
        op: '>',
        probeX: 0,
        activePresetId: 'even-power',
      };
    case 'abs-less':
      return {
        ...base,
        mode: 'absolute',
        a: 2,
        r: 3,
        op: '<',
        probeX: 3.5,
        activePresetId: 'abs-less',
      };
    case 'abs-greater':
      return {
        ...base,
        mode: 'absolute',
        a: -1,
        r: 2,
        op: '>=',
        probeX: 2,
        activePresetId: 'abs-greater',
      };
    default:
      return base;
  }
}

function renderSolutionSegments(segments: SolutionSegment[]) {
  return segments.map((seg, idx) => {
    if (seg.kind === 'point') {
      if (seg.left < LINE_X_MIN || seg.left > LINE_X_MAX) return null;
      const cx = toLineX(seg.left);
      return (
        <g key={`seg-pt-${idx}`}>
          <circle
            cx={cx}
            cy={AXIS_Y}
            r={11}
            className="lab-numline-point-halo"
          />
        </g>
      );
    }

    const leftInf = seg.left === -Infinity;
    const rightInf = seg.right === Infinity;
    const x1 = leftInf ? 22 : toLineX(seg.left);
    const x2 = rightInf ? SVG_WIDTH - 22 : toLineX(seg.right);
    const width = Math.max(0, x2 - x1);

    return (
      <g key={`seg-iv-${idx}`}>
        {width > 0 ? (
          <rect
            x={x1}
            y={72}
            width={width}
            height={AXIS_Y - 72}
            className="lab-numline-band"
          />
        ) : null}
        <line
          x1={x1}
          y1={AXIS_Y}
          x2={x2}
          y2={AXIS_Y}
          className="lab-numline-solution-ray"
        />
        {leftInf ? (
          <polygon
            points={`14,${AXIS_Y} 26,${AXIS_Y - 6} 26,${AXIS_Y + 6}`}
            className="lab-numline-arrow-sol"
          />
        ) : null}
        {rightInf ? (
          <polygon
            points={`${SVG_WIDTH - 14},${AXIS_Y} ${SVG_WIDTH - 26},${AXIS_Y - 6} ${SVG_WIDTH - 26},${AXIS_Y + 6}`}
            className="lab-numline-arrow-sol"
          />
        ) : null}
      </g>
    );
  });
}

/**
 * Grade 10 (M.4) Real Numbers, Polynomial Sign Chart & Absolute Value Inequality Lab (`lab-real-numbers`).
 * Interactive SVG number line with sign arches (+ / -), even-multiplicity preservation,
 * hollow vs solid endpoints, absolute-value distance visualization, and live KaTeX interval output.
 */
export function RealNumbersLab({ initialPresetId, compact = false }: InteractiveLabProps) {
  const [state, setState] = useState<RealNumbersState>(() => makeStateForPreset(initialPresetId));

  useEffect(() => {
    if (initialPresetId) {
      const known = ['cubic-sign', 'even-power', 'abs-less', 'abs-greater'];
      if (known.includes(initialPresetId)) {
        setState(makeStateForPreset(initialPresetId));
      }
    }
  }, [initialPresetId]);

  const polyAnalysis = useMemo(
    () => analyzePolynomialInequality(state.r1, state.r2, state.r3, state.evenMiddle, state.op),
    [state.r1, state.r2, state.r3, state.evenMiddle, state.op],
  );

  const absAnalysis = useMemo(
    () => analyzeAbsoluteInequality(state.a, state.r, state.op),
    [state.a, state.r, state.op],
  );

  const polyProbe = useMemo(
    () => polyAnalysis.evaluateAt(state.probeX),
    [polyAnalysis, state.probeX],
  );
  const absProbe = useMemo(
    () => absAnalysis.evaluateAt(state.probeX),
    [absAnalysis, state.probeX],
  );

  const activeSegments = state.mode === 'polynomial' ? polyAnalysis.segments : absAnalysis.segments;
  const activeIntervalLatex =
    state.mode === 'polynomial' ? polyAnalysis.intervalLatex : absAnalysis.intervalLatex;
  const activeIntervalPlain =
    state.mode === 'polynomial' ? polyAnalysis.intervalPlain : absAnalysis.intervalPlain;
  const activeInequalityLatex =
    state.mode === 'polynomial' ? polyAnalysis.inequalityLatex : absAnalysis.inequalityLatex;
  const probeInSolution =
    state.mode === 'polynomial' ? polyProbe.isSolution : absProbe.isSolution;

  const handleSelectPreset = (presetId: string) => {
    setState(makeStateForPreset(presetId));
  };

  const handleReset = () => {
    setState(makeStateForPreset('cubic-sign'));
  };

  const updateState = (patch: Partial<RealNumbersState>) => {
    setState((prev) => ({
      ...prev,
      ...patch,
      activePresetId: null,
    }));
  };

  const ControlsHeading = compact ? 'h4' : 'h3';
  const probeSvgX = toLineX(state.probeX);

  const toolbar = (
    <div className="lab-segmented" role="group" aria-label="เลือกโหมดเส้นจำนวนจำนวนจริง">
      <button
        type="button"
        className="lab-segmented__btn"
        data-testid="lab-real-numbers-mode-polynomial"
        aria-pressed={state.mode === 'polynomial'}
        onClick={() => updateState({ mode: 'polynomial' })}
      >
        เส้นจำนวนอสมการพหุนาม
      </button>
      <button
        type="button"
        className="lab-segmented__btn"
        data-testid="lab-real-numbers-mode-absolute"
        aria-pressed={state.mode === 'absolute'}
        onClick={() => updateState({ mode: 'absolute' })}
      >
        ระยะห่างค่าสัมบูรณ์ |x - a|
      </button>
    </div>
  );

  const canvas = (
    <div className="lab-canvas-frame">
      <div className="lab-canvas-frame__header">
        <span className="lab-canvas-frame__caption">
          {state.mode === 'polynomial'
            ? 'เส้นจำนวนแสดงช่วงเครื่องหมาย (+ / −) และจุดวิกฤตของพหุนาม'
            : 'เส้นจำนวนแสดงระยะห่างจากจุดกึ่งกลาง a ไม่เกิน / เกินรัศมี r'}
        </span>
        <div className="lab-legend" aria-hidden="true">
          <span className="lab-legend__item">
            <span className="lab-legend__swatch lab-legend__swatch--c1" />
            <span>ช่วงคำตอบ</span>
          </span>
          <span className="lab-legend__item">
            <span className="lab-legend__dot lab-legend__dot--solid" />
            <span>รวมจุด (≤, ≥)</span>
          </span>
          <span className="lab-legend__item">
            <span className="lab-legend__dot lab-legend__dot--hollow" />
            <span>ไม่รวมจุด (&lt;, &gt;)</span>
          </span>
        </div>
      </div>

      <svg
        className="lab-svg"
        viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
        role="group"
        aria-label={
          state.mode === 'polynomial'
            ? `เส้นจำนวนอสมการพหุนาม เซตคำตอบคือ ${activeIntervalPlain}`
            : `เส้นจำนวนอสมการค่าสัมบูรณ์ จุดกึ่งกลาง ${fmtNum(state.a, 2)} รัศมี ${fmtNum(state.r, 2)} เซตคำตอบคือ ${activeIntervalPlain}`
        }
      >
        {/* Subtle vertical grid at integers */}
        {AXIS_TICKS.map((t) => {
          const tx = toLineX(t);
          return (
            <line
              key={`grid-${t}`}
              x1={tx}
              y1={56}
              x2={tx}
              y2={AXIS_Y}
              className="lab-svg-grid-line"
            />
          );
        })}

        {/* Shaded solution intervals & thick rays */}
        {renderSolutionSegments(activeSegments)}

        {/* Base number line axis with left/right arrows */}
        <line x1={18} y1={AXIS_Y} x2={SVG_WIDTH - 18} y2={AXIS_Y} className="lab-svg-axis-line" />
        <polygon
          points={`14,${AXIS_Y} 23,${AXIS_Y - 4.5} 23,${AXIS_Y + 4.5}`}
          className="lab-numline-arrow-axis"
        />
        <polygon
          points={`${SVG_WIDTH - 14},${AXIS_Y} ${SVG_WIDTH - 23},${AXIS_Y - 4.5} ${SVG_WIDTH - 23},${AXIS_Y + 4.5}`}
          className="lab-numline-arrow-axis"
        />
        <text className="lab-svg-tick" x={16} y={AXIS_Y - 10} textAnchor="start">
          −∞
        </text>
        <text className="lab-svg-tick" x={SVG_WIDTH - 16} y={AXIS_Y - 10} textAnchor="end">
          +∞
        </text>

        {/* Integer tick marks & labels */}
        {AXIS_TICKS.map((t) => {
          const tx = toLineX(t);
          return (
            <g key={`tick-${t}`}>
              <line
                x1={tx}
                y1={AXIS_Y - (t === 0 ? 7 : 4)}
                x2={tx}
                y2={AXIS_Y + (t === 0 ? 7 : 4)}
                className="lab-svg-axis-line"
              />
              <text
                className={t === 0 ? 'lab-svg-axis-label' : 'lab-svg-tick'}
                x={tx}
                y={AXIS_Y + 23}
                textAnchor="middle"
              >
                {t}
              </text>
            </g>
          );
        })}

        {/* MODE 1: POLYNOMIAL SIGN ARCHES & ROOT CIRCLES */}
        {state.mode === 'polynomial' ? (
          <>
            {polyAnalysis.regions.map((reg, idx) => {
              const visL = reg.left === -Infinity ? -7.45 : Math.max(-7.8, reg.left);
              const visR = reg.right === Infinity ? 7.45 : Math.min(7.8, reg.right);
              if (visR - visL <= 0.15) return null;
              const x1 = toLineX(visL);
              const x2 = toLineX(visR);
              const xm = (x1 + x2) / 2;
              const archCtrlY = Math.max(60, 120 - Math.min(180, x2 - x1) * 0.32);
              const peakY = (138 + 2 * archCtrlY + 138) / 4;
              const isPos = reg.sign === 1;

              return (
                <g key={`arch-${idx}`}>
                  <path
                    d={`M ${x1.toFixed(1)} 136 Q ${xm.toFixed(1)} ${archCtrlY.toFixed(1)} ${x2.toFixed(1)} 136`}
                    className={isPos ? 'lab-numline-arch lab-numline-arch--pos' : 'lab-numline-arch lab-numline-arch--neg'}
                  />
                  <rect
                    x={xm - 13}
                    y={peakY - 22}
                    width={26}
                    height={20}
                    rx={10}
                    className={isPos ? 'lab-numline-sign-pill lab-numline-sign-pill--pos' : 'lab-numline-sign-pill lab-numline-sign-pill--neg'}
                  />
                  <text
                    x={xm}
                    y={peakY - 8}
                    textAnchor="middle"
                    className={isPos ? 'lab-numline-sign-text lab-numline-sign-text--pos' : 'lab-numline-sign-text lab-numline-sign-text--neg'}
                  >
                    {isPos ? '+' : '−'}
                  </text>
                </g>
              );
            })}

            {polyAnalysis.roots.map((group) => {
              const rx = toLineX(group.root);
              const isClosed = state.op === '<=' || state.op === '>=';
              return (
                <g key={`root-${group.root}`}>
                  {group.isEven ? (
                    <>
                      <line
                        x1={rx}
                        y1={36}
                        x2={rx}
                        y2={AXIS_Y - 10}
                        className="lab-numline-even-guide"
                      />
                      <rect
                        x={clampRange(rx - 74, 16, SVG_WIDTH - 164)}
                        y={12}
                        width={148}
                        height={24}
                        rx={12}
                        className="lab-numline-even-badge"
                      />
                      <text
                        x={clampRange(rx, 90, SVG_WIDTH - 90)}
                        y={28}
                        textAnchor="middle"
                        className="lab-numline-even-text"
                      >
                        กำลังคู่ (×{group.multiplicity}) ไม่สลับเครื่องหมาย
                      </text>
                    </>
                  ) : null}
                  <circle
                    cx={rx}
                    cy={AXIS_Y}
                    r={6.8}
                    className={isClosed ? 'lab-numline-dot lab-numline-dot--solid' : 'lab-numline-dot lab-numline-dot--hollow'}
                    data-testid={`lab-real-numbers-root-${fmtNum(group.root, 2)}`}
                  />
                </g>
              );
            })}
          </>
        ) : (
          /* MODE 2: ABSOLUTE VALUE CENTER, DISTANCE BRACES & ENDPOINTS */
          <>
            {(() => {
              const cx = toLineX(absAnalysis.a);
              const loVal = absAnalysis.a - absAnalysis.r;
              const hiVal = absAnalysis.a + absAnalysis.r;
              const loX = toLineX(loVal);
              const hiX = toLineX(hiVal);
              return (
                <g>
                  {/* Center reference line */}
                  <line x1={cx} y1={38} x2={cx} y2={AXIS_Y} className="lab-svg-dashed-axis" />
                  <rect
                    x={clampRange(cx - 56, 16, SVG_WIDTH - 128)}
                    y={14}
                    width={112}
                    height={24}
                    rx={12}
                    className="lab-numline-center-badge"
                  />
                  <text
                    x={clampRange(cx, 72, SVG_WIDTH - 72)}
                    y={30}
                    textAnchor="middle"
                    className="lab-numline-center-text"
                  >
                    ศูนย์กลาง a = {fmtNum(absAnalysis.a, 2)}
                  </text>
                  <circle cx={cx} cy={AXIS_Y} r={4.5} className="lab-numline-center-dot" />

                  {/* Symmetric distance span arrows when r > 0 */}
                  {absAnalysis.r > 0 ? (
                    <>
                      <line x1={loX} y1={94} x2={cx} y2={94} className="lab-numline-dist-line" />
                      <line x1={cx} y1={94} x2={hiX} y2={94} className="lab-numline-dist-line" />
                      <line x1={loX} y1={86} x2={loX} y2={AXIS_Y - 8} className="lab-numline-dist-tick" />
                      <line x1={hiX} y1={86} x2={hiX} y2={AXIS_Y - 8} className="lab-numline-dist-tick" />
                      {cx - loX > 28 ? (
                        <text
                          x={(loX + cx) / 2}
                          y={84}
                          textAnchor="middle"
                          className="lab-numline-dist-label"
                        >
                          r = {fmtNum(absAnalysis.r, 2)}
                        </text>
                      ) : null}
                      {hiX - cx > 28 ? (
                        <text
                          x={(cx + hiX) / 2}
                          y={84}
                          textAnchor="middle"
                          className="lab-numline-dist-label"
                        >
                          r = {fmtNum(absAnalysis.r, 2)}
                        </text>
                      ) : null}
                    </>
                  ) : null}

                  {/* Endpoints */}
                  {absAnalysis.endpoints.map((ep, i) => {
                    if (ep.x < LINE_X_MIN || ep.x > LINE_X_MAX) return null;
                    const ex = toLineX(ep.x);
                    return (
                      <circle
                        key={`ep-${i}`}
                        cx={ex}
                        cy={AXIS_Y}
                        r={6.8}
                        className={ep.closed ? 'lab-numline-dot lab-numline-dot--solid' : 'lab-numline-dot lab-numline-dot--hollow'}
                      />
                    );
                  })}
                </g>
              );
            })()}
          </>
        )}

        {/* Live Test-Point Probe Pin */}
        <g>
          <line
            x1={probeSvgX}
            y1={AXIS_Y + 30}
            x2={probeSvgX}
            y2={196}
            className={probeInSolution ? 'lab-numline-probe-stem lab-numline-probe-stem--ok' : 'lab-numline-probe-stem lab-numline-probe-stem--no'}
          />
          <polygon
            points={`${probeSvgX},${AXIS_Y + 29} ${probeSvgX - 6},${AXIS_Y + 39} ${probeSvgX + 6},${AXIS_Y + 39}`}
            className={probeInSolution ? 'lab-numline-probe-head lab-numline-probe-head--ok' : 'lab-numline-probe-head lab-numline-probe-head--no'}
          />
          <rect
            x={clampRange(probeSvgX - 68, 12, SVG_WIDTH - 148)}
            y={196}
            width={136}
            height={26}
            rx={8}
            className={probeInSolution ? 'lab-numline-probe-pill lab-numline-probe-pill--ok' : 'lab-numline-probe-pill lab-numline-probe-pill--no'}
          />
          <text
            x={clampRange(probeSvgX, 80, SVG_WIDTH - 80)}
            y={213}
            textAnchor="middle"
            className={probeInSolution ? 'lab-numline-probe-text lab-numline-probe-text--ok' : 'lab-numline-probe-text lab-numline-probe-text--no'}
          >
            x₀ = {fmtNum(state.probeX, 2)} · {probeInSolution ? 'จริง ✓' : 'เท็จ ✕'}
          </text>
        </g>
      </svg>

      {state.mode === 'polynomial' && polyAnalysis.roots.some((g) => g.isEven) ? (
        <div className="lab-alert lab-alert--warning">
          <strong>สังเกตรากกำลังคู่:</strong> ที่{' '}
          {polyAnalysis.roots
            .filter((g) => g.isEven)
            .map((g) => `x = ${fmtNum(g.root, 2)} (กำลัง ${g.multiplicity})`)
            .join(', ')}{' '}
          ค่าพหุนามไม่เปลี่ยนเครื่องหมายเมื่อข้ามจุดนี้ (เช่น − แล้วยังคงเป็น −)
        </div>
      ) : null}
    </div>
  );

  const controls = (
    <div className="lab-controls-panel">
      <ControlsHeading className="lab-controls-panel__heading">
        {state.mode === 'polynomial'
          ? 'ปรับจุดวิกฤตและเครื่องหมายอสมการ'
          : 'ปรับจุดกึ่งกลาง รัศมี และเครื่องหมายอสมการ'}
      </ControlsHeading>

      <div className="lab-control-field">
        <span className="lab-control-field__label">เครื่องหมายอสมการ</span>
        <div className="lab-quick-row" role="group" aria-label="เลือกเครื่องหมายอสมการ">
          {OPERATORS.map((item) => (
            <button
              key={item.op}
              type="button"
              className="lab-quick-btn"
              data-testid={`lab-real-numbers-op-${item.op === '<' ? 'lt' : item.op === '<=' ? 'lte' : item.op === '>' ? 'gt' : 'gte'}`}
              aria-pressed={state.op === item.op}
              aria-label={`เครื่องหมาย ${item.ariaTh}`}
              onClick={() => updateState({ op: item.op })}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {state.mode === 'polynomial' ? (
        <div className="lab-controls-grid lab-controls-grid--responsive">
          <div className="lab-control-field">
            <div className="lab-control-field__top">
              <label htmlFor="real-slider-r1" className="lab-control-field__label">
                จุดวิกฤตที่ 1 (r₁)
              </label>
              <span className="lab-control-field__value">{fmtNum(state.r1, 2)}</span>
            </div>
            <input
              id="real-slider-r1"
              type="range"
              className="lab-slider"
              data-testid="lab-real-numbers-slider-r1"
              min={-6}
              max={6}
              step={0.5}
              value={state.r1}
              aria-label="จุดวิกฤต r1"
              aria-valuemin={-6}
              aria-valuemax={6}
              aria-valuenow={state.r1}
              aria-valuetext={`r1 เท่ากับ ${fmtNum(state.r1, 2)}`}
              onChange={(e) => updateState({ r1: Number(e.target.value) })}
            />
          </div>

          <div className="lab-control-field">
            <div className="lab-control-field__top">
              <label htmlFor="real-slider-r2" className="lab-control-field__label">
                จุดวิกฤตที่ 2 (r₂)
              </label>
              <span className="lab-control-field__value">{fmtNum(state.r2, 2)}</span>
            </div>
            <input
              id="real-slider-r2"
              type="range"
              className="lab-slider"
              data-testid="lab-real-numbers-slider-r2"
              min={-6}
              max={6}
              step={0.5}
              value={state.r2}
              aria-label="จุดวิกฤต r2"
              aria-valuemin={-6}
              aria-valuemax={6}
              aria-valuenow={state.r2}
              aria-valuetext={`r2 เท่ากับ ${fmtNum(state.r2, 2)}`}
              onChange={(e) => updateState({ r2: Number(e.target.value) })}
            />
          </div>

          <div className="lab-control-field">
            <div className="lab-control-field__top">
              <label htmlFor="real-slider-r3" className="lab-control-field__label">
                จุดวิกฤตที่ 3 (r₃)
              </label>
              <span className="lab-control-field__value">{fmtNum(state.r3, 2)}</span>
            </div>
            <input
              id="real-slider-r3"
              type="range"
              className="lab-slider"
              data-testid="lab-real-numbers-slider-r3"
              min={-6}
              max={6}
              step={0.5}
              value={state.r3}
              aria-label="จุดวิกฤต r3"
              aria-valuemin={-6}
              aria-valuemax={6}
              aria-valuenow={state.r3}
              aria-valuetext={`r3 เท่ากับ ${fmtNum(state.r3, 2)}`}
              onChange={(e) => updateState({ r3: Number(e.target.value) })}
            />
          </div>

          <div className="lab-checkbox-row">
            <label className="lab-checkbox-label">
              <input
                type="checkbox"
                data-testid="lab-real-numbers-even-toggle"
                checked={state.evenMiddle}
                onChange={(e) => updateState({ evenMiddle: e.target.checked })}
              />
              <span>ยกกำลังคู่ที่ราก r₂: (x − r₂)²</span>
            </label>
          </div>
        </div>
      ) : (
        <div className="lab-controls-grid lab-controls-grid--responsive">
          <div className="lab-control-field">
            <div className="lab-control-field__top">
              <label htmlFor="real-slider-a" className="lab-control-field__label">
                จุดกึ่งกลาง a ใน |x − a|
              </label>
              <span className="lab-control-field__value">{fmtNum(state.a, 2)}</span>
            </div>
            <input
              id="real-slider-a"
              type="range"
              className="lab-slider"
              data-testid="lab-real-numbers-slider-a"
              min={-5}
              max={5}
              step={0.5}
              value={state.a}
              aria-label="จุดกึ่งกลาง a"
              aria-valuemin={-5}
              aria-valuemax={5}
              aria-valuenow={state.a}
              aria-valuetext={`จุดกึ่งกลาง a เท่ากับ ${fmtNum(state.a, 2)}`}
              onChange={(e) => updateState({ a: Number(e.target.value) })}
            />
          </div>

          <div className="lab-control-field">
            <div className="lab-control-field__top">
              <label htmlFor="real-slider-r" className="lab-control-field__label">
                ระยะห่าง / รัศมี r
              </label>
              <span className="lab-control-field__value">{fmtNum(state.r, 2)}</span>
            </div>
            <input
              id="real-slider-r"
              type="range"
              className="lab-slider"
              data-testid="lab-real-numbers-slider-r"
              min={-1}
              max={6}
              step={0.5}
              value={state.r}
              aria-label="รัศมี r"
              aria-valuemin={-1}
              aria-valuemax={6}
              aria-valuenow={state.r}
              aria-valuetext={`รัศมี r เท่ากับ ${fmtNum(state.r, 2)}`}
              onChange={(e) => updateState({ r: Number(e.target.value) })}
            />
          </div>
        </div>
      )}

      <div className="lab-control-field">
        <div className="lab-control-field__top">
          <label htmlFor="real-slider-probe" className="lab-control-field__label">
            จุดทดสอบ x₀ บนเส้นจำนวน
          </label>
          <span className="lab-control-field__value">x₀ = {fmtNum(state.probeX, 2)}</span>
        </div>
        <input
          id="real-slider-probe"
          type="range"
          className="lab-slider"
          data-testid="lab-real-numbers-slider-probe"
          min={-7}
          max={7}
          step={0.5}
          value={state.probeX}
          aria-label="จุดทดสอบ x0"
          aria-valuemin={-7}
          aria-valuemax={7}
          aria-valuenow={state.probeX}
          aria-valuetext={`จุดทดสอบ x0 เท่ากับ ${fmtNum(state.probeX, 2)}`}
          onChange={(e) => setState((prev) => ({ ...prev, probeX: Number(e.target.value) }))}
        />
      </div>
    </div>
  );

  const readouts = (
    <dl className="lab-readouts" aria-label="ผลลัพธ์เซตคำตอบของอสมการจำนวนจริง">
      <div className="lab-metric-item lab-metric-item--wide">
        <dt className="lab-metric-item__label">เซตคำตอบแบบช่วง (Interval Notation)</dt>
        <dd
          className="lab-metric-item__value lab-metric-item__value--accent"
          data-testid="lab-real-numbers-output-interval"
        >
          <MathFormula latex={`x \\in ${activeIntervalLatex}`} />
        </dd>
        <dd className="lab-metric-item__sub">รูปข้อความ: {activeIntervalPlain}</dd>
      </div>

      {state.mode === 'polynomial' ? (
        <>
          <div className="lab-metric-item">
            <dt className="lab-metric-item__label">จุดวิกฤตและดีกรีของราก</dt>
            <dd className="lab-metric-item__value" data-testid="lab-real-numbers-output-roots">
              {polyAnalysis.roots
                .map((g) => `${fmtNum(g.root, 2)}${g.multiplicity > 1 ? ` (×${g.multiplicity})` : ''}`)
                .join(', ')}
            </dd>
            <dd className="lab-metric-item__sub">
              {state.op === '<=' || state.op === '>='
                ? 'จุดทึบ (รวมจุดวิกฤตเพราะมีเครื่องหมายเท่ากับ)'
                : 'จุดโปร่ง (ไม่รวมจุดวิกฤต)'}
            </dd>
          </div>

          <div className="lab-metric-item">
            <dt className="lab-metric-item__label">ลำดับเครื่องหมาย (ซ้าย → ขวา)</dt>
            <dd className="lab-metric-item__value" data-testid="lab-real-numbers-output-signs">
              {polyAnalysis.signPatternText}
            </dd>
            <dd className="lab-metric-item__sub">
              ช่วงขวาสุดเริ่มจาก + เสมอ (สัมประสิทธิ์นำเป็นบวก)
            </dd>
          </div>

          <div className="lab-metric-item">
            <dt className="lab-metric-item__label">ตรวจจุดทดสอบ x₀ = {fmtNum(state.probeX, 2)}</dt>
            <dd className="lab-metric-item__value" data-testid="lab-real-numbers-output-probe">
              P({fmtNum(state.probeX, 2)}) = {fmtNum(polyProbe.value, 2)}
            </dd>
            <dd className="lab-metric-item__sub">
              <Badge variant={polyProbe.isSolution ? 'emerald' : 'crimson'} size="sm">
                {polyProbe.isSolution ? 'อยู่ในเซตคำตอบ ✓' : 'ไม่อยู่ในเซตคำตอบ'}
              </Badge>
            </dd>
          </div>
        </>
      ) : (
        <>
          <div className="lab-metric-item">
            <dt className="lab-metric-item__label">อสมการเทียบเท่า</dt>
            <dd className="lab-metric-item__value" data-testid="lab-real-numbers-output-equiv">
              <MathFormula latex={absAnalysis.equivalentLatex} />
            </dd>
            <dd className="lab-metric-item__sub">
              จุดกึ่งกลาง a = {fmtNum(absAnalysis.a, 2)}, รัศมี r = {fmtNum(absAnalysis.r, 2)}
            </dd>
          </div>

          <div className="lab-metric-item">
            <dt className="lab-metric-item__label">ระยะห่างที่จุดทดสอบ x₀ = {fmtNum(state.probeX, 2)}</dt>
            <dd className="lab-metric-item__value" data-testid="lab-real-numbers-output-probe">
              |{fmtNum(state.probeX, 2)} − ({fmtNum(absAnalysis.a, 2)})| = {fmtNum(absProbe.distance, 2)}{' '}
              {inequalityOpToPlain(state.op)} {fmtNum(absAnalysis.r, 2)}
            </dd>
            <dd className="lab-metric-item__sub">
              <Badge variant={absProbe.isSolution ? 'emerald' : 'crimson'} size="sm">
                {absProbe.isSolution ? 'เงื่อนไขเป็นจริง ✓' : 'เงื่อนไขเป็นเท็จ'}
              </Badge>
            </dd>
          </div>
        </>
      )}
    </dl>
  );

  const formulaSecondary = (
    <span>
      เซตคำตอบ: <MathFormula latex={`S = ${activeIntervalLatex}`} />
    </span>
  );

  const liveSummaryTh =
    state.mode === 'polynomial'
      ? `โหมดอสมการพหุนาม ลำดับเครื่องหมาย ${polyAnalysis.signPatternText} เซตคำตอบคือ ${activeIntervalPlain}`
      : `โหมดค่าสัมบูรณ์ ศูนย์กลาง ${fmtNum(state.a, 2)} รัศมี ${fmtNum(state.r, 2)} เซตคำตอบคือ ${activeIntervalPlain}`;

  return (
    <InteractiveLabShell
      labId="lab-real-numbers"
      titleTh="ห้องทดลองจำนวนจริง: เส้นจำนวนอสมการและค่าสัมบูรณ์"
      subtitleTh="สำรวจการสลับเครื่องหมายบนเส้นจำนวน กรณีรากกำลังคู่ที่ไม่สลับเครื่องหมาย และความหมายระยะห่างของ |x - a|"
      gradeLabel="ม.4"
      trackLabel="ม.4 เทอม 1"
      presets={LAB_PRESETS_BY_ID['lab-real-numbers']}
      activePresetId={state.activePresetId}
      onSelectPreset={handleSelectPreset}
      onReset={handleReset}
      formulaLatex={activeInequalityLatex}
      formulaSecondary={formulaSecondary}
      toolbar={toolbar}
      canvas={canvas}
      controls={controls}
      readouts={readouts}
      footerNote={
        <Callout variant="tip" title="ข้อควรระวังในการเขียนเส้นจำนวน ม.4">
          1) หากมีวงเล็บยกกำลังคู่ เช่น <MathFormula latex="(x - 1)^2" /> เครื่องหมายซ้าย–ขวาของจุดวิกฤตนั้นจะ{' '}
          <strong>ไม่สลับ</strong> และอย่าลืมตรวจว่าจุดนั้นเป็นคำตอบเดี่ยวเมื่ออสมการเป็น{' '}
          <MathFormula latex="\le" /> หรือ <MathFormula latex="\ge" /> · 2) ค่าสัมบูรณ์{' '}
          <MathFormula latex="|x - a|" /> คือระยะห่างจาก <MathFormula latex="a" /> จึงมีค่า{' '}
          <MathFormula latex="\ge 0" /> เสมอ
        </Callout>
      }
      liveSummaryTh={liveSummaryTh}
      compact={compact}
    />
  );
}
