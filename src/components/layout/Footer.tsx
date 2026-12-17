import { Link } from 'react-router-dom';
import { ROUTES } from '../../app/routes';

/** Calm editorial site footer focused on Grade 10 (ม.4) IPST 2560 mathematics. */
export function Footer() {
  return (
    <footer className="app-footer">
      <div className="app-footer__inner">
        <p className="app-footer__meta">
          <strong>MathCraft ม.4</strong> · คณิตศาสตร์ ม.4 เทอม 1 และเทอม 2 ตามหลักสูตร สสวท. พ.ศ. 2560
          · บันทึกความก้าวหน้าไว้บนเครื่องของคุณอย่างปลอดภัย
        </p>

        <nav className="app-footer__links" aria-label="ลิงก์ท้ายหน้า">
          <Link to={ROUTES.NOTES} className="app-footer__link">
            บทเรียน ม.4
          </Link>
          <Link to={ROUTES.LABS} className="app-footer__link">
            ห้องทดลองกราฟ
          </Link>
          <Link to={ROUTES.FORMULAS} className="app-footer__link">
            รวมสูตร ม.4
          </Link>
          <Link to={ROUTES.PRACTICE} className="app-footer__link">
            ฝึกทำโจทย์
          </Link>
          <Link to={ROUTES.MOCK} className="app-footer__link">
            จำลองสอบ ม.4
          </Link>
          <Link to={ROUTES.DIAGNOSTIC} className="app-footer__link">
            วัดพื้นฐาน 3 นาที
          </Link>
          <Link to={ROUTES.PROGRESS} className="app-footer__link">
            ความก้าวหน้า
          </Link>
          <Link to={ROUTES.PRICING} className="app-footer__link">
            แพ็กเกจสมาชิก
          </Link>
        </nav>
      </div>
    </footer>
  );
}
