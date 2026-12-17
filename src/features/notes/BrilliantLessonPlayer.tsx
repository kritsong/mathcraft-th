import { useCallback, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardList,
  Eye,
  EyeOff,
  FlaskConical,
  Sparkles,
} from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import type { CalloutVariant, NoteBlock, SubtopicNote, Topic, TopicId } from '../../types';
import { buildLabPath, buildNotePath, buildPracticePath } from '../../app/routes';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Callout } from '../../components/ui/Callout';
import { FormulaCard } from '../../components/math/FormulaCard';
import { MathFormula } from '../../components/math/MathFormula';
import { RichMathText } from '../../components/math/RichMathText';
import { useOptionalGrowth } from '../../storage';
import { ConceptCheckCard } from './ConceptCheckCard';
import { GuidedMicroChallenge } from './GuidedMicroChallenge';
import { VisualProofCinema } from './VisualProofCinema';
import { WorkedExampleStepper } from './WorkedExampleStepper';
import './notes.css';

interface IntuitionPrompt {
  questionTh: string;
  options: ReadonlyArray<{ id: string; labelTh: string }>;
  correctId: string;
  feedbackCorrectTh: string;
  feedbackWrongTh: string;
}

const TOPIC_INTUITION_PROMPTS: Record<TopicId, IntuitionPrompt> = {
  sets: {
    questionTh: 'จากภาพเคลื่อนไหวด้านบน ทำไมสูตร $n(A \\cup B)$ จึงต้องลบ $n(A \\cap B)$ ออก $1$ ครั้ง?',
    options: [
      { id: 'a', labelTh: 'เพราะเมื่อบวก $n(A) + n(B)$ บริเวณซ้ำ $A \\cap B$ ถูกนับเบิ้ล $2$ รอบ' },
      { id: 'b', labelTh: 'เพราะสมาชิกใน $A \\cap B$ ไม่นับเป็นสมาชิกของ $A \\cup B$' },
      { id: 'c', labelTh: 'เพราะต้องการหักสมาชิกนอกวงกลม $(A \\cup B)\'$ ออก' },
    ],
    correctId: 'a',
    feedbackCorrectTh: 'ถูกต้องเลย! การหักส่วนซ้ำออก $1$ ครั้งทำให้ทุกบริเวณถูกนับพอดี $1$ รอบ',
    feedbackWrongTh: 'ลองดูจังหวะที่วง $A$ และ $B$ ซ้อนกันอีกครั้ง: แถบตรงกลาง $A \\cap B$ อยู่ในทั้งสองวงจึงถูกนับซ้ำ $2$ รอบ',
  },
  logic: {
    questionTh: 'จากตารางและภาพด้านบน ประพจน์เงื่อนไข $p \\to q$ จะมีค่าความจริงเป็นเท็จ ($F$) ในกรณีใดเพียงกรณีเดียว?',
    options: [
      { id: 'a', labelTh: 'เมื่อเหตุ $p$ เป็นจริง ($T$) แต่ผล $q$ เป็นเท็จ ($F$)' },
      { id: 'b', labelTh: 'เมื่อเหตุ $p$ เป็นเท็จ ($F$) และผล $q$ เป็นเท็จ ($F$)' },
      { id: 'c', labelTh: 'เมื่อเหตุ $p$ เป็นเท็จ ($F$) และผล $q$ เป็นจริง ($T$)' },
    ],
    correctId: 'a',
    feedbackCorrectTh: 'แม่นมาก! เพราะกรณีเดียวที่ $p \\to q$ เป็นเท็จคือ $T \\to F$ จึงสมมูลกับ $\\sim p \\lor q$ พอดี',
    feedbackWrongTh: 'สังเกตแถวสีแดงในภาพ: “สัญญาว่าจะทำเมื่อเงื่อนไขเกิด” จะผิดสัญญาเฉพาะตอนเหตุเกิดจริง ($T$) แต่ผลไม่เกิด ($F$)',
  },
  'real-numbers': {
    questionTh: 'เมื่อมอง $|x - 2| < 3$ เป็นระยะห่างบนเส้นจำนวน ข้อใดอธิบายช่วงคำตอบได้ตรงที่สุด?',
    options: [
      { id: 'a', labelTh: 'จุด $x$ ทุกตัวที่ห่างจากเลข $2$ น้อยกว่า $3$ หน่วย นั่นคือช่วงเปิด $(-1, 5)$' },
      { id: 'b', labelTh: 'จุด $x$ ทุกตัวที่ห่างจากเลข $2$ มากกว่า $3$ หน่วย' },
      { id: 'c', labelTh: 'จุด $x$ ทุกตัวที่น้อยกว่า $3$ เท่านั้น' },
    ],
    correctId: 'a',
    feedbackCorrectTh: 'เยี่ยมเลย! เมื่อคิดเป็นระยะห่างจากจุดกึ่งกลาง $a$ ไปซ้าย-ขวาไม่เกิน $r$ ก็อ่านช่วงคำตอบได้ทันที',
    feedbackWrongTh: 'ดูแถบระยะสีน้ำเงินบนเส้นจำนวน: จากจุดกึ่งกลาง $2$ กางออกไปทางซ้าย $3$ หน่วยถึง $-1$ และทางขวาถึง $5$',
  },
  'functions-quadratic': {
    questionTh: 'ในการทำ $x^2 + 6x$ เป็นกำลังสองสมบูรณ์ ทำไมต้องเติมมุมขนาด $9$ เข้าไป?',
    options: [
      { id: 'a', labelTh: 'เพราะผ่าครึ่ง $6x$ เป็น $3x + 3x$ ช่องว่างมุมจึงเป็นสี่เหลี่ยมจัตุรัส $3 \\times 3 = 9$' },
      { id: 'b', labelTh: 'เพราะนำสัมประสิทธิ์ $6$ มาบวกกับ $3$ ได้ $9$' },
      { id: 'c', labelTh: 'เพราะพาราโบลาทุกเส้นมีจุดยอดที่ $y = -9$' },
    ],
    correctId: 'a',
    feedbackCorrectTh: 'ถูกต้อง! ช่องว่างมุมที่ขาดไปคือ $(b/2)^2 = 3^2 = 9$ เสมอ จึงไม่ต้องท่องจำสูตรแยกเลย',
    feedbackWrongTh: 'สังเกตรูปสี่เหลี่ยมในภาพ: แถบกว้าง $3$ ทั้งสองด้านประกบกันเหลือมุมจัตุรัสขนาด $3 \\times 3$',
  },
  'exp-log': {
    questionTh: 'เพราะเหตุใดกราฟ $y = \\log_2 x$ จึงผ่านจุด $(1, 0)$ และอยู่ทางขวาของแกน $y$ เสมอ?',
    options: [
      { id: 'a', labelTh: 'เพราะเป็นการสะท้อนกราฟ $y = 2^x$ ข้ามเส้น $y = x$ จุด $(0, 1)$ จึงสลับเป็น $(1, 0)$ และ $x > 0$ เสมอ' },
      { id: 'b', labelTh: 'เพราะค่า $\\log_2 0 = 1$ และค่าลอการิทึมต้องเป็นบวกเสมอ' },
      { id: 'c', labelTh: 'เพราะกราฟลอการิทึมเป็นเส้นตรงขนานกับแกน $x$' },
    ],
    correctId: 'a',
    feedbackCorrectTh: 'เข้าใจแจ่มแจ้ง! การสลับพิกัด $(x, y) \\leftrightarrow (y, x)$ อธิบายทั้งจุดตัดแกนและโดเมน $x > 0$ ในภาพเดียว',
    feedbackWrongTh: 'สังเกตตอนจุดสีน้ำเงินบน $y = 2^x$ สะท้อนข้ามเส้นประ $y = x$: พิกัด $(0, 1)$ พลิกเป็น $(1, 0)$ ทันที',
  },
  conics: {
    questionTh: 'เมื่อจุด $P$ วิ่งรอบวงรี ปริมาณใดที่คงที่ตลอดเวลาไม่ว่าจุด $P$ จะอยู่ตำแหน่งใด?',
    options: [
      { id: 'a', labelTh: 'ผลบวกระยะทางจากโฟกัสทั้งสอง $d_1 + d_2 = 2a$' },
      { id: 'b', labelTh: 'ผลต่างระยะทาง $|d_1 - d_2| = 2c$' },
      { id: 'c', labelTh: 'ระยะทาง $d_1$ จากโฟกัส $F_1$ เพียงเส้นเดียว' },
    ],
    correctId: 'a',
    feedbackCorrectTh: 'ถูกต้อง! เชือกยาวคงที่ $2a$ ทำให้ที่จุดยอดบนสุดเกิดสามเหลี่ยมมุมฉาก $a^2 = b^2 + c^2$ พอดี',
    feedbackWrongTh: 'ดูความยาวเส้น $d_1$ และ $d_2$ ขณะจุด $P$ เคลื่อนที่: เส้นหนึ่งสั้นลงอีกเส้นยาวขึ้น แต่ผลบวกคงที่เท่ากับ $2a$',
  },
};

const DISCOVERY_STAGE_LABEL: Record<TopicId, string> = {
  sets: 'ขั้นที่ 2 · ลองแรเงาแผนภาพเวนน์ด้วยตัวเอง',
  logic: 'ขั้นที่ 2 · ลองปรับค่าความจริง p และ q ด้วยตัวเอง',
  'real-numbers': 'ขั้นที่ 2 · ลองเลื่อนจุด x บนเส้นจำนวนด้วยตัวเอง',
  'functions-quadratic': 'ขั้นที่ 2 · ลองปรับกราฟพาราโบลาด้วยตัวเอง',
  'exp-log': 'ขั้นที่ 2 · ลองปรับฐาน a ของกราฟด้วยตัวเอง',
  conics: 'ขั้นที่ 2 · ลองปรับแกนวงรีและสังเกตจุดโฟกัส',
};

interface LessonStage {
  id: string;
  labelTh: string;
  render: () => ReactNode;
}

function mapCallout(variant: CalloutVariant): ComponentProps<typeof Callout>['variant'] {
  switch (variant) {
    case 'examiner-tip':
      return 'tip';
    case 'definition':
      return 'definition';
    case 'curriculum-note':
      return 'ipst';
  }
}

function renderStageBlock(block: NoteBlock, index: number) {
  switch (block.type) {
    case 'paragraph':
      return <RichMathText key={index} as="p" text={block.content} className="note-prose-p" />;
    case 'display_math':
      return (
        <div key={index} className="note-math-block">
          <MathFormula latex={block.latex} displayMode />
          {block.label ? (
            <RichMathText as="p" text={block.label} className="note-math-block__label" />
          ) : null}
        </div>
      );
    case 'bullet_list':
      return (
        <ul key={index} className="note-bullet-list">
          {block.items.map((item, idx) => (
            <li key={idx}>
              <RichMathText text={item} />
            </li>
          ))}
        </ul>
      );
    case 'callout':
      return (
        <Callout key={index} variant={mapCallout(block.variant)} title={block.titleTh}>
          <RichMathText text={block.content} />
        </Callout>
      );
    case 'comparison_table':
      return (
        <div key={index} className="note-table-wrap">
          <table className="note-table">
            <thead>
              <tr>
                {block.headersTh.map((header, hIdx) => (
                  <th key={hIdx} scope="col">
                    <RichMathText text={header} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx}>
                      <RichMathText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export interface BrilliantLessonPlayerProps {
  topic: Topic;
  note: SubtopicNote;
  nextNote: SubtopicNote | null;
  isCompleted: boolean;
  pinnedFormulaIds: readonly string[];
  onToggleComplete: () => void;
  onToggleFormulaPin: (formulaId: string) => void;
  onExitToReading: () => void;
}

/**
 * Natural Step-by-Step Guided Lesson Flow (`เรียนทีละขั้น`) for ม.4.
 * Flows smoothly from visual intuition -> hands-on exploration -> core formulas & notes
 * -> step-by-step worked examples -> quick comprehension check -> wrap-up.
 */
export function BrilliantLessonPlayer({
  topic,
  note,
  nextNote,
  isCompleted,
  pinnedFormulaIds,
  onToggleComplete,
  onToggleFormulaPin,
  onExitToReading,
}: BrilliantLessonPlayerProps) {
  const growth = useOptionalGrowth();
  const awardedStagesRef = useRef<Set<string>>(new Set());

  const [stageIdx, setStageIdx] = useState(0);
  const [intuitionChoice, setIntuitionChoice] = useState<string | null>(null);
  const [discoverySolved, setDiscoverySolved] = useState(false);
  const [recallHidden, setRecallHidden] = useState(true);
  const [recallClaimed, setRecallClaimed] = useState(false);
  const [activeConceptIdx, setActiveConceptIdx] = useState(0);

  const intuition = TOPIC_INTUITION_PROMPTS[topic.id];
  const intuitionSolved = intuitionChoice === intuition.correctId;

  const awardStageXpOnce = useCallback(
    (stageKey: 'intuition' | 'discovery' | 'recall', amount: number) => {
      const fullKey = `${note.id}:${stageKey}`;
      if (awardedStagesRef.current.has(fullKey)) return;
      awardedStagesRef.current.add(fullKey);
      growth?.addXp(amount);
    },
    [growth, note.id],
  );

  const handleSelectIntuition = useCallback(
    (optId: string) => {
      setIntuitionChoice(optId);
      if (optId === intuition.correctId) {
        awardStageXpOnce('intuition', 20);
      }
    },
    [awardStageXpOnce, intuition.correctId],
  );

  const handleDiscoverySolved = useCallback(() => {
    setDiscoverySolved(true);
    awardStageXpOnce('discovery', 25);
  }, [awardStageXpOnce]);

  const handleClaimRecall = useCallback(() => {
    setRecallClaimed(true);
    awardStageXpOnce('recall', 15);
  }, [awardStageXpOnce]);

  const earnedXp =
    (intuitionSolved ? 20 : 0) +
    (discoverySolved ? 25 : 0) +
    (recallClaimed ? 15 : 0);

  const maxXp = 60;

  const stages = useMemo<LessonStage[]>(() => {
    const list: LessonStage[] = [
      {
        id: 'visual-intuition',
        labelTh: '1. เห็นภาพที่มา',
        render: () => (
          <div className="brilliant-stage-body">
            <div className="brilliant-stage-tag-row">
              <Badge variant="cobalt" size="sm">
                ขั้นที่ 1 · เห็นภาพเข้าใจที่มาก่อนจำสูตร
              </Badge>
            </div>
            <VisualProofCinema topicId={topic.id} headingLevel="h2" />

            <div className="brilliant-intuition-box" data-testid="brilliant-intuition-check">
              <p className="brilliant-intuition-box__eyebrow">ลองเช็กความเข้าใจสั้นๆ จากภาพ</p>
              <RichMathText as="p" text={intuition.questionTh} className="brilliant-intuition-box__q" />
              <div className="brilliant-intuition-options" role="radiogroup" aria-label="ตัวเลือกเช็กความเข้าใจจากภาพ">
                {intuition.options.map((opt) => {
                  const picked = intuitionChoice === opt.id;
                  const isCorrectOpt = opt.id === intuition.correctId;
                  const stateClass = picked
                    ? isCorrectOpt
                      ? 'is-correct'
                      : 'is-wrong'
                    : '';
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      className={`brilliant-intuition-opt ${stateClass}`}
                      aria-pressed={picked}
                      onClick={() => handleSelectIntuition(opt.id)}
                    >
                      <RichMathText text={opt.labelTh} />
                    </button>
                  );
                })}
              </div>
              {intuitionChoice ? (
                <div
                  className={`brilliant-intuition-feedback ${intuitionSolved ? 'is-correct' : 'is-wrong'}`}
                  role="status"
                >
                  <RichMathText
                    text={intuitionSolved ? intuition.feedbackCorrectTh : intuition.feedbackWrongTh}
                  />
                </div>
              ) : null}
            </div>
          </div>
        ),
      },
      {
        id: 'discovery',
        labelTh: '2. ลองทำดู',
        render: () => (
          <div className="brilliant-stage-body">
            <div className="brilliant-stage-tag-row">
              <Badge variant={discoverySolved ? 'emerald' : 'amber'} size="sm">
                {discoverySolved
                  ? 'เข้าใจแนวคิดจากการทดลองแล้ว'
                  : DISCOVERY_STAGE_LABEL[topic.id]}
              </Badge>
            </div>
            <GuidedMicroChallenge
              topicId={topic.id}
              onSolved={handleDiscoverySolved}
            />
          </div>
        ),
      },
      {
        id: 'active-recall-core',
        labelTh: '3. แก่นและสูตร',
        render: () => (
          <div className="brilliant-stage-body">
            <div className="brilliant-stage-tag-row">
              <Badge variant={recallClaimed ? 'emerald' : 'cobalt'} size="sm">
                {recallClaimed
                  ? 'ทบทวนแก่นเนื้อหาและสูตรครบแล้ว'
                  : 'ขั้นที่ 3 · สรุปแก่นเนื้อหาและสูตรสำคัญ'}
              </Badge>
            </div>
            <h2 className="brilliant-card__heading">แก่นหลักและสูตรสำคัญของหัวข้อนี้</h2>

            {note.formulaCards.length > 0 ? (
              <div className="brilliant-recall-wrap">
                <div className="brilliant-recall-bar">
                  <span className="brilliant-recall-hint">
                    {recallHidden
                      ? 'ลองนึกสูตรจากภาพที่เพิ่งดูก่อน แล้วค่อยกดเปิดดูสูตรเต็ม'
                      : 'ตรวจสูตรเทียบกับที่นึกไว้ แล้วกดยืนยันเพื่อบันทึกความเข้าใจ'}
                  </span>
                  <div className="brilliant-recall-actions">
                    <Button
                      variant="secondary"
                      size="sm"
                      leftIcon={recallHidden ? <Eye size={15} aria-hidden="true" /> : <EyeOff size={15} aria-hidden="true" />}
                      onClick={() => setRecallHidden((h) => !h)}
                    >
                      {recallHidden ? 'เปิดดูสูตรเต็ม' : 'ซ่อนสูตรไว้ทบทวน'}
                    </Button>
                    {!recallHidden && !recallClaimed ? (
                      <Button
                        variant="emerald"
                        size="sm"
                        leftIcon={<CheckCircle2 size={15} aria-hidden="true" />}
                        onClick={handleClaimRecall}
                      >
                        เข้าใจสูตรนี้แล้ว
                      </Button>
                    ) : null}
                  </div>
                </div>

                {recallHidden ? (
                  <div className="brilliant-recall-cards">
                    {note.formulaCards.map((fc) => (
                      <div key={fc.id} className="brilliant-recall-prompt">
                        <span className="brilliant-recall-prompt__badge">ลองนึกก่อนเปิด</span>
                        <p className="brilliant-recall-prompt__title">
                          <RichMathText text={fc.titleTh} />
                        </p>
                        <p className="brilliant-recall-prompt__sub">สูตรนี้เขียนอย่างไร? กด “เปิดดูสูตรเต็ม” เพื่อเช็ก</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="formulas-grid">
                    {note.formulaCards.map((fc) => (
                      <FormulaCard
                        key={fc.id}
                        formula={fc}
                        topicLabelTh={topic.titleTh}
                        isPinned={pinnedFormulaIds.includes(fc.id)}
                        onTogglePin={onToggleFormulaPin}
                        headingLevel="h3"
                      />
                    ))}
                  </div>
                )}
              </div>
            ) : null}

            {note.sections.length > 0 ? (
              <div className="brilliant-concept-drawer">
                <div className="brilliant-concept-tabs" role="tablist" aria-label="หัวข้อย่อยเนื้อหา">
                  {note.sections.map((sec, idx) => (
                    <button
                      key={sec.id}
                      type="button"
                      role="tab"
                      aria-selected={activeConceptIdx === idx}
                      className={`brilliant-concept-tab ${activeConceptIdx === idx ? 'is-active' : ''}`}
                      onClick={() => setActiveConceptIdx(idx)}
                    >
                      <span>ประเด็นที่ {idx + 1}</span>
                    </button>
                  ))}
                </div>
                <div className="brilliant-concept-panel">
                  <h3 className="brilliant-concept-panel__title">
                    <RichMathText text={note.sections[Math.min(activeConceptIdx, note.sections.length - 1)].headingTh} />
                  </h3>
                  {note.sections[Math.min(activeConceptIdx, note.sections.length - 1)].blocks.map((block, idx) =>
                    renderStageBlock(block, idx),
                  )}
                </div>
              </div>
            ) : null}
          </div>
        ),
      },
    ];

    if (note.workedExamples.length > 0) {
      list.push({
        id: 'examples',
        labelTh: '4. ตัวอย่างโจทย์',
        render: () => (
          <div className="brilliant-stage-body">
            <div className="brilliant-stage-tag-row">
              <Badge variant="cobalt" size="sm">
                ขั้นที่ 4 · ค่อยๆ เปิดวิธีทำทีละขั้นแล้วคิดตาม
              </Badge>
            </div>
            <h2 className="brilliant-card__heading">ตัวอย่างโจทย์ ม.4 และวิธีทำทีละขั้น</h2>
            {note.workedExamples.map((ex) => (
              <WorkedExampleStepper key={ex.id} example={ex} />
            ))}
          </div>
        ),
      });
    }

    if (note.conceptChecks.length > 0) {
      list.push({
        id: 'checks',
        labelTh: '5. ลองทำเอง',
        render: () => (
          <div className="brilliant-stage-body">
            <div className="brilliant-stage-tag-row">
              <Badge variant="emerald" size="sm">
                ขั้นที่ 5 · ทดลองทำโจทย์สั้นๆ ด้วยตัวเอง
              </Badge>
            </div>
            <h2 className="brilliant-card__heading">เช็กความเข้าใจก่อนจบบทนี้</h2>
            {note.conceptChecks.map((check) => (
              <ConceptCheckCard key={check.id} check={check} />
            ))}
          </div>
        ),
      });
    }

    list.push({
      id: 'finish',
      labelTh: 'สรุปบท',
      render: () => (
        <div className="brilliant-complete">
          <div className="brilliant-complete__icon" aria-hidden="true">
            <Award size={36} />
          </div>
          <h2 className="brilliant-complete__title">จบบทเรียนหัวข้อนี้แล้ว</h2>
          <p className="brilliant-complete__xp-summary tabular-nums">
            ความก้าวหน้ากิจกรรมในบทนี้: <strong>{earnedXp} / {maxXp} XP</strong>
          </p>
          <p className="brilliant-complete__desc">
            หัวข้อ <strong><RichMathText text={note.titleTh} /></strong> —{' '}
            {earnedXp >= 45
              ? 'ยอดเยี่ยมมาก! คุณเข้าใจทั้งที่มาและวิธีใช้สูตรแล้ว ลองต่อยอดด้วยการฝึกทำโจทย์จริงได้เลย'
              : 'คุณสามารถย้อนกลับไปทบทวนขั้นตอนที่อยากดูซ้ำ หรือไปฝึกทำโจทย์บทนี้ต่อได้ทันที'}
          </p>
          <div className="brilliant-complete__actions">
            {!isCompleted ? (
              <Button
                variant="emerald"
                size="md"
                leftIcon={<CheckCircle2 size={17} aria-hidden="true" />}
                onClick={onToggleComplete}
              >
                บันทึกว่าเรียนจบหัวข้อนี้แล้ว
              </Button>
            ) : (
              <Badge variant="emerald" size="md">
                บันทึกสถานะเรียนจบเรียบร้อยแล้ว
              </Badge>
            )}
            <Link
              to={buildPracticePath({ topic: topic.id, subtopic: note.id })}
              className="btn btn--primary btn--md"
            >
              <ClipboardList size={16} aria-hidden="true" />
              <span>ฝึกทำโจทย์หัวข้อนี้</span>
            </Link>
            {topic.featuredLabId ? (
              <Link to={buildLabPath(topic.featuredLabId)} className="btn btn--secondary btn--md">
                <FlaskConical size={16} aria-hidden="true" />
                <span>เปิดห้องทดลองเต็มจอ</span>
              </Link>
            ) : null}
            {nextNote ? (
              <Link
                to={buildNotePath(topic.id, nextNote.id)}
                className="btn btn--ghost btn--md"
              >
                <span>
                  หัวข้อถัดไป: <RichMathText text={nextNote.titleTh} />
                </span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            ) : null}
          </div>
        </div>
      ),
    });

    return list;
  }, [
    note,
    topic,
    nextNote,
    isCompleted,
    pinnedFormulaIds,
    onToggleComplete,
    onToggleFormulaPin,
    intuition,
    intuitionChoice,
    intuitionSolved,
    discoverySolved,
    recallHidden,
    recallClaimed,
    activeConceptIdx,
    earnedXp,
    handleSelectIntuition,
    handleDiscoverySolved,
    handleClaimRecall,
  ]);

  const safeIdx = Math.min(stageIdx, stages.length - 1);
  const currentStage = stages[safeIdx];

  const isStageCompleted = (id: string): boolean => {
    if (id === 'visual-intuition') return intuitionSolved;
    if (id === 'discovery') return discoverySolved;
    if (id === 'active-recall-core') return recallClaimed;
    return false;
  };

  const goTo = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(stages.length - 1, nextIdx));
    setStageIdx(clamped);
    if (clamped === stages.length - 1 && !isCompleted && earnedXp >= 20) {
      onToggleComplete();
    }
    if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="brilliant-player" data-testid="brilliant-lesson-player">
      {/* Calm Segmented Progress Bar */}
      <div className="brilliant-player__topbar">
        <div className="brilliant-segments" role="tablist" aria-label="ขั้นตอนการเรียนในหัวข้อนี้">
          {stages.map((stage, idx) => {
            const isCurrent = idx === safeIdx;
            const isPassed = isStageCompleted(stage.id);
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={`ขั้นตอนที่ ${idx + 1}: ${stage.labelTh}`}
                title={stage.labelTh}
                className={`brilliant-segment ${isCurrent ? 'is-current' : isPassed ? 'is-passed' : ''}`}
                onClick={() => goTo(idx)}
              />
            );
          })}
        </div>

        <div className="brilliant-player__meta">
          <span className="brilliant-xp tabular-nums" data-testid="brilliant-xp-badge">
            <Sparkles size={14} aria-hidden="true" />
            <span>{earnedXp} / {maxXp} XP</span>
          </span>
          <span className="brilliant-step-count tabular-nums">
            ขั้น {safeIdx + 1} / {stages.length} · {currentStage.labelTh}
          </span>
          <button type="button" className="btn btn--ghost btn--sm" onClick={onExitToReading}>
            อ่านสรุปหน้าเดียว
          </button>
        </div>
      </div>

      {/* Focused Active Stage Canvas */}
      <div className="brilliant-stage-card">{currentStage.render()}</div>

      {/* Clean Bottom Stepper Bar */}
      <div className="brilliant-player__footer">
        <Button
          variant="secondary"
          size="md"
          disabled={safeIdx === 0}
          leftIcon={<ArrowLeft size={16} aria-hidden="true" />}
          onClick={() => goTo(safeIdx - 1)}
        >
          ก่อนหน้า
        </Button>

        <span className="brilliant-footer-label">{currentStage.labelTh}</span>

        {safeIdx < stages.length - 1 ? (
          <Button
            variant="primary"
            size="md"
            data-testid="brilliant-next-stage-btn"
            rightIcon={<ArrowRight size={16} aria-hidden="true" />}
            onClick={() => goTo(safeIdx + 1)}
          >
            {safeIdx === stages.length - 2 ? 'สรุปบทเรียน' : 'ขั้นถัดไป'}
          </Button>
        ) : (
          <Button variant="secondary" size="md" onClick={onExitToReading}>
            ดูชีทสรุปฉบับเต็ม
          </Button>
        )}
      </div>
    </div>
  );
}
