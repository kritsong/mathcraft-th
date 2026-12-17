import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, FlaskConical } from 'lucide-react';
import { buildLabPath, buildNotePath, buildPracticePath } from '../../app/routes';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { RichMathText } from '../../components/math/RichMathText';
import {
  ALL_NOTES,
  STRANDS,
  getExamTrackById,
  getNotesByTopic,
  getTopicsForTrack,
  matchesExamTrack,
} from '../../data/curriculum';
import { useProgress } from '../../storage';
import './curriculum.css';

/**
 * ม.4 Curriculum & Lessons Overview (`/notes`).
 * Lists all active-semester chapters and subtopics with live completion indicators.
 */
export function TopicOverviewPage() {
  const { store } = useProgress();
  const activeTrack = getExamTrackById(store.activeTrack);
  const completedSet = useMemo(() => new Set(store.completedSubtopics), [store.completedSubtopics]);

  const visibleTopics = useMemo(
    () => getTopicsForTrack(store.activeTrack),
    [store.activeTrack],
  );

  const visibleNotes = useMemo(
    () => ALL_NOTES.filter((n) => matchesExamTrack(n.examTrack, store.activeTrack)),
    [store.activeTrack],
  );

  const completedCount = visibleNotes.filter((n) => completedSet.has(n.id)).length;

  const visibleStrands = useMemo(() => {
    const ids = new Set(visibleTopics.map((t) => t.id));
    return STRANDS.filter((s) => s.topicIds.some((tid) => ids.has(tid))).sort(
      (a, b) => a.order - b.order,
    );
  }, [visibleTopics]);

  return (
    <div data-testid="notes-overview-page">
      <header className="page-header">
        <p className="page-eyebrow">
          หลักสูตร สสวท. พ.ศ. 2560 · {activeTrack.shortTitleTh}
        </p>
        <h1 data-testid="page-heading">บทเรียนคณิตศาสตร์ ม.4 ({visibleTopics.length} บท)</h1>
        <p className="page-lead">
          เลือกเรียนทีละหัวข้อพร้อมภาพเคลื่อนไหวอธิบายที่มา กิจกรรมทดลองด้วยตัวเอง
          ตัวอย่างโจทย์ทีละขั้น และห้องทดลองกราฟในหน้าเดียว
        </p>
      </header>

      <div className="curriculum-track-banner">
        <div className="curriculum-track-banner__info">
          <p className="curriculum-track-banner__title">
            ความก้าวหน้าใน{activeTrack.shortTitleTh}
          </p>
          <p className="curriculum-track-banner__meta">
            เรียนจบแล้ว {completedCount}/{visibleNotes.length} หัวข้อย่อย
          </p>
        </div>
        <div style={{ minWidth: '220px', flex: '1 1 220px', maxWidth: '340px' }}>
          <ProgressBar
            value={completedCount}
            max={visibleNotes.length}
            label="ความคืบหน้าทั้งหมด"
          />
        </div>
      </div>

      {visibleStrands.map((strand) => {
        const strandTopics = visibleTopics
          .filter((t) => t.strandId === strand.id)
          .sort((a, b) => a.order - b.order);

        return (
          <section key={strand.id} className="strand-section" aria-labelledby={`strand-${strand.id}`}>
            <div className="strand-section__header">
              <h2 id={`strand-${strand.id}`} className="strand-section__title">
                {strand.titleTh}
              </h2>
              <span className="strand-section__weight">{strand.aLevelMath1WeightTh}</span>
            </div>

            <div className="editorial-stack">
              {strandTopics.map((topic) => {
                const notes = getNotesByTopic(topic.id);
                const doneInTopic = notes.filter((n) => completedSet.has(n.id)).length;

                return (
                  <Card key={topic.id} as="article" variant="surface" padding="md">
                    <div className="chapter-card__meta">
                      <Badge variant="cobalt" size="sm">
                        บทที่ {topic.order} · {topic.gradeLevel}
                      </Badge>
                      <Badge variant={doneInTopic === notes.length ? 'emerald' : 'neutral'} size="sm">
                        {doneInTopic}/{notes.length} หัวข้อ
                      </Badge>
                      <span className="strand-section__weight">{topic.aLevelWeightText}</span>
                    </div>

                    <h3 className="chapter-card__title">{topic.titleTh}</h3>
                    <RichMathText as="p" text={topic.descriptionTh} className="chapter-card__desc" />

                    <ul className="overview-subtopic-list">
                      {notes.map((note) => {
                        const isDone = completedSet.has(note.id);
                        return (
                          <li key={note.id}>
                            <Link
                              to={buildNotePath(topic.id, note.id)}
                              className="overview-subtopic-item"
                            >
                              <span className="overview-subtopic-item__title">
                                {topic.order}.{note.order} <RichMathText text={note.titleTh} />
                              </span>
                              <span className="overview-subtopic-item__meta">
                                {isDone ? (
                                  <Badge variant="emerald" size="sm">
                                    <CheckCircle2 size={13} aria-hidden="true" />
                                    <span>เรียนจบแล้ว</span>
                                  </Badge>
                                ) : null}
                                <span>
                                  <Clock size={13} aria-hidden="true" /> {note.readTimeMin} นาที
                                </span>
                              </span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>

                    <div className="chapter-card__links">
                      {topic.featuredLabId ? (
                        <Link
                          to={buildLabPath(topic.featuredLabId)}
                          className="btn btn--secondary btn--sm"
                        >
                          <FlaskConical size={14} aria-hidden="true" />
                          <span>เปิดห้องทดลองบทนี้</span>
                        </Link>
                      ) : null}
                      <Link
                        to={buildPracticePath({ topic: topic.id })}
                        className="btn btn--ghost btn--sm"
                      >
                        ฝึกทำโจทย์บท{topic.titleTh}
                      </Link>
                    </div>
                  </Card>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
