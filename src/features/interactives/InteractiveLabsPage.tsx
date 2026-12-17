import { useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Film, FlaskConical, PenTool } from 'lucide-react';
import type { LabId, TopicId } from '../../types';
import { ROUTES, buildLabPath, buildPracticePath } from '../../app/routes';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { EmptyState } from '../../components/ui/EmptyState';
import { VisualProofCinema } from '../notes/VisualProofCinema';
import { LAB_CATALOG, getLabComponent, getLabDefinition, isLabId } from './InteractiveRegistry';
import './interactives.css';

type GalleryTrackFilter = 'all' | 'term1' | 'term2';

const PROOF_CHAPTER_OPTIONS: ReadonlyArray<{ topicId: TopicId; labelTh: string }> = [
  { topicId: 'sets', labelTh: 'เซตและแผนภาพเวนน์' },
  { topicId: 'logic', labelTh: 'ตรรกศาสตร์ (p → q)' },
  { topicId: 'real-numbers', labelTh: 'ค่าสัมบูรณ์ |x − a|' },
  { topicId: 'functions-quadratic', labelTh: 'กำลังสองสมบูรณ์' },
  { topicId: 'exp-log', labelTh: 'เงาสะท้อน aˣ & log' },
  { topicId: 'conics', labelTh: 'เชือกโฟกัสวงรี' },
];

/** Clean geometric mini-SVG preview thumbnails for all 6 ม.4 Gallery cards. */
function LabMiniPreview({ labId }: { labId: LabId }) {
  switch (labId) {
    case 'lab-sets':
      return (
        <svg viewBox="0 0 200 96" aria-hidden="true">
          <rect
            x="10"
            y="8"
            width="180"
            height="80"
            rx="4"
            fill="var(--bg-surface)"
            stroke="var(--border-strong)"
            strokeWidth="1.2"
          />
          <circle cx="80" cy="48" r="28" fill="var(--graph-curve-1)" fillOpacity="0.18" stroke="var(--ink-primary)" strokeWidth="1.6" />
          <circle cx="120" cy="48" r="28" fill="var(--graph-curve-4)" fillOpacity="0.22" stroke="var(--ink-primary)" strokeWidth="1.6" />
        </svg>
      );
    case 'lab-logic':
      return (
        <svg viewBox="0 0 200 96" aria-hidden="true">
          <rect x="18" y="20" width="42" height="22" rx="6" fill="var(--accent-cobalt-soft)" stroke="var(--accent-cobalt)" strokeWidth="1.4" />
          <text x="39" y="35" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent-cobalt)">p = T</text>
          <rect x="18" y="54" width="42" height="22" rx="6" fill="var(--semantic-crimson-bg)" stroke="var(--semantic-crimson)" strokeWidth="1.4" />
          <text x="39" y="69" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--semantic-crimson)">q = F</text>
          <line x1="60" y1="31" x2="94" y2="48" stroke="var(--ink-secondary)" strokeWidth="1.6" />
          <line x1="60" y1="65" x2="94" y2="48" stroke="var(--ink-secondary)" strokeWidth="1.6" />
          <rect x="94" y="34" width="38" height="28" rx="7" fill="var(--bg-surface)" stroke="var(--ink-primary)" strokeWidth="1.6" />
          <text x="113" y="52" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ink-primary)">→</text>
          <line x1="132" y1="48" x2="152" y2="48" stroke="var(--ink-secondary)" strokeWidth="1.6" />
          <circle cx="166" cy="48" r="14" fill="var(--semantic-crimson-bg)" stroke="var(--semantic-crimson)" strokeWidth="1.8" />
          <text x="166" y="52" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--semantic-crimson)">F</text>
        </svg>
      );
    case 'lab-real-numbers':
      return (
        <svg viewBox="0 0 200 96" aria-hidden="true">
          <line x1="18" y1="56" x2="182" y2="56" stroke="var(--graph-axis)" strokeWidth="1.6" />
          <line x1="56" y1="56" x2="144" y2="56" stroke="var(--accent-cobalt)" strokeWidth="4.5" />
          <path d="M 18 56 Q 37 30 56 56" fill="none" stroke="var(--semantic-crimson)" strokeWidth="1.6" strokeDasharray="3 3" />
          <path d="M 56 56 Q 100 22 144 56" fill="none" stroke="var(--semantic-emerald)" strokeWidth="2" />
          <path d="M 144 56 Q 163 30 182 56" fill="none" stroke="var(--semantic-crimson)" strokeWidth="1.6" strokeDasharray="3 3" />
          <circle cx="56" cy="56" r="5" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="2.2" />
          <circle cx="144" cy="56" r="5" fill="var(--accent-cobalt)" />
          <text x="100" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--semantic-emerald)">+</text>
          <text x="56" y="75" textAnchor="middle" fontSize="10" fill="var(--ink-secondary)">-1</text>
          <text x="144" y="75" textAnchor="middle" fontSize="10" fill="var(--ink-secondary)">5</text>
        </svg>
      );
    case 'lab-quadratic':
      return (
        <svg viewBox="0 0 200 96" aria-hidden="true">
          <line x1="16" y1="74" x2="184" y2="74" stroke="var(--graph-axis)" strokeWidth="1.2" />
          <line x1="100" y1="10" x2="100" y2="86" stroke="var(--graph-axis)" strokeWidth="1.2" />
          <line x1="112" y1="12" x2="112" y2="84" stroke="var(--graph-axis)" strokeWidth="1.2" strokeDasharray="4 3" />
          <path d="M 48 16 Q 112 106 176 16" fill="none" stroke="var(--graph-curve-1)" strokeWidth="2.4" />
          <circle cx="112" cy="61" r="4.5" fill="var(--accent-cobalt)" stroke="var(--bg-surface)" strokeWidth="1.5" />
        </svg>
      );
    case 'lab-exp-log':
      return (
        <svg viewBox="0 0 200 96" aria-hidden="true">
          <line x1="20" y1="68" x2="180" y2="68" stroke="var(--graph-axis)" strokeWidth="1.2" />
          <line x1="64" y1="10" x2="64" y2="86" stroke="var(--graph-axis)" strokeWidth="1.2" />
          <line x1="36" y1="84" x2="144" y2="12" stroke="var(--accent-gold)" strokeWidth="1.3" strokeDasharray="4 3" />
          <path d="M 24 65 Q 72 64 106 14" fill="none" stroke="var(--graph-curve-1)" strokeWidth="2.3" />
          <path d="M 70 84 Q 78 52 172 30" fill="none" stroke="var(--semantic-emerald)" strokeWidth="2.3" />
          <circle cx="64" cy="54" r="3.5" fill="var(--graph-curve-1)" />
          <circle cx="84" cy="68" r="3.5" fill="var(--semantic-emerald)" />
        </svg>
      );
    case 'lab-conics':
      return (
        <svg viewBox="0 0 200 96" aria-hidden="true">
          <line x1="16" y1="48" x2="184" y2="48" stroke="var(--graph-axis)" strokeWidth="1.2" />
          <line x1="100" y1="10" x2="100" y2="86" stroke="var(--graph-axis)" strokeWidth="1.2" />
          <ellipse cx="100" cy="48" rx="64" ry="30" fill="none" stroke="var(--graph-curve-1)" strokeWidth="2.3" />
          <line x1="56" y1="48" x2="136" y2="23" stroke="var(--graph-curve-3)" strokeWidth="1.4" strokeDasharray="4 3" />
          <line x1="144" y1="48" x2="136" y2="23" stroke="var(--graph-curve-3)" strokeWidth="1.4" strokeDasharray="4 3" />
          <circle cx="56" cy="48" r="3.5" fill="var(--graph-curve-3)" />
          <circle cx="144" cy="48" r="3.5" fill="var(--graph-curve-3)" />
        </svg>
      );
  }
}

/**
 * Interactive Math Labs Gallery (`/labs`) and Focused Lab Detail View (`/labs/:labId`) for ม.4.
 */
export function InteractiveLabsPage() {
  const { labId } = useParams<{ labId?: string }>();
  const [searchParams] = useSearchParams();
  const [trackFilter, setTrackFilter] = useState<GalleryTrackFilter>('all');
  const [proofTopic, setProofTopic] = useState<TopicId>('sets');

  if (labId !== undefined) {
    if (!isLabId(labId)) {
      return (
        <div className="labs-page" data-testid="lab-not-found">
          <header className="page-header">
            <span className="page-eyebrow">ห้องทดลองกราฟ ม.4</span>
            <h1 data-testid="page-heading">ไม่พบห้องทดลองที่ระบุ</h1>
          </header>

          <EmptyState
            icon={<FlaskConical size={26} strokeWidth={1.8} />}
            title="ไม่มีห้องทดลองคณิตศาสตร์ที่ตรงกับลิงก์นี้"
            description="คุณอาจพิมพ์ชื่อเส้นทางผิด หรือเลือกเปิดห้องทดลอง ม.4 ทั้ง 6 บทได้จากหน้ารวมห้องทดลอง"
            action={
              <Link to={ROUTES.LABS} className="btn btn--primary btn--md">
                กลับไปดูห้องทดลองทั้ง 6 บท
              </Link>
            }
          />
        </div>
      );
    }

    const definition = getLabDefinition(labId)!;
    const LabComponent = getLabComponent(labId);
    const presetParam = searchParams.get('preset') ?? undefined;

    return (
      <div className="labs-page labs-page--detail" data-testid="lab-detail-page">
        <div className="labs-detail-top">
          <div className="labs-detail-nav">
            <Link to={ROUTES.LABS} className="labs-back-link" data-testid="lab-back-to-gallery">
              <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
              <span>ห้องทดลองทั้งหมด</span>
            </Link>

            <h1 data-testid="page-heading" className="labs-detail-title">
              {definition.titleTh}
            </h1>

            <Link
              to={buildPracticePath({ topic: definition.topicId })}
              className="btn btn--secondary btn--sm"
            >
              <PenTool size={15} strokeWidth={2} aria-hidden="true" />
              <span>ฝึกทำโจทย์บทนี้</span>
            </Link>
          </div>

          <nav className="labs-switcher" aria-label="สลับห้องทดลองอื่น">
            {LAB_CATALOG.map((item) => (
              <Link
                key={item.id}
                to={buildLabPath(item.id)}
                className="labs-switcher__link"
                data-testid={`lab-switcher-${item.id}`}
                aria-current={item.id === definition.id ? 'page' : undefined}
              >
                {item.titleTh.replace(/^ห้องทดลอง/, '')}
              </Link>
            ))}
          </nav>
        </div>

        <LabComponent
          key={`${definition.id}:${presetParam ?? ''}`}
          initialPresetId={presetParam}
          compact={false}
        />
      </div>
    );
  }

  const visibleLabs = LAB_CATALOG.filter((lab) => {
    if (trackFilter === 'all') return true;
    if (trackFilter === 'term1') return lab.examTrack === 'term1' || lab.examTrack === 'both';
    return lab.examTrack === 'term2' || lab.examTrack === 'both';
  });

  const term1Count = LAB_CATALOG.filter((lab) => lab.examTrack === 'term1' || lab.examTrack === 'both').length;
  const term2Count = LAB_CATALOG.filter((lab) => lab.examTrack === 'term2' || lab.examTrack === 'both').length;

  return (
    <div className="labs-page" data-testid="labs-gallery-page">
      <header className="page-header">
        <span className="page-eyebrow">ห้องทดลองคณิตศาสตร์ ม.4 · สสวท. 2560</span>
        <h1 data-testid="page-heading">ห้องทดลองกราฟและแผนภาพโต้ตอบ</h1>
        <p className="page-lead">
          ลองปรับค่า ลากจุด และสังเกตความสัมพันธ์ของคณิตศาสตร์ ม.4 ครบทั้ง 6 บทแบบสดๆ
          เพื่อให้เข้าใจแก่นของกราฟและสูตรได้โดยไม่ต้องท่องจำ
        </p>
      </header>

      <div className="labs-filter-bar">
        <div className="lab-segmented" role="group" aria-label="กรองห้องทดลองตามภาคเรียน ม.4">
          <button
            type="button"
            className="lab-segmented__btn"
            data-testid="labs-filter-all"
            aria-pressed={trackFilter === 'all'}
            onClick={() => setTrackFilter('all')}
          >
            ทั้งหมด ({LAB_CATALOG.length})
          </button>
          <button
            type="button"
            className="lab-segmented__btn"
            data-testid="labs-filter-term1"
            aria-pressed={trackFilter === 'term1'}
            onClick={() => setTrackFilter('term1')}
          >
            ม.4 เทอม 1 ({term1Count})
          </button>
          <button
            type="button"
            className="lab-segmented__btn"
            data-testid="labs-filter-term2"
            aria-pressed={trackFilter === 'term2'}
            onClick={() => setTrackFilter('term2')}
          >
            ม.4 เทอม 2 ({term2Count})
          </button>
        </div>
      </div>

      <section className="labs-gallery-grid" aria-label="รายการห้องทดลองคณิตศาสตร์ ม.4">
        {visibleLabs.map((lab) => (
          <Card
            key={lab.id}
            as="article"
            variant="surface"
            padding="md"
            interactive
            className="labs-card"
            data-testid={`lab-gallery-card-${lab.id}`}
          >
            <div className="labs-card__preview">
              <LabMiniPreview labId={lab.id} />
            </div>

            <div className="labs-card__badges">
              <Badge variant="neutral" size="sm">
                {lab.gradeLevel}
              </Badge>
              <Badge variant={lab.examTrack === 'term1' ? 'cobalt' : 'emerald'} size="sm">
                {lab.examTrack === 'term1' ? 'เทอม 1' : 'เทอม 2'}
              </Badge>
            </div>

            <div>
              <h2 className="labs-card__title">{lab.titleTh}</h2>
              <p className="labs-card__en">{lab.titleEn}</p>
            </div>

            <p className="labs-card__desc">{lab.shortDescriptionTh}</p>

            <ul className="labs-card__highlights">
              {lab.highlightsTh.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>

            <div className="labs-card__footer">
              <Link
                to={buildLabPath(lab.id)}
                className="btn btn--primary btn--md"
                data-testid={`lab-gallery-open-${lab.id}`}
              >
                <span>เปิดห้องทดลอง</span>
                <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              </Link>

              {lab.presets[0] ? (
                <Link
                  to={buildLabPath(lab.id, lab.presets[0].id)}
                  className="btn btn--secondary btn--sm"
                >
                  ตัวอย่าง: {lab.presets[0].labelTh}
                </Link>
              ) : null}
            </div>
          </Card>
        ))}
      </section>

      <section
        className="labs-cinema-showcase"
        data-testid="labs-cinema-showcase"
        aria-labelledby="labs-cinema-heading"
      >
        <div className="labs-cinema-showcase__header">
          <span className="labs-cinema-showcase__eyebrow">
            <Film size={15} aria-hidden="true" />
            <span>ภาพเคลื่อนไหวอธิบายที่มา · เห็นภาพก่อนจำสูตร</span>
          </span>
          <h2 id="labs-cinema-heading" className="labs-cinema-showcase__title">
            ชมภาพเคลื่อนไหวอธิบายแก่นสำคัญครบทั้ง 6 บท ม.4
          </h2>
          <p className="labs-cinema-showcase__lead">
            เลือกดูภาพอธิบายทีละจังหวะของแต่ละบท กดเล่น หยุด หรือเลื่อนแถบเวลาดูจุดที่สงสัยได้ทันที
          </p>
        </div>

        <div className="labs-cinema-tabs" role="group" aria-label="เลือกบทสำหรับชมภาพเคลื่อนไหวอธิบายที่มา">
          {PROOF_CHAPTER_OPTIONS.map((item) => (
            <button
              key={item.topicId}
              type="button"
              className="lab-preset-chip"
              data-testid={`labs-cinema-tab-${item.topicId}`}
              aria-pressed={proofTopic === item.topicId}
              onClick={() => setProofTopic(item.topicId)}
            >
              {item.labelTh}
            </button>
          ))}
        </div>

        <VisualProofCinema topicId={proofTopic} headingLevel="h3" />
      </section>
    </div>
  );
}
