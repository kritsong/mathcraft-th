import { useEffect, useId, useMemo, useState } from 'react';
import type { InteractiveLabProps } from '../../../types';
import { Badge } from '../../../components/ui/Badge';
import { Callout } from '../../../components/ui/Callout';
import { MathFormula } from '../../../components/math/MathFormula';
import { InteractiveLabShell } from '../InteractiveLabShell';
import {
  EXP_LOG_SAFE_BASES,
  LAB_PRESETS_BY_ID,
  analyzeExpLog,
  clampRange,
  createPlotTransform,
  fmtNum,
  formatExpBaseLatex,
  pointsToSvgPath,
  sampleExpCurve,
  sampleLogCurve,
} from './labMath';

interface ExpLogState {
  baseIndex: number;
  t: number;
  showExp: boolean;
  showLog: boolean;
  showMirror: boolean;
  activePresetId: string | null;
}

const SVG_SIZE = 460;
const PLOT_PAD = { top: 28, right: 28, bottom: 32, left: 32 };
const X_MIN = -4;
const X_MAX = 6;
const Y_MIN = -4;
const Y_MAX = 6;
const GRID_INTEGERS = [-4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6];
const TICK_LABELS = [-4, -2, 2, 4, 6];

function findBaseIndex(targetBase: number): number {
  const idx = EXP_LOG_SAFE_BASES.findIndex((b) => Math.abs(b - targetBase) < 1e-6);
  return idx >= 0 ? idx : 5; // default a = 2
}

function makeStateForPreset(presetId?: string): ExpLogState {
  const base: ExpLogState = {
    baseIndex: findBaseIndex(2),
    t: 1.5,
    showExp: true,
    showLog: true,
    showMirror: true,
    activePresetId: 'growth-base2',
  };

  switch (presetId) {
    case 'growth-base2':
      return {
        ...base,
        baseIndex: findBaseIndex(2),
        t: 1.5,
        activePresetId: 'growth-base2',
      };
    case 'decay-half':
      return {
        ...base,
        baseIndex: findBaseIndex(0.5),
        t: -1,
        activePresetId: 'decay-half',
      };
    case 'mirror-inverse':
      return {
        ...base,
        baseIndex: findBaseIndex(2.5),
        t: 1.2,
        activePresetId: 'mirror-inverse',
      };
    case 'base-3':
      return {
        ...base,
        baseIndex: findBaseIndex(3),
        t: 1,
        activePresetId: 'base-3',
      };
    default:
      return base;
  }
}

/**
 * Grade 10 (M.4) Exponential & Logarithmic Inverse Reflection Lab (`lab-exp-log`).
 * Isotropic 1:1 SVG coordinate plane plotting y = a^x, y = log_a(x), mirror line y = x,
 * fixed anchors (0,1) & (1,0), moving reflection pair P(t, a^t) <-> P'(a^t, t), and asymptotes.
 */
export function ExpLogLab({ initialPresetId, compact = false }: InteractiveLabProps) {
  const [state, setState] = useState<ExpLogState>(() => makeStateForPreset(initialPresetId));
  const rawClipId = useId();
  const clipId = `exp-log-clip-${rawClipId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  useEffect(() => {
    if (initialPresetId) {
      const known = ['growth-base2', 'decay-half', 'mirror-inverse', 'base-3'];
      if (known.includes(initialPresetId)) {
        setState(makeStateForPreset(initialPresetId));
      }
    }
  }, [initialPresetId]);

  const safeBaseIndex = Math.round(clampRange(state.baseIndex, 0, EXP_LOG_SAFE_BASES.length - 1));
  const baseValue = EXP_LOG_SAFE_BASES[safeBaseIndex];

  const analysis = useMemo(() => analyzeExpLog(baseValue, state.t), [baseValue, state.t]);

  const plot = useMemo(
    () => createPlotTransform(SVG_SIZE, SVG_SIZE, X_MIN, X_MAX, Y_MIN, Y_MAX, PLOT_PAD),
    [],
  );

  const expPath = useMemo(() => {
    const pts = sampleExpCurve(analysis.base, X_MIN, X_MAX, Y_MIN, Y_MAX, 160);
    return pointsToSvgPath(pts, plot);
  }, [analysis.base, plot]);

  const logPath = useMemo(() => {
    const pts = sampleLogCurve(analysis.base, X_MIN, X_MAX, Y_MIN, Y_MAX, 160);
    return pointsToSvgPath(pts, plot);
  }, [analysis.base, plot]);

  const handleSelectPreset = (presetId: string) => {
    setState(makeStateForPreset(presetId));
  };

  const handleReset = () => {
    setState(makeStateForPreset('growth-base2'));
  };

  const originX = plot.toSvgX(0);
  const originY = plot.toSvgY(0);
  const innerW = SVG_SIZE - PLOT_PAD.left - PLOT_PAD.right;
  const innerH = SVG_SIZE - PLOT_PAD.top - PLOT_PAD.bottom;

  // Because window is symmetric [-4, 6] x [-4, 6] and t in [-2.5, 2.5], P and P' are in bounds together iff expAtT <= 6
  const probeInBounds = analysis.expAtT <= Y_MAX && analysis.expAtT >= Y_MIN;
  const pSvgX = plot.toSvgX(clampRange(analysis.pointP.x, X_MIN, X_MAX));
  const pSvgY = plot.toSvgY(clampRange(analysis.pointP.y, Y_MIN, Y_MAX));
  const pPrimeSvgX = plot.toSvgX(clampRange(analysis.pointPPrime.x, X_MIN, X_MAX));
  const pPrimeSvgY = plot.toSvgY(clampRange(analysis.pointPPrime.y, Y_MIN, Y_MAX));
  const midSvgX = plot.toSvgX(clampRange(analysis.mirrorMidpoint.x, X_MIN, X_MAX));
  const midSvgY = plot.toSvgY(clampRange(analysis.mirrorMidpoint.y, Y_MIN, Y_MAX));

  const ControlsHeading = compact ? 'h4' : 'h3';

  const formulaLatex = `${analysis.expLatex} \\quad \\longleftrightarrow \\quad ${analysis.logLatex}`;
  const formulaSecondary = (
    <span>
      สถานะ:{' '}
      <Badge variant={analysis.isIncreasing ? 'emerald' : 'amber'} size="sm">
        {analysis.monotonicityTh}
      </Badge>{' '}
      · เงื่อนไขอสมการ: <MathFormula latex={analysis.inequalityRuleLatex} />
    </span>
  );

  const canvas = (
    <div className="lab-canvas-frame">
      <div className="lab-canvas-frame__header">
        <span className="lab-canvas-frame__caption">
          ระนาบพิกัดฉากสัดส่วน 1:1 (ช่วง [-4, 6]) — เส้น y = x ทำมุม 45° แท้จริง
        </span>
        <div className="lab-legend" aria-hidden="true">
          <span className="lab-legend__item">
            <span className="lab-legend__swatch lab-legend__swatch--c1" />
            <span>y = aˣ</span>
          </span>
          <span className="lab-legend__item">
            <span className="lab-legend__swatch lab-legend__swatch--c2" />
            <span>y = logₐ x</span>
          </span>
          <span className="lab-legend__item">
            <span className="lab-legend__swatch lab-legend__swatch--amber-dashed" />
            <span>y = x</span>
          </span>
        </div>
      </div>

      <svg
        className="lab-svg lab-svg--square"
        viewBox={`0 0 ${SVG_SIZE} ${SVG_SIZE}`}
        role="group"
        aria-label={`กราฟฟังก์ชันเอกซ์โพเนนเชียลและลอการิทึมฐาน a เท่ากับ ${fmtNum(analysis.base, 2)} เป็น${analysis.monotonicityTh} จุดสำรวจ P พิกัด (${fmtNum(analysis.pointP.x, 2)}, ${fmtNum(analysis.pointP.y, 2)}) สะท้อนเป็น P ไพรม์ พิกัด (${fmtNum(analysis.pointPPrime.x, 2)}, ${fmtNum(analysis.pointPPrime.y, 2)})`}
      >
        <defs>
          <clipPath id={clipId}>
            <rect x={PLOT_PAD.left} y={PLOT_PAD.top} width={innerW} height={innerH} />
          </clipPath>
        </defs>

        {/* Plot Background & Grid */}
        <rect
          x={PLOT_PAD.left}
          y={PLOT_PAD.top}
          width={innerW}
          height={innerH}
          className="lab-explog-plot-bg"
        />

        {GRID_INTEGERS.map((n) => (
          <g key={`grid-${n}`}>
            <line
              x1={plot.toSvgX(n)}
              y1={PLOT_PAD.top}
              x2={plot.toSvgX(n)}
              y2={PLOT_PAD.top + innerH}
              className="lab-svg-grid-line"
            />
            <line
              x1={PLOT_PAD.left}
              y1={plot.toSvgY(n)}
              x2={PLOT_PAD.left + innerW}
              y2={plot.toSvgY(n)}
              className="lab-svg-grid-line"
            />
          </g>
        ))}

        {/* Coordinate Axes */}
        <line
          x1={PLOT_PAD.left}
          y1={originY}
          x2={PLOT_PAD.left + innerW}
          y2={originY}
          className="lab-svg-axis-line"
        />
        <line
          x1={originX}
          y1={PLOT_PAD.top}
          x2={originX}
          y2={PLOT_PAD.top + innerH}
          className="lab-svg-axis-line"
        />
        <text className="lab-svg-axis-label" x={PLOT_PAD.left + innerW + 10} y={originY + 4}>
          x
        </text>
        <text className="lab-svg-axis-label" x={originX} y={PLOT_PAD.top - 10} textAnchor="middle">
          y
        </text>

        {/* Axis Ticks */}
        {TICK_LABELS.map((n) => (
          <g key={`tick-${n}`}>
            <text
              className="lab-svg-tick"
              x={plot.toSvgX(n)}
              y={originY + 15}
              textAnchor="middle"
            >
              {n}
            </text>
            <text
              className="lab-svg-tick"
              x={originX - 8}
              y={plot.toSvgY(n) + 4}
              textAnchor="end"
            >
              {n}
            </text>
          </g>
        ))}

        {/* Clipped Curves, Asymptotes, Mirror Line & Reflection Geometry */}
        <g clipPath={`url(#${clipId})`}>
          {/* Asymptote Highlights */}
          {state.showExp ? (
            <line
              x1={PLOT_PAD.left}
              y1={originY}
              x2={PLOT_PAD.left + innerW}
              y2={originY}
              className="lab-explog-asymptote-exp"
            />
          ) : null}

          {state.showLog ? (
            <line
              x1={originX}
              y1={PLOT_PAD.top}
              x2={originX}
              y2={PLOT_PAD.top + innerH}
              className="lab-explog-asymptote-log"
            />
          ) : null}

          {/* Mirror Line y = x */}
          {state.showMirror ? (
            <line
              x1={plot.toSvgX(X_MIN)}
              y1={plot.toSvgY(Y_MIN)}
              x2={plot.toSvgX(X_MAX)}
              y2={plot.toSvgY(Y_MAX)}
              className="lab-explog-mirror"
            />
          ) : null}

          {/* Exponential Curve y = a^x */}
          {state.showExp && expPath ? (
            <path d={expPath} className="lab-svg-curve-1" data-testid="lab-explog-curve-exp" />
          ) : null}

          {/* Logarithmic Curve y = log_a(x) */}
          {state.showLog && logPath ? (
            <path d={logPath} className="lab-svg-curve-2" data-testid="lab-explog-curve-log" />
          ) : null}

          {/* Perpendicular Reflection Connector P <-> P' */}
          {probeInBounds && state.showExp && state.showLog ? (
            <>
              <line
                x1={pSvgX}
                y1={pSvgY}
                x2={pPrimeSvgX}
                y2={pPrimeSvgY}
                className="lab-explog-connector"
              />
              {state.showMirror ? (
                <circle
                  cx={midSvgX}
                  cy={midSvgY}
                  r={3.5}
                  className="lab-explog-midpoint"
                />
              ) : null}
            </>
          ) : null}

          {/* Fixed Anchor Points (0, 1) and (1, 0) */}
          {state.showExp ? (
            <g>
              <circle
                cx={plot.toSvgX(0)}
                cy={plot.toSvgY(1)}
                r={4.5}
                className="lab-explog-anchor lab-explog-anchor--exp"
              />
              <text
                className="lab-svg-point-label"
                x={plot.toSvgX(0) - 8}
                y={plot.toSvgY(1) - 8}
                textAnchor="end"
                paintOrder="stroke"
                stroke="var(--bg-surface)"
                strokeWidth="3.5"
              >
                (0, 1)
              </text>
            </g>
          ) : null}

          {state.showLog ? (
            <g>
              <circle
                cx={plot.toSvgX(1)}
                cy={plot.toSvgY(0)}
                r={4.5}
                className="lab-explog-anchor lab-explog-anchor--log"
              />
              <text
                className="lab-svg-point-label"
                x={plot.toSvgX(1) + 8}
                y={plot.toSvgY(0) + 16}
                textAnchor="start"
                paintOrder="stroke"
                stroke="var(--bg-surface)"
                strokeWidth="3.5"
              >
                (1, 0)
              </text>
            </g>
          ) : null}

          {/* Moving Probe Points P(t, a^t) and P'(a^t, t) */}
          {probeInBounds && state.showExp ? (
            <g data-testid="lab-explog-point-p">
              <circle cx={pSvgX} cy={pSvgY} r={6.5} className="lab-svg-handle__dot" />
              <text
                className="lab-svg-point-label"
                x={pSvgX + (analysis.pointP.x > 3.2 ? -10 : 10)}
                y={pSvgY + (analysis.pointP.y > 4.6 ? 16 : -10)}
                textAnchor={analysis.pointP.x > 3.2 ? 'end' : 'start'}
                paintOrder="stroke"
                stroke="var(--bg-surface)"
                strokeWidth="4"
              >
                P({fmtNum(analysis.pointP.x, 2)}, {fmtNum(analysis.pointP.y, 2)})
              </text>
            </g>
          ) : null}

          {probeInBounds && state.showLog ? (
            <g data-testid="lab-explog-point-p-prime">
              <circle
                cx={pPrimeSvgX}
                cy={pPrimeSvgY}
                r={6.5}
                className="lab-svg-handle__dot lab-svg-handle__dot--emerald"
              />
              <text
                className="lab-svg-point-label"
                x={pPrimeSvgX + (analysis.pointPPrime.x > 3.4 ? -10 : 10)}
                y={pPrimeSvgY + (analysis.pointPPrime.y < -2.6 ? -10 : 18)}
                textAnchor={analysis.pointPPrime.x > 3.4 ? 'end' : 'start'}
                paintOrder="stroke"
                stroke="var(--bg-surface)"
                strokeWidth="4"
              >
                P′({fmtNum(analysis.pointPPrime.x, 2)}, {fmtNum(analysis.pointPPrime.y, 2)})
              </text>
            </g>
          ) : null}

          {/* Subtle In-Plot Labels for y = x and Asymptotes */}
          {state.showMirror ? (
            <text
              className="lab-explog-mirror-label"
              x={plot.toSvgX(5.2)}
              y={plot.toSvgY(5.5)}
              textAnchor="end"
              paintOrder="stroke"
              stroke="var(--bg-surface)"
              strokeWidth="3.5"
            >
              y = x
            </text>
          ) : null}
          {state.showExp ? (
            <text
              className="lab-explog-asym-label"
              x={plot.toSvgX(-3.7)}
              y={originY - 7}
              textAnchor="start"
            >
              เส้นกำกับ y = 0
            </text>
          ) : null}
          {state.showLog ? (
            <text
              className="lab-explog-asym-label"
              x={originX + 6}
              y={plot.toSvgY(-3.5)}
              textAnchor="start"
            >
              เส้นกำกับ x = 0
            </text>
          ) : null}
        </g>

        {/* Plot Outer Border */}
        <rect
          x={PLOT_PAD.left}
          y={PLOT_PAD.top}
          width={innerW}
          height={innerH}
          className="lab-explog-plot-border"
        />
      </svg>

      {!probeInBounds ? (
        <div className="lab-alert lab-alert--info">
          จุดสำรวจ <MathFormula latex={`P(${fmtNum(analysis.pointP.x, 2)}, ${fmtNum(analysis.pointP.y, 2)})`} />{' '}
          อยู่นอกขอบเขตกราฟ <MathFormula latex="[-4, 6]" /> (แต่ยังคำนวณค่าแม่นตรงในตารางผลลัพธ์ด้านล่าง)
        </div>
      ) : null}
    </div>
  );

  const controls = (
    <div className="lab-controls-panel">
      <ControlsHeading className="lab-controls-panel__heading">
        ปรับฐาน a และจุดสำรวจการสะท้อน t
      </ControlsHeading>

      <div className="lab-control-field">
        <div className="lab-control-field__top">
          <label htmlFor="explog-slider-base" className="lab-control-field__label">
            ฐาน a (ข้าม a = 1 อัตโนมัติ เพราะนิยาม a &gt; 0, a ≠ 1)
          </label>
          <span className="lab-control-field__value" data-testid="lab-explog-base-value">
            a = {analysis.basePlain}
          </span>
        </div>
        <input
          id="explog-slider-base"
          type="range"
          className="lab-slider"
          data-testid="lab-explog-slider-base"
          min={0}
          max={EXP_LOG_SAFE_BASES.length - 1}
          step={1}
          value={safeBaseIndex}
          aria-label="ฐาน a ของฟังก์ชันเอกซ์โพเนนเชียลและลอการิทึม"
          aria-valuemin={0}
          aria-valuemax={EXP_LOG_SAFE_BASES.length - 1}
          aria-valuenow={safeBaseIndex}
          aria-valuetext={`ฐาน a เท่ากับ ${fmtNum(analysis.base, 2)}`}
          onChange={(e) =>
            setState((prev) => ({
              ...prev,
              baseIndex: Number(e.target.value),
              activePresetId: null,
            }))
          }
        />
        <div className="lab-quick-row" role="group" aria-label="เลือกค่าฐาน a ยอดนิยม">
          {EXP_LOG_SAFE_BASES.map((b, idx) => (
            <button
              key={b}
              type="button"
              className="lab-quick-btn"
              aria-pressed={safeBaseIndex === idx}
              onClick={() =>
                setState((prev) => ({
                  ...prev,
                  baseIndex: idx,
                  activePresetId: null,
                }))
              }
            >
              {fmtNum(b, 2)}
            </button>
          ))}
        </div>
      </div>

      <div className="lab-control-field">
        <div className="lab-control-field__top">
          <label htmlFor="explog-slider-t" className="lab-control-field__label">
            ค่าสำรวจ t ∈ [-2.5, 2.5] สำหรับจุด P(t, aᵗ)
          </label>
          <span className="lab-control-field__value">t = {fmtNum(analysis.t, 2)}</span>
        </div>
        <input
          id="explog-slider-t"
          type="range"
          className="lab-slider"
          data-testid="lab-explog-slider-t"
          min={-2.5}
          max={2.5}
          step={0.1}
          value={analysis.t}
          aria-label="ค่าสำรวจ t"
          aria-valuemin={-2.5}
          aria-valuemax={2.5}
          aria-valuenow={analysis.t}
          aria-valuetext={`t เท่ากับ ${fmtNum(analysis.t, 2)}`}
          onChange={(e) =>
            setState((prev) => ({
              ...prev,
              t: Number(e.target.value),
              activePresetId: null,
            }))
          }
        />
      </div>

      <div className="lab-control-field">
        <span className="lab-control-field__label">เลือกแสดงเส้นกราฟและแกนสมมาตร</span>
        <div className="lab-checkbox-row">
          <label className="lab-checkbox-label">
            <input
              type="checkbox"
              data-testid="lab-explog-toggle-exp"
              checked={state.showExp}
              onChange={(e) => setState((prev) => ({ ...prev, showExp: e.target.checked }))}
            />
            <span>กราฟ y = aˣ</span>
          </label>
          <label className="lab-checkbox-label">
            <input
              type="checkbox"
              data-testid="lab-explog-toggle-log"
              checked={state.showLog}
              onChange={(e) => setState((prev) => ({ ...prev, showLog: e.target.checked }))}
            />
            <span>กราฟ y = logₐ x</span>
          </label>
          <label className="lab-checkbox-label">
            <input
              type="checkbox"
              data-testid="lab-explog-toggle-mirror"
              checked={state.showMirror}
              onChange={(e) => setState((prev) => ({ ...prev, showMirror: e.target.checked }))}
            />
            <span>เส้นสมมาตร y = x</span>
          </label>
        </div>
      </div>
    </div>
  );

  const readouts = (
    <dl className="lab-readouts" aria-label="ผลลัพธ์ฟังก์ชันเอกซ์โพเนนเชียลและลอการิทึม">
      <div className="lab-metric-item">
        <dt className="lab-metric-item__label">สถานะฟังก์ชันเพิ่ม / ลด</dt>
        <dd
          className="lab-metric-item__value lab-metric-item__value--accent"
          data-testid="lab-explog-output-monotonicity"
        >
          {analysis.monotonicityTh}
        </dd>
        <dd className="lab-metric-item__sub">
          <MathFormula latex={analysis.inequalityRuleLatex} />
        </dd>
      </div>

      <div className="lab-metric-item">
        <dt className="lab-metric-item__label">จุดบนกราฟเอกซ์โพเนนเชียล P(t, aᵗ)</dt>
        <dd className="lab-metric-item__value" data-testid="lab-explog-output-point-p">
          ({fmtNum(analysis.pointP.x, 2)}, {fmtNum(analysis.pointP.y, 2)})
        </dd>
        <dd className="lab-metric-item__sub">
          <MathFormula
            latex={`${formatExpBaseLatex(analysis.base).expBase}^{${fmtNum(analysis.t, 2)}} = ${fmtNum(analysis.expAtT, 2)}`}
          />
        </dd>
      </div>

      <div className="lab-metric-item">
        <dt className="lab-metric-item__label">จุดสะท้อนบนกราฟลอการิทึม P′(aᵗ, t)</dt>
        <dd
          className="lab-metric-item__value lab-metric-item__value--emerald"
          data-testid="lab-explog-output-point-p-prime"
        >
          ({fmtNum(analysis.pointPPrime.x, 2)}, {fmtNum(analysis.pointPPrime.y, 2)})
        </dd>
        <dd className="lab-metric-item__sub">
          <MathFormula
            latex={`\\log_{${analysis.baseLatex}}(${fmtNum(analysis.expAtT, 2)}) = ${fmtNum(analysis.t, 2)}`}
          />
        </dd>
      </div>

      <div className="lab-metric-item lab-metric-item--wide">
        <dt className="lab-metric-item__label">สมบัติสำคัญของอินเวอร์ส (โดเมน · เรนจ์ · เส้นกำกับ)</dt>
        <dd className="lab-metric-item__value">
          <MathFormula latex="y = a^x: D=\mathbb{R},\; R=(0,\infty),\; \text{ผ่าน }(0,1)" />
        </dd>
        <dd className="lab-metric-item__sub">
          <MathFormula latex="y = \log_a x: D=(0,\infty),\; R=\mathbb{R},\; \text{ผ่าน }(1,0)" /> ·
          เส้นกำกับแนวนอน <MathFormula latex="y = 0" /> สะท้อนเป็นเส้นกำกับแนวตั้ง{' '}
          <MathFormula latex="x = 0" />
        </dd>
      </div>
    </dl>
  );

  const liveSummaryTh = `ฐาน a เท่ากับ ${fmtNum(analysis.base, 2)} เป็น${analysis.monotonicityTh} จุด P พิกัด (${fmtNum(analysis.pointP.x, 2)}, ${fmtNum(analysis.pointP.y, 2)}) สะท้อนข้ามแกน y เท่ากับ x เป็นจุด P ไพรม์ พิกัด (${fmtNum(analysis.pointPPrime.x, 2)}, ${fmtNum(analysis.pointPPrime.y, 2)})`;

  return (
    <InteractiveLabShell
      labId="lab-exp-log"
      titleTh="ห้องทดลองฟังก์ชันเอกซ์โพเนนเชียลและลอการิทึม"
      subtitleTh="สังเกตความสมมาตรของกราฟอินเวอร์ส y = aˣ กับ y = logₐ x ข้ามเส้นตรง y = x พร้อมเปรียบเทียบฐาน a > 1 กับ 0 < a < 1"
      gradeLabel="ม.4"
      trackLabel="ม.4 เทอม 2"
      presets={LAB_PRESETS_BY_ID['lab-exp-log']}
      activePresetId={state.activePresetId}
      onSelectPreset={handleSelectPreset}
      onReset={handleReset}
      formulaLatex={formulaLatex}
      formulaSecondary={formulaSecondary}
      canvas={canvas}
      controls={controls}
      readouts={readouts}
      footerNote={
        <Callout variant="tip" title="หัวใจการแก้อสมการเอกซ์โพเนนเชียลและลอการิทึม ม.4">
          เช็กฐาน <MathFormula latex="a" /> ก่อนปลดฐานหรือปลด <MathFormula latex="\log_a" /> เสมอ!
          ถ้า <MathFormula latex="a > 1" /> (ฟังก์ชันเพิ่ม) <strong>คงเครื่องหมายอสมการเดิม</strong>{' '}
          แต่ถ้า <MathFormula latex="0 < a < 1" /> (ฟังก์ชันลด) <strong>ต้องกลับเครื่องหมายอสมการ</strong>{' '}
          และอย่าลืมตรวจเงื่อนไขหลังลอการิทึมต้องมากกว่า 0 (<MathFormula latex="x > 0" />)
        </Callout>
      }
      liveSummaryTh={liveSummaryTh}
      compact={compact}
    />
  );
}
