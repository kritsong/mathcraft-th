import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Compass, RotateCcw } from 'lucide-react';
import type { LabId, TopicId } from '../../types';
import { buildLabPath } from '../../app/routes';
import { MathFormula } from '../../components/math/MathFormula';
import { RichMathText } from '../../components/math/RichMathText';
import './notes.css';

const TOPIC_TO_LAB: Record<TopicId, LabId> = {
  sets: 'lab-sets',
  logic: 'lab-logic',
  'real-numbers': 'lab-real-numbers',
  'functions-quadratic': 'lab-quadratic',
  'exp-log': 'lab-exp-log',
  conics: 'lab-conics',
};

const EXP_BASES = [0.25, 0.5, 2, 3] as const;

export interface GuidedMicroChallengeProps {
  topicId: TopicId;
  onSolved?: () => void;
}

/**
 * Inline hands-on discovery checkpoint for all 6 Grade 10 (ม.4) chapters.
 * Lets students directly manipulate a chapter-specific visual right inside the lesson
 * as a natural next step after viewing the animated explanation.
 */
export function GuidedMicroChallenge({ topicId, onSolved }: GuidedMicroChallengeProps) {
  // Per-topic interactive state
  const [vennSelected, setVennSelected] = useState<string[]>([]);
  const [logicP, setLogicP] = useState<boolean>(true);
  const [logicQ, setLogicQ] = useState<boolean>(true);
  const [realX, setRealX] = useState<number>(0);
  const [quadA, setQuadA] = useState<number>(1);
  const [quadK, setQuadK] = useState<number>(-1);
  const [expBaseIdx, setExpBaseIdx] = useState<number>(2); // Starts at a = 2 (increasing)
  const [conicB, setConicB] = useState<number>(4);
  const [notifiedSolved, setNotifiedSolved] = useState<boolean>(false);

  const expBase = EXP_BASES[expBaseIdx];

  useEffect(() => {
    setNotifiedSolved(false);
  }, [topicId]);

  const checkSolved = (): boolean => {
    switch (topicId) {
      case 'sets':
        return vennSelected.length === 1 && vennSelected[0] === 'outside';
      case 'logic':
        return logicP === true && logicQ === false;
      case 'real-numbers':
        return realX === 4;
      case 'functions-quadratic':
        return quadA < 0 && quadK === 3;
      case 'exp-log':
        return expBase < 1;
      case 'conics':
        return conicB === 3;
    }
  };

  const isSolved = checkSolved();

  useEffect(() => {
    if (isSolved && !notifiedSolved) {
      setNotifiedSolved(true);
      onSolved?.();
    }
  }, [isSolved, notifiedSolved, onSolved]);

  const handleReset = () => {
    setVennSelected([]);
    setLogicP(true);
    setLogicQ(true);
    setRealX(0);
    setQuadA(1);
    setQuadK(-1);
    setExpBaseIdx(2);
    setConicB(4);
    setNotifiedSolved(false);
  };

  const getHintText = (): string => {
    switch (topicId) {
      case 'sets':
        return 'คลิกเลือกบริเวณบนแผนภาพเวนน์หรือปุ่มด้านข้างให้ตรงเงื่อนไข';
      case 'logic':
        return 'ลองกดสลับค่าความจริงของ p และ q ด้านข้างเพื่อดูผลของ p → q';
      case 'real-numbers':
        return 'เลื่อนจุด x บนเส้นจำนวนแล้วสังเกตสีของแถบระยะห่างจากจุด 2';
      case 'exp-log':
        return 'ลองปรับฐาน a ให้น้อยกว่า 1 แล้วสังเกตทิศทางของกราฟที่พลิกกลับ';
      default:
        return 'ปรับค่าด้านข้างจนเงื่อนไขเป็นจริงเพื่อยืนยันความเข้าใจ';
    }
  };

  const renderInteractiveBody = () => {
    if (topicId === 'sets') {
      const toggleRegion = (reg: string) => {
        setVennSelected((prev) =>
          prev.includes(reg) ? prev.filter((r) => r !== reg) : [...prev, reg],
        );
      };
      const regions = [
        { id: 'onlyA', label: 'เฉพาะ A' },
        { id: 'both', label: 'A ∩ B' },
        { id: 'onlyB', label: 'เฉพาะ B' },
        { id: 'outside', label: 'นอกวง A และ B' },
      ];
      return (
        <div className="guided-discovery__grid">
          <svg viewBox="0 0 340 185" className="guided-discovery__svg" role="img" aria-label="แผนภาพเวนน์ทดลองเลือกบริเวณ">
            <rect
              x="8"
              y="8"
              width="324"
              height="169"
              rx="10"
              fill={vennSelected.includes('outside') ? '#BFDBFE' : '#FAF8F4'}
              stroke="#8A8173"
              strokeWidth="1.5"
              style={{ cursor: 'pointer' }}
              onClick={() => toggleRegion('outside')}
            />
            <circle
              cx="128"
              cy="95"
              r="56"
              fill={vennSelected.includes('onlyA') ? '#93C5FD' : '#FFFFFF'}
              fillOpacity="0.82"
              stroke="#1D4ED8"
              strokeWidth="2.2"
              style={{ cursor: 'pointer' }}
              onClick={() => toggleRegion('onlyA')}
            />
            <circle
              cx="212"
              cy="95"
              r="56"
              fill={vennSelected.includes('onlyB') ? '#93C5FD' : '#FFFFFF'}
              fillOpacity="0.82"
              stroke="#047857"
              strokeWidth="2.2"
              style={{ cursor: 'pointer' }}
              onClick={() => toggleRegion('onlyB')}
            />
            {vennSelected.includes('both') ? (
              <ellipse cx="170" cy="95" rx="14" ry="36" fill="#3B82F6" fillOpacity="0.65" />
            ) : null}
            <text x="20" y="26" fill="#42526E" fontSize="12" fontWeight="700">U</text>
            <text x="104" y="99" fill="#14213D" fontSize="11.5" fontWeight="700" textAnchor="middle">A − B</text>
            <text
              x="170"
              y="99"
              fill="#14213D"
              fontSize="10.5"
              fontWeight="700"
              textAnchor="middle"
              paintOrder="stroke"
              stroke="#FFFFFF"
              strokeWidth="3"
            >
              A∩B
            </text>
            <text x="236" y="99" fill="#14213D" fontSize="11.5" fontWeight="700" textAnchor="middle">B − A</text>
            <text x="278" y="166" fill="#42526E" fontSize="11.5" fontWeight="600" textAnchor="middle">นอก A ∪ B</text>
          </svg>

          <div className="guided-discovery__controls">
            <RichMathText
              as="p"
              text="ลองคลิกเลือกบริเวณที่ตรงกับกฎเดอมอร์แกน $(A \cup B)' = A' \cap B'$ เพียงบริเวณเดียว"
              className="guided-discovery__prompt"
            />
            <div className="guided-discovery__chips">
              {regions.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  aria-pressed={vennSelected.includes(r.id)}
                  className={`guided-discovery__chip ${vennSelected.includes(r.id) ? 'is-active' : ''}`}
                  onClick={() => toggleRegion(r.id)}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (topicId === 'logic') {
      const impliesVal = !logicP || logicQ;
      const pColor = logicP ? '#047857' : '#B91C1C';
      const pBg = logicP ? '#ECFDF5' : '#FEF2F2';
      const qColor = logicQ ? '#047857' : '#B91C1C';
      const qBg = logicQ ? '#ECFDF5' : '#FEF2F2';
      const outColor = impliesVal ? '#047857' : '#B91C1C';
      const outBg = impliesVal ? '#ECFDF5' : '#FEF2F2';

      return (
        <div className="guided-discovery__grid">
          <svg viewBox="0 0 340 185" className="guided-discovery__svg" role="img" aria-label="วงจรค่าความจริงของประพจน์ p แล้ว q">
            {/* Wires connecting p and q into p -> q gate */}
            <path d="M 96 58 L 130 58 L 130 80 L 146 80" fill="none" stroke={pColor} strokeWidth="2.4" />
            <path d="M 96 120 L 130 120 L 130 98 L 146 98" fill="none" stroke={qColor} strokeWidth="2.4" />
            <line x1="224" y1="89" x2="254" y2="89" stroke={outColor} strokeWidth="2.6" />

            {/* Clickable p node */}
            <g style={{ cursor: 'pointer' }} onClick={() => setLogicP((prev) => !prev)}>
              <rect x="20" y="38" width="76" height="40" rx="8" fill={pBg} stroke={pColor} strokeWidth="2" />
              <text x="58" y="63" fill={pColor} fontSize="14" fontWeight="700" textAnchor="middle">
                p = {logicP ? 'T' : 'F'}
              </text>
            </g>

            {/* Clickable q node */}
            <g style={{ cursor: 'pointer' }} onClick={() => setLogicQ((prev) => !prev)}>
              <rect x="20" y="100" width="76" height="40" rx="8" fill={qBg} stroke={qColor} strokeWidth="2" />
              <text x="58" y="125" fill={qColor} fontSize="14" fontWeight="700" textAnchor="middle">
                q = {logicQ ? 'T' : 'F'}
              </text>
            </g>

            {/* Implication Gate */}
            <rect x="146" y="62" width="78" height="54" rx="10" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2.2" />
            <text x="185" y="94" fill="#14213D" fontSize="15" fontWeight="700" textAnchor="middle">
              p → q
            </text>

            {/* Result Output Badge */}
            <rect x="254" y="62" width="66" height="54" rx="10" fill={outBg} stroke={outColor} strokeWidth="2.4" />
            <text x="287" y="88" fill={outColor} fontSize="18" fontWeight="800" textAnchor="middle">
              {impliesVal ? 'T' : 'F'}
            </text>
            <text x="287" y="106" fill={outColor} fontSize="10.5" fontWeight="700" textAnchor="middle">
              {impliesVal ? 'จริง' : 'เท็จ'}
            </text>

            {/* Equivalence Footer Strip */}
            <rect x="20" y="152" width="300" height="24" rx="6" fill="#FFFFFF" stroke="#DDD6C9" strokeWidth="1" />
            <text x="170" y="168" fill="#42526E" fontSize="11.5" fontWeight="600" textAnchor="middle">
              เทียบกับ ~p ∨ q : ({!logicP ? 'T' : 'F'}) ∨ ({logicQ ? 'T' : 'F'}) = {impliesVal ? 'T' : 'F'}
            </text>
          </svg>

          <div className="guided-discovery__controls">
            <RichMathText
              as="p"
              text="ลองปรับค่าความจริงของ $p$ และ $q$ เพื่อหา **กรณีเดียว** ที่ทำให้ประพจน์ $p \to q$ เป็นเท็จ ($F$)"
              className="guided-discovery__prompt"
            />
            <div className="guided-discovery__switches">
              <div className="guided-discovery__switch-group" role="group" aria-label="กำหนดค่าความจริงของ p">
                <span className="guided-discovery__switch-label">ค่าความจริง p</span>
                <div className="guided-discovery__switch-pair">
                  <button
                    type="button"
                    aria-pressed={logicP === true}
                    className={`guided-discovery__switch-btn is-true ${logicP ? 'is-active' : ''}`}
                    onClick={() => setLogicP(true)}
                  >
                    T (จริง)
                  </button>
                  <button
                    type="button"
                    aria-pressed={logicP === false}
                    className={`guided-discovery__switch-btn is-false ${!logicP ? 'is-active' : ''}`}
                    onClick={() => setLogicP(false)}
                  >
                    F (เท็จ)
                  </button>
                </div>
              </div>

              <div className="guided-discovery__switch-group" role="group" aria-label="กำหนดค่าความจริงของ q">
                <span className="guided-discovery__switch-label">ค่าความจริง q</span>
                <div className="guided-discovery__switch-pair">
                  <button
                    type="button"
                    aria-pressed={logicQ === true}
                    className={`guided-discovery__switch-btn is-true ${logicQ ? 'is-active' : ''}`}
                    onClick={() => setLogicQ(true)}
                  >
                    T (จริง)
                  </button>
                  <button
                    type="button"
                    aria-pressed={logicQ === false}
                    className={`guided-discovery__switch-btn is-false ${!logicQ ? 'is-active' : ''}`}
                    onClick={() => setLogicQ(false)}
                  >
                    F (เท็จ)
                  </button>
                </div>
              </div>
            </div>
            <div className="guided-discovery__live-eq">
              <MathFormula latex={`(${logicP ? 'T' : 'F'} \\to ${logicQ ? 'T' : 'F'}) \\equiv ${impliesVal ? 'T' : 'F'}`} />
            </div>
          </div>
        </div>
      );
    }

    if (topicId === 'real-numbers') {
      const a = 2;
      const r = 3;
      const dist = Math.abs(realX - a);
      const inRange = dist < r;
      const statusColor = inRange ? '#047857' : '#B91C1C';
      const statusBg = inRange ? '#ECFDF5' : '#FEF2F2';

      const W = 340;
      const xMin = -4.6;
      const xMax = 8.6;
      const yLine = 122;
      const sx = (val: number) => 14 + ((val - xMin) / (xMax - xMin)) * (W - 28);
      const xLeftDist = Math.min(sx(a), sx(realX));
      const distWidth = Math.abs(sx(realX) - sx(a));

      return (
        <div className="guided-discovery__grid">
          <svg viewBox="0 0 340 185" className="guided-discovery__svg" role="img" aria-label="เส้นจำนวนทดลองวัดระยะห่างค่าสัมบูรณ์">
            {/* Target open interval (-1, 5) gentle highlight */}
            <rect
              x={sx(-1)}
              y={yLine - 22}
              width={sx(5) - sx(-1)}
              height="22"
              rx="3"
              fill="rgba(29, 78, 216, 0.08)"
            />

            {/* Top Live Status Pill */}
            <rect x="44" y="14" width="252" height="30" rx="15" fill={statusBg} stroke={statusColor} strokeWidth="1.5" />
            <text x="170" y="33.5" fill={statusColor} fontSize="11.5" fontWeight="700" textAnchor="middle">
              |{realX < 0 ? `−${Math.abs(realX)}` : realX} − 2| = {dist}{' '}
              {inRange ? '< 3 (เป็นจริง)' : dist === r ? '(ไม่น้อยกว่า 3 — เท็จ)' : '> 3 (เท็จ)'}
            </text>

            {/* Live Distance Bar from 2 to x */}
            {distWidth > 1 ? (
              <g>
                <rect
                  x={xLeftDist}
                  y="78"
                  width={distWidth}
                  height="10"
                  rx="5"
                  fill={statusColor}
                  fillOpacity="0.24"
                  stroke={statusColor}
                  strokeWidth="1.8"
                />
                <line x1={sx(a)} y1="88" x2={sx(a)} y2={yLine - 6} stroke="#475569" strokeWidth="1.2" strokeDasharray="3 2" />
                <line x1={sx(realX)} y1="88" x2={sx(realX)} y2={yLine - 6} stroke={statusColor} strokeWidth="1.4" strokeDasharray="3 2" />
                <text
                  x={(sx(a) + sx(realX)) / 2}
                  y="71"
                  fill={statusColor}
                  fontSize="11.5"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  ระยะ = {dist}
                </text>
              </g>
            ) : (
              <text x={sx(a)} y="74" fill={statusColor} fontSize="11.5" fontWeight="700" textAnchor="middle">
                ระยะ = 0
              </text>
            )}

            {/* Main Number Line */}
            <line x1="12" y1={yLine} x2="328" y2={yLine} stroke="#475569" strokeWidth="1.8" />

            {/* Open interval bar (-1, 5) */}
            <line x1={sx(-1)} y1={yLine} x2={sx(5)} y2={yLine} stroke="#1D4ED8" strokeWidth="3.2" strokeOpacity="0.45" />

            {/* Integer ticks -4..8 */}
            {[-4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8].map((tick) => {
              const isBoundary = tick === -1 || tick === 5;
              const isCenter = tick === a;
              return (
                <g key={tick}>
                  <line
                    x1={sx(tick)}
                    y1={yLine - 5}
                    x2={sx(tick)}
                    y2={yLine + 5}
                    stroke={isCenter ? '#14213D' : isBoundary ? '#1D4ED8' : '#8A8173'}
                    strokeWidth={isCenter || isBoundary ? '1.8' : '1.1'}
                  />
                  <text
                    x={sx(tick)}
                    y={yLine + 20}
                    fill={isCenter ? '#14213D' : isBoundary ? '#1D4ED8' : '#5A677D'}
                    fontSize="10.5"
                    fontWeight={isCenter || isBoundary ? '700' : '500'}
                    textAnchor="middle"
                  >
                    {tick < 0 ? `−${Math.abs(tick)}` : tick}
                  </text>
                </g>
              );
            })}

            {/* Open hollow endpoints at -1 and 5 */}
            <circle cx={sx(-1)} cy={yLine} r="5" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2.2" />
            <circle cx={sx(5)} cy={yLine} r="5" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2.2" />

            {/* Center pin a = 2 */}
            <circle cx={sx(a)} cy={yLine} r="4.5" fill="#14213D" />
            <text x={sx(a)} y={yLine + 37} fill="#42526E" fontSize="10.5" fontWeight="700" textAnchor="middle">
              กึ่งกลาง a = 2
            </text>

            {/* Movable x point */}
            <circle cx={sx(realX)} cy={yLine} r="6.5" fill={statusColor} stroke="#FFFFFF" strokeWidth="2" />
          </svg>

          <div className="guided-discovery__controls">
            <RichMathText
              as="p"
              text="ลองเลื่อนจุด $x$ บนเส้นจำนวนเพื่อหาค่าจำนวนเต็มที่มากที่สุดที่ยังทำให้ $|x - 2| < 3$ เป็นจริง"
              className="guided-discovery__prompt"
            />
            <label className="guided-discovery__slider">
              <span>
                ตำแหน่งจุด x: <strong className="tabular-nums">{realX}</strong> (ระยะถึง 2 = {dist})
              </span>
              <input
                type="range"
                min={-4}
                max={8}
                step={1}
                value={realX}
                onChange={(e) => setRealX(Number(e.target.value))}
              />
            </label>
            <div className="guided-discovery__live-eq">
              <MathFormula latex={`|${realX} - 2| = ${dist} ${inRange ? '< 3' : '\\ge 3'}`} />
            </div>
          </div>
        </div>
      );
    }

    if (topicId === 'functions-quadratic') {
      const W = 340, H = 185, xMin = -3, xMax = 7, yMin = -4, yMax = 6;
      const sx = (x: number) => ((x - xMin) / (xMax - xMin)) * W;
      const sy = (y: number) => H - ((y - yMin) / (yMax - yMin)) * H;
      const pts: string[] = [];
      for (let x = xMin; x <= xMax; x += 0.14) {
        const y = quadA * (x - 2) * (x - 2) + quadK;
        if (y >= yMin - 2 && y <= yMax + 2) pts.push(`${sx(x).toFixed(1)},${sy(y).toFixed(1)}`);
      }
      return (
        <div className="guided-discovery__grid">
          <svg viewBox={`0 0 ${W} ${H}`} className="guided-discovery__svg" role="img" aria-label="กราฟพาราโบลาทดลอง">
            <line x1="0" y1={sy(0)} x2={W} y2={sy(0)} stroke="#475569" strokeWidth="1.2" />
            <line x1={sx(0)} y1="0" x2={sx(0)} y2={H} stroke="#475569" strokeWidth="1.2" />
            <polyline fill="none" stroke="#1D4ED8" strokeWidth="2.8" points={pts.join(' ')} />
            <circle cx={sx(2)} cy={sy(quadK)} r="5.5" fill="#C2410C" />
            <text x={sx(2) + 8} y={Math.max(16, sy(quadK) - 8)} fill="#14213D" fontSize="12" fontWeight="700">
              จุดยอด (2, {quadK})
            </text>
          </svg>
          <div className="guided-discovery__controls">
            <RichMathText
              as="p"
              text="ลองปรับค่า $a$ และ $k$ ของ $f(x) = a(x - 2)^2 + k$ ให้เป็นพาราโบลาคว่ำที่มีค่าสูงสุดเท่ากับ $3$"
              className="guided-discovery__prompt"
            />
            <label className="guided-discovery__slider">
              <span>ค่า a: <strong className="tabular-nums">{quadA}</strong> ({quadA > 0 ? 'หงาย' : 'คว่ำ'})</span>
              <input
                type="range"
                min={-2}
                max={2}
                step={1}
                value={quadA}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setQuadA(v === 0 ? -1 : v);
                }}
              />
            </label>
            <label className="guided-discovery__slider">
              <span>ค่า k: <strong className="tabular-nums">{quadK}</strong></span>
              <input
                type="range"
                min={-3}
                max={5}
                step={1}
                value={quadK}
                onChange={(e) => setQuadK(Number(e.target.value))}
              />
            </label>
          </div>
        </div>
      );
    }

    if (topicId === 'exp-log') {
      const W = 340;
      const H = 185;
      const xMin = -3;
      const xMax = 3;
      const yMin = -0.8;
      const yMax = 6.2;
      const sx = (x: number) => ((x - xMin) / (xMax - xMin)) * W;
      const sy = (y: number) => H - ((y - yMin) / (yMax - yMin)) * H;

      const isDecreasing = expBase < 1;
      const curveColor = isDecreasing ? '#047857' : '#1D4ED8';
      const pts: string[] = [];
      const ghostPts: string[] = [];
      for (let x = xMin; x <= xMax + 0.001; x += 0.08) {
        const y = Math.pow(expBase, x);
        if (y <= yMax + 2) pts.push(`${sx(x).toFixed(1)},${sy(y).toFixed(1)}`);
        const gy = Math.pow(2, x);
        if (gy <= yMax + 2) ghostPts.push(`${sx(x).toFixed(1)},${sy(gy).toFixed(1)}`);
      }
      const baseLatex = expBase === 0.25 ? '\\tfrac{1}{4}' : expBase === 0.5 ? '\\tfrac{1}{2}' : String(expBase);

      return (
        <div className="guided-discovery__grid">
          <svg viewBox={`0 0 ${W} ${H}`} className="guided-discovery__svg" role="img" aria-label="กราฟฟังก์ชันเอกซ์โพเนนเชียลทดลองเปลี่ยนฐาน">
            {/* Subtle horizontal reference lines */}
            {[1, 2, 4].map((gy) => (
              <line key={gy} x1="0" y1={sy(gy)} x2={W} y2={sy(gy)} stroke="#E2DDD3" strokeWidth="1" />
            ))}
            {/* Axes */}
            <line x1="0" y1={sy(0)} x2={W} y2={sy(0)} stroke="#475569" strokeWidth="1.4" />
            <line x1={sx(0)} y1="0" x2={sx(0)} y2={H} stroke="#475569" strokeWidth="1.4" />

            {/* Ghost y = 2^x reference when flipped */}
            {isDecreasing ? (
              <polyline
                fill="none"
                stroke="#94A3B8"
                strokeWidth="1.6"
                strokeDasharray="4 4"
                points={ghostPts.join(' ')}
              />
            ) : null}

            {/* Active exponential curve y = a^x */}
            <polyline fill="none" stroke={curveColor} strokeWidth="2.8" strokeLinecap="round" points={pts.join(' ')} />

            {/* Key point (0, 1) always fixed */}
            <circle cx={sx(0)} cy={sy(1)} r="5" fill="#C2410C" stroke="#FFFFFF" strokeWidth="1.6" />
            <text x={sx(0) + 9} y={sy(1) + 4} fill="#14213D" fontSize="11" fontWeight="700">
              (0, 1)
            </text>

            {/* Point (1, a) showing growth vs decay */}
            <circle cx={sx(1)} cy={sy(expBase)} r="4.8" fill={curveColor} stroke="#FFFFFF" strokeWidth="1.6" />
            <text x={sx(1) + 8} y={Math.max(38, sy(expBase) - 6)} fill={curveColor} fontSize="11" fontWeight="700">
              (1, {expBase})
            </text>

            {/* Top status pill */}
            <rect x="12" y="10" width="212" height="24" rx="12" fill="#FFFFFF" fillOpacity="0.94" stroke="#DDD6C9" strokeWidth="1" />
            <text x="118" y="26" fill={curveColor} fontSize="11.5" fontWeight="700" textAnchor="middle">
              a = {expBase} · {isDecreasing ? 'ฟังก์ชันลด (0 < a < 1)' : 'ฟังก์ชันเพิ่ม (a > 1)'}
            </text>
          </svg>

          <div className="guided-discovery__controls">
            <RichMathText
              as="p"
              text="ลองปรับฐาน $a$ ของกราฟ $y = a^x$ ให้เปลี่ยนจากฟังก์ชันเพิ่มเป็น **ฟังก์ชันลด** (กราฟลาดลงจากซ้ายไปขวา)"
              className="guided-discovery__prompt"
            />
            <label className="guided-discovery__slider">
              <span>
                ฐาน a: <strong className="tabular-nums">{expBase}</strong> ({isDecreasing ? 'ฟังก์ชันลด' : 'ฟังก์ชันเพิ่ม'})
              </span>
              <input
                type="range"
                min={0}
                max={EXP_BASES.length - 1}
                step={1}
                value={expBaseIdx}
                onChange={(e) => setExpBaseIdx(Number(e.target.value))}
              />
            </label>
            <div className="guided-discovery__chips" role="group" aria-label="เลือกค่าฐาน a">
              {EXP_BASES.map((baseVal, idx) => (
                <button
                  key={baseVal}
                  type="button"
                  aria-pressed={expBaseIdx === idx}
                  className={`guided-discovery__chip tabular-nums ${expBaseIdx === idx ? 'is-active' : ''}`}
                  onClick={() => setExpBaseIdx(idx)}
                >
                  a = {baseVal}
                </button>
              ))}
            </div>
            <div className="guided-discovery__live-eq">
              <MathFormula latex={isDecreasing ? `y = \\left(${baseLatex}\\right)^x` : `y = ${baseLatex}^x`} />
            </div>
          </div>
        </div>
      );
    }

    // Conics: ellipse foci discovery
    const a = 5;
    const c = Math.sqrt(Math.max(0, a * a - conicB * conicB));
    const cx = 170, cy = 92, scale = 22;
    return (
      <div className="guided-discovery__grid">
        <svg viewBox="0 0 340 185" className="guided-discovery__svg" role="img" aria-label="วงรีและโฟกัสทดลอง">
          <line x1="20" y1={cy} x2="320" y2={cy} stroke="#475569" strokeWidth="1.2" />
          <line x1={cx} y1="12" x2={cx} y2="174" stroke="#475569" strokeWidth="1.2" />
          <ellipse
            cx={cx}
            cy={cy}
            rx={a * scale}
            ry={conicB * scale}
            fill="rgba(29, 78, 216, 0.08)"
            stroke="#1D4ED8"
            strokeWidth="2.5"
          />
          <circle cx={cx - c * scale} cy={cy} r="5" fill="#C2410C" />
          <circle cx={cx + c * scale} cy={cy} r="5" fill="#C2410C" />
          <text x="16" y="26" fill="#14213D" fontSize="12" fontWeight="700">
            a = 5, b = {conicB} ⇒ c = {c.toFixed(2)}
          </text>
        </svg>
        <div className="guided-discovery__controls">
          <RichMathText
            as="p"
            text="ลองปรับครึ่งแกนโท $b$ ของวงรี $\frac{x^2}{25} + \frac{y^2}{b^2} = 1$ จนได้ระยะโฟกัส $c = 4$ พอดี"
            className="guided-discovery__prompt"
          />
          <label className="guided-discovery__slider">
            <span>ครึ่งแกนโท b: <strong className="tabular-nums">{conicB}</strong></span>
            <input
              type="range"
              min={1}
              max={4.5}
              step={0.5}
              value={conicB}
              onChange={(e) => setConicB(Number(e.target.value))}
            />
          </label>
        </div>
      </div>
    );
  };

  return (
    <section
      id="note-guided-discovery"
      className={`guided-discovery ${isSolved ? 'is-solved' : ''}`}
      aria-labelledby="guided-discovery-heading"
      data-testid="note-guided-discovery"
    >
      <div className="guided-discovery__header">
        <div className="guided-discovery__title-group">
          <Compass size={17} aria-hidden="true" />
          <h2 id="guided-discovery-heading" className="guided-discovery__title">
            ลองทดลองด้วยตัวเอง
          </h2>
        </div>
        <button type="button" className="guided-discovery__reset" onClick={handleReset}>
          <RotateCcw size={13} aria-hidden="true" />
          <span>รีเซ็ต</span>
        </button>
      </div>

      {renderInteractiveBody()}

      <div className="guided-discovery__footer">
        {isSolved ? (
          <div className="guided-discovery__success" role="status">
            <CheckCircle2 size={16} aria-hidden="true" />
            <span>ปลดล็อกความเข้าใจเชิงภาพแล้ว! สูตรด้านล่างจะเข้าใจได้ทันทีโดยไม่ต้องท่องจำ</span>
          </div>
        ) : (
          <span className="guided-discovery__hint">{getHintText()}</span>
        )}
        <Link to={buildLabPath(TOPIC_TO_LAB[topicId])} className="btn btn--ghost btn--sm">
          <span>เปิดแล็บเต็มรูปแบบ</span>
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
