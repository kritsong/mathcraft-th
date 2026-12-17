import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Compass,
  Crown,
  ReceiptText,
  RefreshCwOff,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { ROUTES } from '../../app/routes';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { useGrowth } from '../../storage';
import { CheckoutModal } from './CheckoutModal';
import {
  CRAM_SCHOOL_ROI_ROWS,
  FREE_VS_PRO_ROWS,
  PRICING_FAQS,
  PRICING_TIERS,
  type PricingTier,
} from './pricingData';
import './growth.css';

const ACTIVE_PLAN_LABEL: Record<'free' | 'monthly' | 'term' | 'annual', string> = {
  free: 'ใช้งานฟรี',
  monthly: 'ม.4 Pro รายเดือน (฿249)',
  term: 'ม.4 Pro รายเทอม 6 เดือน (฿990)',
  annual: 'ม.4 Complete รายปี (฿1,490)',
};

/**
 * Clean, honest Grade 10 (ม.4) Membership & Pricing Page (`/pricing`).
 */
export function PricingPage() {
  const { store, isPro, toggleProDemo } = useGrowth();
  const [selectedPlan, setSelectedPlan] = useState<PricingTier | null>(null);

  return (
    <div className="growth-page" data-testid="pricing-page">
      <header className="pricing-hero">
        <div className="pricing-hero__content">
          <p className="pricing-hero__eyebrow">
            MathCraft ม.4 Pro · ครบทั้ง 6 บท ม.4 เทอม 1 และเทอม 2
          </p>
          <h1 data-testid="page-heading" className="pricing-hero__title">
            แพ็กเกจสมาชิกคณิตศาสตร์ ม.4 เฉลี่ยเริ่มต้นเพียง ฿124/เดือน
          </h1>
          <p className="pricing-hero__lead">
            บทเรียน ม.4 ทั้ง 6 บท (18 หัวข้อ) และห้องทดลองกราฟเปิดให้ทดลองใช้งานได้ฟรี
            สมัครสมาชิก ม.4 Pro เพื่อปลดล็อกแผนทบทวนส่วนตัว 14 วัน ชุดจำลองสอบกลางภาค–ปลายภาคไม่จำกัด
            โจทย์สุ่มฝึกซ้ำไม่ซ้ำข้อ และใบสรุปผลสำหรับผู้ปกครอง
          </p>

          <div className="pricing-hero__demo-bar">
            <button
              type="button"
              className={`pricing-demo-toggle${isPro ? ' is-active' : ''}`}
              data-testid="pricing-demo-toggle"
              aria-pressed={isPro}
              onClick={toggleProDemo}
            >
              <Sparkles size={16} aria-hidden="true" />
              <span>
                {isPro
                  ? 'ปิดโหมดทดลอง Pro (กลับเป็นใช้งานฟรี)'
                  : 'ทดลองเปิดสิทธิ์ Pro ทันที 1 คลิก (โหมดสาธิต)'}
              </span>
            </button>

            <span className="pricing-hero__status" data-testid="pricing-pro-status">
              {isPro ? (
                <>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>
                    สถานะปัจจุบัน:{' '}
                    <strong>
                      {store.proStatus === 'demo_trial'
                        ? 'สมาชิก ม.4 Pro (โหมดสาธิต)'
                        : ACTIVE_PLAN_LABEL[store.proPlan]}
                    </strong>
                  </span>
                </>
              ) : (
                <span>สถานะปัจจุบัน: ใช้งานฟรี (ทดลองเรียนครบทุกบท ม.4 ได้ทันที)</span>
              )}
            </span>
          </div>
        </div>
      </header>

      <section className="editorial-section" aria-labelledby="pricing-tiers-heading">
        <div className="editorial-section__header">
          <h2 id="pricing-tiers-heading" className="editorial-section__title">
            เลือกแพ็กเกจที่เหมาะกับภาคเรียนของคุณ
          </h2>
          <Badge variant="emerald" size="md">
            จ่ายครั้งเดียว · ไม่มีต่ออายุอัตโนมัติ
          </Badge>
        </div>

        <div className="pricing-tiers-grid">
          {PRICING_TIERS.map((tier) => {
            const isCurrentActive = isPro && store.proPlan === tier.id && store.proStatus === 'active';
            return (
              <article
                key={tier.id}
                data-testid={`pricing-tier-${tier.id}`}
                className={`pricing-tier-card${tier.recommended ? ' pricing-tier-card--recommended' : ''}`}
              >
                <div className="pricing-tier-card__top">
                  <div className="pricing-tier-card__badges">
                    {tier.savingsBadgeTh ? (
                      <Badge variant={tier.recommended ? 'amber' : 'cobalt'} size="sm">
                        {tier.recommended ? <Crown size={12} aria-hidden="true" /> : null}
                        <span>{tier.savingsBadgeTh}</span>
                      </Badge>
                    ) : (
                      <Badge variant="neutral" size="sm">
                        เริ่มต้นยืดหยุ่น
                      </Badge>
                    )}
                    {isCurrentActive ? (
                      <Badge variant="emerald" size="sm">
                        แพ็กเกจปัจจุบัน
                      </Badge>
                    ) : null}
                  </div>

                  <h3 className="pricing-tier-card__name">{tier.nameTh}</h3>
                  <p className="pricing-tier-card__tagline">{tier.taglineTh}</p>
                </div>

                <div className="pricing-tier-card__price-box">
                  <div className="pricing-tier-card__price tabular-nums">
                    <span>{tier.priceDisplayTh}</span>
                    <span className="pricing-tier-card__unit">{tier.billingUnitTh}</span>
                  </div>
                  <p className="pricing-tier-card__per-month">{tier.perMonthDisplayTh}</p>
                </div>

                <ul className="pricing-tier-card__list">
                  {tier.highlightsTh.map((item) => (
                    <li key={item}>
                      <Check size={15} strokeWidth={2.4} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pricing-tier-card__footer pricing-tier__cta">
                  <Button
                    variant={tier.recommended ? 'primary' : 'secondary'}
                    size="md"
                    fullWidth
                    data-testid={`pricing-select-${tier.id}`}
                    onClick={() => setSelectedPlan(tier)}
                  >
                    {isCurrentActive ? 'ดูใบเสร็จ / เปลี่ยนช่องทางชำระ' : tier.ctaLabelTh}
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="editorial-section" aria-labelledby="pricing-roi-heading">
        <div className="editorial-section__header editorial-section__header--stacked">
          <h2 id="pricing-roi-heading" className="editorial-section__title">
            เปรียบเทียบความคุ้มค่า: เรียนพิเศษทั่วไป vs MathCraft ม.4 Pro (฿1,490/ปี)
          </h2>
          <p className="editorial-section__subtitle">
            ครบทั้ง 6 บท ม.4 เทอม 1 และเทอม 2 พร้อมใช้งานจริงทั้งหมดแล้ววันนี้ในราคาเดียว
          </p>
        </div>

        <div data-testid="pricing-roi-table">
          <div className="note-table-wrap growth-desktop-compare">
            <table className="note-table growth-compare-table">
              <thead>
                <tr>
                  <th scope="col">หัวข้อเปรียบเทียบ</th>
                  <th scope="col">เรียนพิเศษแยกบท (฿3,900+/บท)</th>
                  <th scope="col" className="growth-compare-table__pro-col">
                    MathCraft ม.4 Pro (฿1,490/ปี)
                  </th>
                </tr>
              </thead>
              <tbody>
                {CRAM_SCHOOL_ROI_ROWS.map((row) => (
                  <tr key={row.criterionTh}>
                    <td>
                      <strong>{row.criterionTh}</strong>
                    </td>
                    <td>{row.cramSchoolTh}</td>
                    <td className="growth-compare-table__pro-cell">{row.mathCraftProTh}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="growth-mobile-compare" aria-label="เปรียบเทียบเรียนพิเศษทั่วไปกับ MathCraft ม.4 Pro">
            {CRAM_SCHOOL_ROI_ROWS.map((row) => (
              <article key={row.criterionTh} className="growth-mobile-compare__card">
                <h3 className="growth-mobile-compare__title">{row.criterionTh}</h3>
                <div className="growth-mobile-compare__grid">
                  <div className="growth-mobile-compare__col growth-mobile-compare__col--other">
                    <span className="growth-mobile-compare__col-label">เรียนพิเศษแยกบท</span>
                    <p className="growth-mobile-compare__col-text">{row.cramSchoolTh}</p>
                  </div>
                  <div className="growth-mobile-compare__col growth-mobile-compare__col--pro">
                    <span className="growth-mobile-compare__col-label growth-mobile-compare__col-label--pro">
                      <Check size={13} strokeWidth={2.5} aria-hidden="true" />
                      <span>MathCraft ม.4 Pro</span>
                    </span>
                    <p className="growth-mobile-compare__col-text">{row.mathCraftProTh}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="editorial-section" aria-labelledby="pricing-matrix-heading">
        <div className="editorial-section__header editorial-section__header--stacked">
          <h2 id="pricing-matrix-heading" className="editorial-section__title">
            เปรียบเทียบสิทธิ์การใช้งาน: ใช้งานฟรี vs สมาชิก ม.4 Pro
          </h2>
          <p className="editorial-section__subtitle">
            ทดลองเรียนได้ฟรีทุกบท อัปเกรดเมื่อต้องการแผนทบทวนส่วนตัวและชุดจำลองสอบไม่จำกัด
          </p>
        </div>

        <div className="note-table-wrap growth-desktop-compare">
          <table className="note-table growth-compare-table">
            <thead>
              <tr>
                <th scope="col">เครื่องมือการเรียนรู้</th>
                <th scope="col">ใช้งานฟรี (฿0)</th>
                <th scope="col" className="growth-compare-table__pro-col">
                  สมาชิก ม.4 Pro (เริ่ม ฿124/ด.)
                </th>
              </tr>
            </thead>
            <tbody>
              {FREE_VS_PRO_ROWS.map((row) => (
                <tr key={row.featureTh}>
                  <td>
                    <strong>{row.featureTh}</strong>
                  </td>
                  <td>{row.freeTh}</td>
                  <td className="growth-compare-table__pro-cell">{row.proTh}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="growth-mobile-compare" aria-label="เปรียบเทียบแผนฟรีกับสมาชิก ม.4 Pro">
          {FREE_VS_PRO_ROWS.map((row) => (
            <article key={row.featureTh} className="growth-mobile-compare__card">
              <h3 className="growth-mobile-compare__title">{row.featureTh}</h3>
              <div className="growth-mobile-compare__grid">
                <div className="growth-mobile-compare__col growth-mobile-compare__col--other">
                  <span className="growth-mobile-compare__col-label">ใช้งานฟรี (฿0)</span>
                  <p className="growth-mobile-compare__col-text">{row.freeTh}</p>
                </div>
                <div className="growth-mobile-compare__col growth-mobile-compare__col--pro">
                  <span className="growth-mobile-compare__col-label growth-mobile-compare__col-label--pro">
                    <Check size={13} strokeWidth={2.5} aria-hidden="true" />
                    <span>ม.4 Pro</span>
                  </span>
                  <p className="growth-mobile-compare__col-text">{row.proTh}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="editorial-section" aria-labelledby="pricing-guarantee-heading">
        <div className="editorial-section__header">
          <h2 id="pricing-guarantee-heading" className="editorial-section__title">
            ความโปร่งใสสำหรับนักเรียนและผู้ปกครอง
          </h2>
        </div>

        <div className="editorial-grid" data-testid="pricing-parent-guarantee">
          <Card variant="surface" padding="md" className="trust-card">
            <div className="trust-card__icon">
              <ShieldCheck size={20} aria-hidden="true" />
            </div>
            <h3 className="trust-card__title">คืนเงินใน 7 วัน</h3>
            <p className="trust-card__desc">
              ทดลองเรียนจริงได้เต็มที่ หากรู้สึกไม่ตรงกับสไตล์การเรียน ขอคืนเงินเต็มจำนวนได้ภายใน 7 วัน
            </p>
          </Card>

          <Card variant="surface" padding="md" className="trust-card">
            <div className="trust-card__icon">
              <RefreshCwOff size={20} aria-hidden="true" />
            </div>
            <h3 className="trust-card__title">ไม่มีต่ออายุอัตโนมัติ</h3>
            <p className="trust-card__desc">
              ชำระแบบครั้งเดียวผ่าน PromptPay QR หรือ 7-Eleven ไม่มีการหักเงินซ้ำโดยไม่แจ้งล่วงหน้า
            </p>
          </Card>

          <Card variant="surface" padding="md" className="trust-card">
            <div className="trust-card__icon">
              <ReceiptText size={20} aria-hidden="true" />
            </div>
            <h3 className="trust-card__title">ใบเสร็จผู้ปกครอง</h3>
            <p className="trust-card__desc">
              แสดงรหัสใบเสร็จอิเล็กทรอนิกส์ ยอดเงินบาท และรายละเอียดแพ็กเกจชัดเจนทันทีหลังยืนยัน
            </p>
          </Card>
        </div>
      </section>

      <section className="editorial-section" aria-labelledby="pricing-faq-heading">
        <div className="editorial-section__header">
          <h2 id="pricing-faq-heading" className="editorial-section__title">
            คำถามที่พบบ่อย
          </h2>
        </div>

        <div className="editorial-grid--2">
          {PRICING_FAQS.map((faq) => (
            <Card key={faq.id} as="article" variant="surface" padding="md" className="faq-card">
              <h3 className="faq-card__q">{faq.questionTh}</h3>
              <p className="faq-card__a">{faq.answerTh}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="pricing-bottom-cta" aria-labelledby="pricing-bottom-cta-heading">
        <div className="pricing-bottom-cta__copy">
          <h2 id="pricing-bottom-cta-heading" className="pricing-bottom-cta__title">
            ยังไม่แน่ใจว่าควรเริ่มทบทวนบทไหนก่อน? ลองวัดพื้นฐาน ม.4 (3 นาที) ฟรี
          </h2>
          <p className="pricing-bottom-cta__desc">
            รู้จุดแข็ง-จุดอ่อนครบ 6 บท ม.4 พร้อมแผนทบทวน 14 วันก่อนตัดสินใจสมัครสมาชิก
          </p>
        </div>
        <Link to={ROUTES.DIAGNOSTIC} className="btn btn--primary btn--lg">
          <Compass size={18} aria-hidden="true" />
          <span>เริ่มวัดพื้นฐาน 3 นาทีฟรี</span>
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </section>

      <CheckoutModal
        plan={selectedPlan}
        isOpen={selectedPlan !== null}
        onClose={() => setSelectedPlan(null)}
      />
    </div>
  );
}
