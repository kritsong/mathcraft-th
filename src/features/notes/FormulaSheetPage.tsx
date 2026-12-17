import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Flame, Pin, Printer } from 'lucide-react';
import type { TopicId } from '../../types';
import { Button } from '../../components/ui/Button';
import { Callout } from '../../components/ui/Callout';
import { EmptyState } from '../../components/ui/EmptyState';
import { FormulaCard } from '../../components/math/FormulaCard';
import { MathFormula } from '../../components/math/MathFormula';
import { ALL_FORMULAS, TOPICS, getTopicById } from '../../data/curriculum';
import { useProgress } from '../../storage';
import './notes.css';

type FormulaTab = 'all' | 'pinned' | 'cram7';

/**
 * Curated Top 10 Must-Know ม.4 Formulas across all 6 chapters
 * for quick pre-exam review.
 */
export const CRAM7_HIGH_ROI_FORMULA_IDS: readonly string[] = [
  'sets-inclusion-exclusion-3',
  'logic-connectives-key',
  'logic-implication-equiv',
  'real-remainder-factor',
  'real-abs-inequality',
  'quad-vertex-formula',
  'quad-discriminant-vieta',
  'explog-log-laws',
  'explog-inequality-rules',
  'conics-ellipse-hyperbola',
] as const;

const CRAM7_ID_SET = new Set<string>(CRAM7_HIGH_ROI_FORMULA_IDS);

/**
 * Printable ม.4 Formula Reference Sheet (`/formulas`) + Pre-Exam Must-Know Tab.
 */
export function FormulaSheetPage() {
  const [searchParams] = useSearchParams();
  const { store, toggleFormulaPin } = useProgress();

  const rawTab = searchParams.get('tab');
  const initialTab: FormulaTab =
    rawTab === 'pinned' ? 'pinned' : rawTab === 'cram7' ? 'cram7' : 'all';
  const rawTopic = searchParams.get('topic') ?? 'all';
  const initialTopic: TopicId | 'all' = TOPICS.some((t) => t.id === rawTopic)
    ? (rawTopic as TopicId)
    : 'all';

  const [activeTab, setActiveTab] = useState<FormulaTab>(initialTab);
  const [selectedTopic, setSelectedTopic] = useState<TopicId | 'all'>(initialTopic);

  const pinnedSet = useMemo(() => new Set(store.pinnedFormulaIds), [store.pinnedFormulaIds]);

  const filteredFormulas = useMemo(() => {
    return ALL_FORMULAS.filter((fc) => {
      if (activeTab === 'pinned' && !pinnedSet.has(fc.id)) return false;
      if (activeTab === 'cram7' && !CRAM7_ID_SET.has(fc.id)) return false;
      if (selectedTopic !== 'all' && fc.topicId !== selectedTopic) return false;
      return true;
    });
  }, [activeTab, pinnedSet, selectedTopic]);

  const sectionHeadingTh =
    activeTab === 'pinned'
      ? `สูตรที่ปักหมุดไว้ (${filteredFormulas.length} สูตร)`
      : activeTab === 'cram7'
        ? selectedTopic === 'all'
          ? `สรุปสูตรห้ามพลาดก่อนสอบ ม.4 ครบ 6 บท (${filteredFormulas.length} สูตร)`
          : `สูตรห้ามพลาด · ${getTopicById(selectedTopic)?.titleTh ?? ''} (${filteredFormulas.length} สูตร)`
        : selectedTopic === 'all'
          ? `สูตรสำคัญ ม.4 ครบทั้ง 6 บท (${filteredFormulas.length} สูตร)`
          : `สูตรประจำบท: ${getTopicById(selectedTopic)?.titleTh ?? ''} (${filteredFormulas.length} สูตร)`;

  return (
    <div data-testid="formulas-page">
      <header className="page-header">
        <p className="page-eyebrow">รวมสูตรคณิตศาสตร์ ม.4 · หลักสูตร สสวท. 2560 · พร้อมโหมดพิมพ์</p>
        <h1 data-testid="page-heading">รวมสูตรคณิตศาสตร์ ม.4</h1>
        <p className="page-lead">
          รวมสูตรสำคัญ นิยาม และเงื่อนไขที่ห้ามลืมครบทั้งเทอม 1 และเทอม 2
          ปักหมุดสูตรที่ต้องทวนบ่อย สลับดูสูตรห้ามพลาดก่อนสอบ หรือพิมพ์เป็นชีทสรุปได้ทันที
        </p>
      </header>

      <div className="formulas-toolbar">
        <div className="formulas-toolbar__left">
          <div className="formulas-tabs" role="tablist" aria-label="มุมมองรวมสูตร ม.4">
            <button
              type="button"
              role="tab"
              className="formulas-tab-btn"
              data-testid="formulas-tab-all"
              aria-selected={activeTab === 'all'}
              onClick={() => setActiveTab('all')}
            >
              ทั้งหมด ({ALL_FORMULAS.length})
            </button>
            <button
              type="button"
              role="tab"
              className="formulas-tab-btn"
              data-testid="formulas-tab-pinned"
              aria-selected={activeTab === 'pinned'}
              onClick={() => setActiveTab('pinned')}
            >
              สูตรที่ปักหมุด ({store.pinnedFormulaIds.length})
            </button>
            <button
              type="button"
              role="tab"
              className="formulas-tab-btn formulas-tab-btn--cram"
              data-testid="formulas-tab-cram7"
              aria-selected={activeTab === 'cram7'}
              onClick={() => setActiveTab('cram7')}
            >
              <Flame size={14} aria-hidden="true" />
              <span>10 สูตรห้ามพลาดก่อนสอบ ม.4</span>
            </button>
          </div>

          <label style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <span className="track-picker__label">กรองตามบทเรียน</span>
            <select
              className="formulas-select"
              aria-label="กรองสูตรตามบทเรียน"
              value={selectedTopic}
              onChange={(e) => setSelectedTopic(e.target.value as TopicId | 'all')}
            >
              <option value="all">ทุกบทเรียน (ทั้งหมด)</option>
              {TOPICS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.titleTh}
                </option>
              ))}
            </select>
          </label>
        </div>

        <Button
          variant="secondary"
          size="sm"
          leftIcon={<Printer size={15} aria-hidden="true" />}
          onClick={() => window.print()}
        >
          พิมพ์ชีทสรุปสูตร
        </Button>
      </div>

      {activeTab === 'cram7' ? (
        <Callout
          variant="tip"
          title="แนวทางทบทวน 10 สูตรหลักก่อนสอบ ม.4"
          className="formulas-cram-callout"
          data-testid="formulas-cram7-callout"
        >
          <ul className="formulas-cram-rules">
            <li>
              <strong>ทวนเงื่อนไขประกอบสูตรเสมอ:</strong> เช่น เงื่อนไขฐานลอการิทึม{' '}
              <MathFormula latex="a > 0,\; a \neq 1" />, หลังลอก <MathFormula latex="x > 0" />,
              และจุดวิกฤตตัวส่วนของอสมการต้องเป็นวงกลมโปร่ง
            </li>
            <li>
              <strong>ลองเขียนจากความจำวันละ 10 นาที:</strong> ปิดหน้าจอแล้วลองเขียน 10 สูตรนี้ครบทั้ง 6 บท
              หากสูตรไหนติดขัดให้กด “ปักหมุด” เพื่อกลับมาทบทวนซ้ำ
            </li>
            <li>
              <strong>จับคู่สูตรกับภาพที่มา:</strong> ถ้าลืมสูตรให้ย้อนนึกภาพแผนภาพเวนน์ เส้นจำนวน หรือการสะท้อนกราฟข้ามแกน{' '}
              <MathFormula latex="y = x" /> จะจำได้แม่นและไม่สับสนเครื่องหมาย
            </li>
          </ul>
        </Callout>
      ) : null}

      <section aria-labelledby="formulas-list-heading">
        <h2 id="formulas-list-heading" className="editorial-section__title" style={{ marginBottom: 'var(--space-4)' }}>
          {sectionHeadingTh}
        </h2>

        {filteredFormulas.length === 0 ? (
          <EmptyState
            icon={<Pin size={24} strokeWidth={1.85} />}
            title={
              activeTab === 'pinned'
                ? 'ยังไม่มีสูตรที่ปักหมุดไว้'
                : 'ไม่พบสูตรที่ตรงกับตัวกรองที่เลือก'
            }
            description={
              activeTab === 'pinned'
                ? 'กดปุ่ม "ปักหมุด" บนการ์ดสูตรที่คุณต้องการเน้นทบทวน เพื่อรวมไว้ในแท็บนี้'
                : 'ลองเปลี่ยนตัวกรองบทเรียนกลับเป็น "ทั้งหมด"'
            }
            action={
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setActiveTab('all');
                  setSelectedTopic('all');
                }}
              >
                ดูสูตรทั้งหมด
              </Button>
            }
          />
        ) : (
          <div className="formulas-grid">
            {filteredFormulas.map((fc) => (
              <FormulaCard
                key={fc.id}
                formula={fc}
                topicLabelTh={getTopicById(fc.topicId)?.titleTh}
                isPinned={pinnedSet.has(fc.id)}
                onTogglePin={toggleFormulaPin}
                headingLevel="h3"
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
