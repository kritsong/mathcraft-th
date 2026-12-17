import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Compass, Crown } from 'lucide-react';
import { ROUTES } from '../../app/routes';
import { useOptionalGrowth } from '../../storage';
import './growth.css';

const PLAN_LABELS_TH: Record<'free' | 'monthly' | 'term' | 'annual', string> = {
  free: 'ใช้งานฟรี',
  monthly: 'สมาชิก ม.4 รายเดือน',
  term: 'สมาชิก ม.4 รายเทอม',
  annual: 'สมาชิก ม.4 ตลอดปี',
};

/**
 * Understated sidebar quick-action block for M.4 diagnostic & membership.
 * STRICT INVARIANT: ZERO <h1>..<h6> tags inside SidebarProCard so page headings
 * always start cleanly at main <h1>.
 */
export function SidebarProCard() {
  const growth = useOptionalGrowth();
  const isPro = growth?.isPro ?? false;
  const proStatus = growth?.store.proStatus ?? 'inactive';
  const proPlan = growth?.store.proPlan ?? 'free';

  return (
    <div className="sidebar-growth">
      <Link
        to={ROUTES.DIAGNOSTIC}
        className="sidebar-diagnostic-btn"
        data-testid="sidebar-diagnostic-cta"
      >
        <Compass size={16} strokeWidth={2} aria-hidden="true" />
        <span className="sidebar-diagnostic-btn__copy">
          <span className="sidebar-diagnostic-btn__title">วัดพื้นฐาน ม.4 (3 นาที)</span>
          <span className="sidebar-diagnostic-btn__sub">เช็กจุดแข็ง-จุดอ่อนครบ 6 บท</span>
        </span>
      </Link>

      <Link
        to={ROUTES.PRICING}
        className={`sidebar-pro-card${isPro ? ' sidebar-pro-card--active' : ''}`}
        data-testid="sidebar-pro-cta"
      >
        <div className="sidebar-pro-card__top">
          <span className="sidebar-pro-card__badge">
            {isPro ? (
              <>
                <CheckCircle2 size={13} strokeWidth={2.2} aria-hidden="true" />
                <span>สมาชิก ม.4 Pro</span>
              </>
            ) : (
              <>
                <Crown size={13} strokeWidth={2.2} aria-hidden="true" />
                <span>MathCraft ม.4 Pro</span>
              </>
            )}
          </span>
        </div>

        <p className="sidebar-pro-card__title">
          {isPro
            ? proStatus === 'demo_trial'
              ? 'เปิดโหมดทดลอง Pro อยู่'
              : `${PLAN_LABELS_TH[proPlan]} พร้อมใช้งาน`
            : 'เรียนครบ 6 บท ม.4 แบบไม่จำกัด'}
        </p>

        <p className="sidebar-pro-card__desc">
          {isPro
            ? 'เข้าถึงชุดข้อสอบจำลองและแผนทบทวนครบทุกบทแล้ว'
            : 'เริ่ม ฿124/ด. · จ่ายครั้งเดียว ไม่มีต่ออายุอัตโนมัติ'}
        </p>

        <span className="sidebar-pro-card__cta">
          <span>{isPro ? 'ดูรายละเอียดสมาชิก' : 'ดูรายละเอียดแพ็กเกจ'}</span>
          <ArrowRight size={13} aria-hidden="true" />
        </span>
      </Link>
    </div>
  );
}
