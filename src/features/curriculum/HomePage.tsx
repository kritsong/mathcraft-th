import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Compass,
  FlaskConical,
  Sigma,
} from 'lucide-react';
import {
  ROUTES,
  buildLabPath,
  buildNotePath,
  buildPracticePath,
} from '../../app/routes';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { RichMathText } from '../../components/math/RichMathText';
import {
  ALL_FLASHCARDS,
  ALL_NOTES,
  ALL_QUESTIONS,
  STRANDS,
  getExamTrackById,
  getNotesByTopic,
  getTopicsForTrack,
  matchesExamTrack,
} from '../../data/curriculum';
import { computeTopicMastery } from '../../engine';
import { useProgress } from '../../storage';
import { DailyChallengeCard } from '../growth/DailyChallengeCard';
import { HeroInteractiveHook } from './HeroInteractiveHook';
import './curriculum.css';
import '../growth/growth.css';

const MASTERY_BADGE_VARIANT: Record<'green' | 'amber' | 'red' | 'unrated', 'emerald' | 'amber' | 'crimson' | 'neutral'> = {
  green: 'emerald',
  amber: 'amber',
  red: 'crimson',
  unrated: 'neutral',
};

/**
 * Focused Grade 10 (ม.4) Home & Curriculum Roadmap (`/`).
 * Clean editorial hierarchy: Calm Hero + interactive warm-up -> ม.4 Term 1 & Term 2 roadmap -> Daily M.4 warm-up.
 */
export function HomePage() {
  const { store, setActiveTrack } = useProgress();
  const activeTrack = getExamTrackById(store.activeTrack);

  const visibleTopics = useMemo(
    () => getTopicsForTrack(store.activeTrack),
    [store.activeTrack],
  );

  const visibleNotes = useMemo(
    () => ALL_NOTES.filter((note) => matchesExamTrack(note.examTrack, store.activeTrack)),
    [store.activeTrack],
  );

  const visibleQuestions = useMemo(
    () => ALL_QUESTIONS.filter((q) => matchesExamTrack(q.examTrack, store.activeTrack)),
    [store.activeTrack],
  );

  const visibleFlashcards = useMemo(
    () => ALL_FLASHCARDS.filter((c) => matchesExamTrack(c.examTrack, store.activeTrack)),
    [store.activeTrack],
  );

  const completedSet = useMemo(() => new Set(store.completedSubtopics), [store.completedSubtopics]);
  const completedInTrack = visibleNotes.filter((n) => completedSet.has(n.id)).length;
  const attemptedInTrack = visibleQuestions.filter(
    (q) =>
      store.questionAttempts[q.id] &&
      store.questionAttempts[q.id].lastStatus !== 'revealed_only',
  ).length;
  const activeMistakes = Object.values(store.mistakeNotebook).filter((m) => !m.resolved).length;

  const visibleStrands = useMemo(() => {
    const topicIds = new Set(visibleTopics.map((t) => t.id));
    return STRANDS.filter((s) => s.topicIds.some((tid) => topicIds.has(tid))).sort(
      (a, b) => a.order - b.order,
    );
  }, [visibleTopics]);

  const firstLessonTopic = visibleTopics[0];
  const firstLessonNotes = firstLessonTopic ? getNotesByTopic(firstLessonTopic.id) : [];
  const firstLessonUrl =
    firstLessonTopic && firstLessonNotes[0]
      ? buildNotePath(firstLessonTopic.id, firstLessonNotes[0].id)
      : ROUTES.NOTES;

  return (
    <div data-testid="home-page">
      <header className="flagship-hero">
        <div className="flagship-hero__grid">
          <div className="flagship-hero__copy">
            <p className="flagship-hero__eyebrow">
              {activeTrack.curriculumBasisTh}
            </p>
            <h1 data-testid="page-heading" className="flagship-hero__title">
              เข้าใจคณิตศาสตร์ ม.4 แบบเห็นภาพ ไม่ต้องท่องจำสูตรลอยๆ
            </h1>
            <p className="flagship-hero__lead">
              ครบทั้ง 6 บท ม.4 เทอม 1 และเทอม 2 — เรียนรู้ผ่านภาพเคลื่อนไหวอธิบายที่มา
              ทดลองลากกราฟด้วยตัวเอง แล้วต่อยอดด้วยแบบฝึกหัดและเฉลยละเอียดทีละขั้น
            </p>

            <div className="flagship-hero__actions">
              <Link
                to={firstLessonUrl}
                className="btn btn--primary btn--md flagship-hero__cta-primary"
                data-testid="home-start-lesson-cta"
              >
                <BookOpen size={16} strokeWidth={2} aria-hidden="true" />
                <span>
                  เริ่มเรียนบทที่ {firstLessonTopic?.order ?? 1}: {firstLessonTopic?.titleTh ?? 'เซต'}
                </span>
              </Link>
              <Link to={ROUTES.DIAGNOSTIC} className="btn btn--md flagship-hero__cta-secondary">
                <Compass size={16} strokeWidth={2} aria-hidden="true" />
                <span>วัดพื้นฐาน ม.4 (3 นาที)</span>
              </Link>
              <Link to={ROUTES.LABS} className="btn btn--md flagship-hero__cta-ghost">
                <FlaskConical size={16} strokeWidth={2} aria-hidden="true" />
                <span>ห้องทดลอง 6 บท</span>
              </Link>
            </div>
          </div>

          <HeroInteractiveHook />
        </div>
      </header>

      <section className="curriculum-stats-row" aria-label="สรุปความก้าวหน้าคณิตศาสตร์ ม.4">
        <div className="curriculum-stat-card">
          <span className="curriculum-stat-card__label">บทเรียนที่เรียนจบแล้ว</span>
          <span className="curriculum-stat-card__value tabular-nums">
            {completedInTrack} / {visibleNotes.length} หัวข้อ
          </span>
        </div>
        <div className="curriculum-stat-card">
          <span className="curriculum-stat-card__label">โจทย์ที่ฝึกแล้ว</span>
          <span className="curriculum-stat-card__value tabular-nums">
            {attemptedInTrack} / {visibleQuestions.length} ข้อ
          </span>
        </div>
        <div className="curriculum-stat-card">
          <span className="curriculum-stat-card__label">แฟลชการ์ดจำสูตร</span>
          <span className="curriculum-stat-card__value tabular-nums">{visibleFlashcards.length} การ์ด</span>
        </div>
        <div className="curriculum-stat-card">
          <span className="curriculum-stat-card__label">ข้อที่รอทบทวน</span>
          <span className="curriculum-stat-card__value tabular-nums">{activeMistakes} ข้อ</span>
        </div>
      </section>

      <section className="editorial-section" aria-labelledby="home-curriculum-heading">
        <div className="editorial-section__header">
          <div>
            <h2 id="home-curriculum-heading" className="editorial-section__title">
              แผนผังบทเรียนคณิตศาสตร์ ม.4 ({visibleTopics.length} บท)
            </h2>
          </div>

          <div className="home-term-pills" role="group" aria-label="กรองตามภาคเรียน ม.4">
            <button
              type="button"
              className={`home-term-pill${store.activeTrack === 'm4-all' ? ' is-active' : ''}`}
              aria-pressed={store.activeTrack === 'm4-all'}
              onClick={() => setActiveTrack('m4-all')}
            >
              ทั้งปี (6 บท)
            </button>
            <button
              type="button"
              className={`home-term-pill${store.activeTrack === 'm4-term1' ? ' is-active' : ''}`}
              aria-pressed={store.activeTrack === 'm4-term1'}
              onClick={() => setActiveTrack('m4-term1')}
            >
              เทอม 1 (3 บท)
            </button>
            <button
              type="button"
              className={`home-term-pill${store.activeTrack === 'm4-term2' ? ' is-active' : ''}`}
              aria-pressed={store.activeTrack === 'm4-term2'}
              onClick={() => setActiveTrack('m4-term2')}
            >
              เทอม 2 (3 บท)
            </button>
          </div>
        </div>

        {visibleStrands.map((strand) => {
          const strandTopics = visibleTopics
            .filter((t) => t.strandId === strand.id)
            .sort((a, b) => a.order - b.order);

          return (
            <div key={strand.id} className="strand-section">
              <div className="strand-section__header">
                <h3 className="strand-section__title">{strand.titleTh}</h3>
                <span className="strand-section__weight">{strand.aLevelMath1WeightTh}</span>
              </div>

              <div className="editorial-grid">
                {strandTopics.map((topic) => {
                  const notes = getNotesByTopic(topic.id);
                  const doneCount = notes.filter((n) => completedSet.has(n.id)).length;
                  const mastery = computeTopicMastery(
                    topic.id,
                    [...ALL_QUESTIONS],
                    store.questionAttempts,
                  );

                  return (
                    <Card
                      key={topic.id}
                      as="article"
                      variant="surface"
                      padding="md"
                      className="chapter-card"
                    >
                      <div className="chapter-card__main">
                        <div className="chapter-card__meta">
                          <Badge variant="cobalt" size="sm">
                            บทที่ {topic.order} · {topic.gradeLevel}
                          </Badge>
                          <Badge variant={MASTERY_BADGE_VARIANT[mastery.status]} size="sm">
                            {mastery.statusLabelTh}
                          </Badge>
                        </div>

                        <h4 className="chapter-card__title">{topic.titleTh}</h4>
                        <RichMathText
                          as="p"
                          text={topic.descriptionTh}
                          className="chapter-card__desc"
                        />

                        <ul className="chapter-card__sublist" aria-label={`หัวข้อย่อยบท${topic.titleTh}`}>
                          {notes.map((n) => (
                            <li key={n.id}>
                              <Link
                                to={buildNotePath(topic.id, n.id)}
                                className={`chapter-card__sublink${completedSet.has(n.id) ? ' is-done' : ''}`}
                              >
                                <span>
                                  {topic.order}.{n.order} <RichMathText text={n.titleTh} />
                                </span>
                                <ArrowRight size={13} aria-hidden="true" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="chapter-card__footer">
                        <ProgressBar
                          value={doneCount}
                          max={notes.length}
                          label={`เรียนแล้ว ${doneCount}/${notes.length} หัวข้อ`}
                          showPercentage={false}
                        />

                        <div className="chapter-card__links">
                          {notes[0] ? (
                            <Link
                              to={buildNotePath(topic.id, notes[0].id)}
                              className="btn btn--primary btn--sm"
                            >
                              เข้าเรียน
                            </Link>
                          ) : null}
                          {topic.featuredLabId ? (
                            <Link
                              to={buildLabPath(topic.featuredLabId)}
                              className="btn btn--secondary btn--sm"
                            >
                              ทดลองกราฟ
                            </Link>
                          ) : null}
                          <Link
                            to={buildPracticePath({ topic: topic.id })}
                            className="btn btn--ghost btn--sm"
                          >
                            ฝึกโจทย์
                          </Link>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          );
        })}
      </section>

      <DailyChallengeCard />

      <section className="editorial-section" aria-labelledby="home-tools-heading">
        <div className="editorial-section__header">
          <h2 id="home-tools-heading" className="editorial-section__title">
            เครื่องมือช่วยทบทวนก่อนสอบ ม.4
          </h2>
          <Link to={ROUTES.FORMULAS} className="btn btn--secondary btn--sm">
            <Sigma size={15} strokeWidth={2} aria-hidden="true" />
            <span>ดูรวมสูตร ม.4</span>
          </Link>
        </div>

        <div className="editorial-grid">
          <Link
            to={ROUTES.PRACTICE}
            className="card card--surface card--pad-md card--interactive study-step-card"
          >
            <h3 className="study-step-card__title">คลังโจทย์แยกบทและเฉลยละเอียด</h3>
            <p className="study-step-card__desc">
              ฝึกโจทย์ ม.4 ครบทั้ง {visibleQuestions.length} ข้อ พร้อมคำใบ้ทีละขั้น เฉลยละเอียด และจุดระวังในห้องสอบ
            </p>
          </Link>

          <Link
            to={ROUTES.MOCK}
            className="card card--surface card--pad-md card--interactive study-step-card"
          >
            <h3 className="study-step-card__title">จำลองสอบกลางภาคและปลายภาค</h3>
            <p className="study-step-card__desc">
              จับเวลาทำข้อสอบจริงแยกเทอม 1 เทอม 2 หรือรวมทั้งปี พร้อมสรุปจุดที่ควรทบทวนทันทีหลังส่งคำตอบ
            </p>
          </Link>

          <Link
            to={ROUTES.FLASHCARDS}
            className="card card--surface card--pad-md card--interactive study-step-card"
          >
            <h3 className="study-step-card__title">แฟลชการ์ดทวนนิยามและสูตร</h3>
            <p className="study-step-card__desc">
              ทบทวนสูตรและสมบัติสำคัญ ม.4 ทั้ง {visibleFlashcards.length} การ์ดแบบพลิกทวนความจำก่อนเข้าห้องสอบ
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}
