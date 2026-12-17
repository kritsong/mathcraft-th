import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Search, TriangleAlert, X } from 'lucide-react';
import type { StorageWarning } from '../../types';
import {
  buildLabPath,
  buildNotePath,
  buildPracticePath,
  getRouteMeta,
  NAV_ITEMS,
} from '../../app/routes';
import type { BreadcrumbItem } from '../../app/routes';
import { Badge } from '../ui/Badge';
import { Modal } from '../ui/Modal';
import { lockBodyScroll } from '../ui/scrollLock';
import { Footer } from './Footer';
import { Header } from './Header';
import { SidebarNav } from './SidebarNav';

interface QuickJumpItem {
  id: string;
  titleTh: string;
  descriptionTh: string;
  categoryTh: string;
  route: string;
  keywords: string;
}

const QUICK_JUMP_ITEMS: readonly QuickJumpItem[] = [
  ...NAV_ITEMS.map((item) => ({
    id: `nav-${item.id}`,
    titleTh: item.labelTh,
    descriptionTh: item.descriptionTh,
    categoryTh: 'เมนูหลัก',
    route: item.path,
    keywords: `${item.labelTh} ${item.descriptionTh} ${item.id} ${item.path}`,
  })),
  {
    id: 'topic-sets',
    titleTh: 'บทที่ 1: เซต & แผนภาพเวนน์',
    descriptionTh: 'สรุปเนื้อหา ยูเนียน อินเตอร์เซกชัน กฎเดอมอร์แกน และหลักการรวมเข้า-ตัดออก',
    categoryTh: 'บทเรียน ม.4 เทอม 1',
    route: buildNotePath('sets', 'sets-operations'),
    keywords: 'เซต sets venn เวนน์ เดอมอร์แกน de morgan ยูเนียน อินเตอร์เซกชัน',
  },
  {
    id: 'topic-logic',
    titleTh: 'บทที่ 2: ตรรกศาสตร์ & ตัวบ่งปริมาณ',
    descriptionTh: 'ประพจน์ ตารางค่าความจริง สมมูล นิเสธ สัจนิรันดร์ และตัวบ่งปริมาณ',
    categoryTh: 'บทเรียน ม.4 เทอม 1',
    route: buildNotePath('logic', 'logic-propositions-tables'),
    keywords: 'ตรรกศาสตร์ logic ประพจน์ สัจนิรันดร์ สมมูล นิเสธ ตารางค่าความจริง tautology',
  },
  {
    id: 'topic-real-numbers',
    titleTh: 'บทที่ 3: จำนวนจริง อสมการ & ค่าสัมบูรณ์',
    descriptionTh: 'ทฤษฎีบทเศษเหลือ หารสังเคราะห์ เส้นจำนวนอสมการพหุนาม และค่าสัมบูรณ์',
    categoryTh: 'บทเรียน ม.4 เทอม 1',
    route: buildNotePath('real-numbers', 'real-polynomial-factoring'),
    keywords: 'จำนวนจริง real numbers พหุนาม อสมการ เส้นจำนวน ค่าสัมบูรณ์ inequality absolute',
  },
  {
    id: 'topic-quadratic',
    titleTh: 'บทที่ 4: ความสัมพันธ์และฟังก์ชัน',
    descriptionTh: 'รูปมาตรฐาน รูปจุดยอด ดิสคริมิแนนต์ โดเมน เรนจ์ อินเวอร์ส และพาราโบลา',
    categoryTh: 'บทเรียน ม.4 เทอม 2',
    route: buildNotePath('functions-quadratic', 'quadratic-vertex-form'),
    keywords: 'ฟังก์ชัน กำลังสอง พาราโบลา quadratic parabola vertex discriminant จุดยอด โดเมน เรนจ์',
  },
  {
    id: 'topic-exp-log',
    titleTh: 'บทที่ 5: เอกซ์โพเนนเชียลและลอการิทึม',
    descriptionTh: 'เลขยกกำลัง กราฟ a^x และ log_a x สะท้อนข้ามแกน y=x สมการและอสมการ',
    categoryTh: 'บทเรียน ม.4 เทอม 2',
    route: buildNotePath('exp-log', 'exp-powers-graphs'),
    keywords: 'เอกซ์โพเนนเชียล ลอการิทึม exponential logarithm log เลขยกกำลัง',
  },
  {
    id: 'topic-conics',
    titleTh: 'บทที่ 6: เรขาคณิตวิเคราะห์และภาคตัดกรวย',
    descriptionTh: 'วงกลม วงรี ไฮเพอร์โบลา พาราโบลา และระยะห่างจากจุดถึงเส้นตรง',
    categoryTh: 'บทเรียน ม.4 เทอม 2',
    route: buildNotePath('conics', 'ellipse-hyperbola'),
    keywords: 'ภาคตัดกรวย conics วงกลม วงรี ไฮเพอร์โบลา เส้นกำกับ asymptote โฟกัส focus',
  },
  {
    id: 'lab-quadratic',
    titleTh: 'แล็บพาราโบลาและฟังก์ชันกำลังสอง',
    descriptionTh: 'ลากจุดยอดและปรับค่า a, b, c, h, k แบบเรียลไทม์',
    categoryTh: 'ห้องทดลองกราฟ',
    route: buildLabPath('lab-quadratic'),
    keywords: 'lab quadratic พาราโบลา แล็บ กราฟกำลังสอง',
  },
  {
    id: 'lab-exp-log',
    titleTh: 'แล็บกราฟเอกซ์โพเนนเชียลและลอการิทึม',
    descriptionTh: 'ปรับฐาน a สังเกตฟังก์ชันเพิ่ม-ลด และเงาสะท้อนข้ามเส้น y = x',
    categoryTh: 'ห้องทดลองกราฟ',
    route: buildLabPath('lab-exp-log'),
    keywords: 'lab exp log เอกซ์โพ ลอก exponential logarithm แล็บ',
  },
  {
    id: 'practice-sets',
    titleTh: 'ฝึกทำโจทย์บทเซต (ม.4 เทอม 1)',
    descriptionTh: 'ฝึกโจทย์บทเซตพร้อมคำใบ้และเฉลยทีละขั้น',
    categoryTh: 'คลังโจทย์',
    route: buildPracticePath({ topic: 'sets' }),
    keywords: 'โจทย์ เซต practice sets แนวข้อสอบ ม.4',
  },
];

export interface AppShellProps {
  children: ReactNode;
  /** Optional breadcrumb override; falls back to `getRouteMeta(location.pathname).breadcrumbs`. */
  breadcrumbs?: BreadcrumbItem[];
  /** Optional persistence warning shown in `[data-testid="storage-warning-banner"]`. */
  storageWarning?: StorageWarning | string | null;
  onDismissStorageWarning?: () => void;
  /** Optional custom search modal opener (wired to M4 GlobalSearchModal in M6). */
  onOpenSearch?: () => void;
  /** Optional sidebar top slot (M4/M6 TrackPicker). */
  sidebarTopSlot?: ReactNode;
  /** Optional sidebar promo slot rendered between primary nav and topic tree. */
  sidebarPromoSlot?: ReactNode;
  /** Optional sidebar tree slot (M4/M6 3-level IPST Topic Tree). */
  sidebarTreeSlot?: ReactNode;
}

/**
 * Responsive application shell with:
 * - HashRouter-safe skip-to-main button (`skip-to-main`)
 * - Single-DOM responsive sidebar/drawer (`curriculum-sidebar`)
 * - Sticky header with breadcrumbs & `Ctrl/Cmd+K` search trigger
 * - Built-in M1 Quick-Jump Search Modal (cleanly overridable via `onOpenSearch`)
 * - Optional non-blocking `storage-warning-banner`
 */
export function AppShell({
  children,
  breadcrumbs,
  storageWarning,
  onDismissStorageWarning,
  onOpenSearch,
  sidebarTopSlot,
  sidebarPromoSlot,
  sidebarTreeSlot,
}: AppShellProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const drawerToggleRef = useRef<HTMLButtonElement>(null);

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isQuickSearchOpen, setIsQuickSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const isDrawerOpenRef = useRef(isDrawerOpen);
  isDrawerOpenRef.current = isDrawerOpen;
  const isQuickSearchOpenRef = useRef(isQuickSearchOpen);
  isQuickSearchOpenRef.current = isQuickSearchOpen;

  const routeMeta = useMemo(() => getRouteMeta(location.pathname), [location.pathname]);
  const activeBreadcrumbs = breadcrumbs ?? routeMeta.breadcrumbs;

  const handleCloseDrawer = useCallback((options?: { restoreFocus?: boolean }) => {
    setIsDrawerOpen(false);
    if (options?.restoreFocus !== false) {
      drawerToggleRef.current?.focus();
    }
  }, []);

  const handleToggleDrawer = useCallback(() => {
    setIsDrawerOpen((prev) => !prev);
  }, []);

  const handleOpenSearch = useCallback(() => {
    if (isDrawerOpenRef.current) {
      setIsDrawerOpen(false);
      // Hand focus back to the visible toggle before opening the search modal so Escape restores to a visible control
      drawerToggleRef.current?.focus();
    }
    if (onOpenSearch) {
      onOpenSearch();
      return;
    }
    setSearchQuery('');
    setIsQuickSearchOpen(true);
  }, [onOpenSearch]);

  // Close mobile drawer automatically when route changes
  useEffect(() => {
    setIsDrawerOpen(false);
  }, [location.pathname, location.search]);

  // Auto-close mobile drawer when viewport enters desktop breakpoint (>= 1024px)
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mql = window.matchMedia('(min-width: 1024px)');
    if (mql.matches) {
      setIsDrawerOpen(false);
    }

    const handleMediaChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsDrawerOpen(false);
      }
    };

    if (typeof mql.addEventListener === 'function') {
      mql.addEventListener('change', handleMediaChange);
      return () => {
        mql.removeEventListener('change', handleMediaChange);
      };
    }

    if (typeof mql.addListener === 'function') {
      mql.addListener(handleMediaChange);
      return () => {
        mql.removeListener(handleMediaChange);
      };
    }
    return undefined;
  }, []);

  // Reference-counted body scroll lock while mobile drawer is open
  useEffect(() => {
    if (!isDrawerOpen) return;
    return lockBodyScroll();
  }, [isDrawerOpen]);

  // Global Ctrl+K / Cmd+K quick-search shortcut (suppressed while another modal dialog is active)
  useEffect(() => {
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        if (
          !isQuickSearchOpenRef.current &&
          document.querySelector('[role="dialog"][aria-modal="true"]')
        ) {
          return;
        }
        event.preventDefault();
        handleOpenSearch();
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => {
      window.removeEventListener('keydown', handleGlobalKeyDown);
    };
  }, [handleOpenSearch]);

  // HashRouter-safe Skip-to-Main handler (never alters window.location.hash)
  const handleSkipToMain = () => {
    const mainEl = document.getElementById('main-content');
    if (mainEl) {
      mainEl.focus({ preventScroll: false });
      if (typeof mainEl.scrollIntoView === 'function') {
        mainEl.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
    }
  };

  const filteredQuickJump = useMemo(() => {
    const normalized = searchQuery.trim().toLowerCase();
    if (!normalized) {
      return QUICK_JUMP_ITEMS.slice(0, 8);
    }
    const terms = normalized.split(/\s+/).filter(Boolean);
    return QUICK_JUMP_ITEMS.filter((item) => {
      const haystack = item.keywords.toLowerCase();
      return terms.every((term) => haystack.includes(term));
    });
  }, [searchQuery]);

  const handleSelectQuickJump = (route: string) => {
    setIsQuickSearchOpen(false);
    setSearchQuery('');
    navigate(route);
  };

  const warningText =
    typeof storageWarning === 'string'
      ? storageWarning
      : (storageWarning?.messageTh ?? null);

  return (
    <div className="app-shell">
      <button
        type="button"
        className="skip-link"
        data-testid="skip-to-main"
        onClick={handleSkipToMain}
      >
        ข้ามไปยังเนื้อหาหลัก
      </button>

      <SidebarNav
        isOpen={isDrawerOpen}
        onClose={handleCloseDrawer}
        sidebarTopSlot={sidebarTopSlot}
        sidebarPromoSlot={sidebarPromoSlot}
        sidebarTreeSlot={sidebarTreeSlot}
      />

      <div className="app-workspace">
        <Header
          breadcrumbs={activeBreadcrumbs}
          isDrawerOpen={isDrawerOpen}
          onToggleDrawer={handleToggleDrawer}
          onOpenSearch={handleOpenSearch}
          drawerToggleRef={drawerToggleRef}
        />

        {warningText ? (
          <div
            role="alert"
            data-testid="storage-warning-banner"
            className="storage-warning-banner"
          >
            <div className="storage-warning-banner__content">
              <TriangleAlert size={18} strokeWidth={2} aria-hidden="true" />
              <span>{warningText}</span>
            </div>

            {onDismissStorageWarning ? (
              <button
                type="button"
                className="btn btn--ghost storage-warning-banner__dismiss"
                aria-label="ปิดการแจ้งเตือน"
                onClick={onDismissStorageWarning}
              >
                <X size={16} strokeWidth={2} aria-hidden="true" />
              </button>
            ) : null}
          </div>
        ) : null}

        <main id="main-content" className="app-main" tabIndex={-1}>
          <div className="app-main-inner">{children}</div>
        </main>

        <Footer />
      </div>

      {!onOpenSearch ? (
        <Modal
          isOpen={isQuickSearchOpen}
          onClose={() => setIsQuickSearchOpen(false)}
          title="ค้นหาด่วนและไปที่บทเรียน"
          description="พิมพ์ชื่อบทเรียน ภาษาไทยหรืออังกฤษ เช่น เซต, ตรรกศาสตร์, อสมการ, พาราโบลา, log หรือ กด Ctrl+K"
          size="md"
          testId="global-search-modal"
        >
          <div className="quick-search">
            <div className="quick-search__input-wrap">
              <Search size={17} strokeWidth={2} className="quick-search__icon" aria-hidden="true" />
              <input
                type="search"
                className="quick-search__input"
                data-testid="global-search-input"
                data-autofocus=""
                aria-label="ค้นหาบทเรียน สูตร หรือห้องทดลอง"
                placeholder="ค้นหา เช่น เซต, ตรรกศาสตร์, อสมการ, พาราโบลา, log, วงรี..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {filteredQuickJump.length > 0 ? (
              <ul
                className="quick-search__results"
                data-testid="global-search-results"
                aria-label="ผลลัพธ์การค้นหาด่วน"
              >
                {filteredQuickJump.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      className="quick-search__result-btn"
                      onClick={() => handleSelectQuickJump(item.route)}
                    >
                      <span>
                        <span className="quick-search__result-title">{item.titleTh}</span>
                        <span className="quick-search__result-desc">{item.descriptionTh}</span>
                      </span>
                      <Badge variant="neutral" size="sm">
                        {item.categoryTh}
                      </Badge>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="quick-search__empty" data-testid="global-search-results">
                ไม่พบรายการที่ตรงกับ &ldquo;{searchQuery}&rdquo; ลองใช้คำค้นสั้นลง เช่น เซต, กราฟ หรือ สถิติ
              </p>
            )}
          </div>
        </Modal>
      ) : null}
    </div>
  );
}
