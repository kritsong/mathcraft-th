import type {
  Difficulty,
  FlashcardRating,
  LabId,
  QuestionStatusFilter,
  QuestionType,
  TopicId,
} from '../types';

/** HashRouter route patterns for MathCraft ม.4. */
export const ROUTES = {
  HOME: '/',
  NOTES: '/notes',
  NOTE_DETAIL: '/notes/:topicId/:subtopicId',
  FORMULAS: '/formulas',
  LABS: '/labs',
  LAB_DETAIL: '/labs/:labId',
  PRACTICE: '/practice',
  TARGET_TEST: '/target-test',
  MOCK: '/mock',
  FLASHCARDS: '/flashcards',
  MISTAKES: '/mistakes',
  PROGRESS: '/progress',
  PRICING: '/pricing',
  DIAGNOSTIC: '/diagnostic',
} as const;

export type RoutePattern = (typeof ROUTES)[keyof typeof ROUTES];

export type NavGroupId = 'learn' | 'practice' | 'review';

export type NavIconKey =
  | 'home'
  | 'notes'
  | 'labs'
  | 'formulas'
  | 'practice'
  | 'target-test'
  | 'mock'
  | 'flashcards'
  | 'mistakes'
  | 'progress';

export interface NavItem {
  id: NavIconKey;
  group: NavGroupId;
  path: RoutePattern;
  labelTh: string;
  descriptionTh: string;
  testId: `nav-link-${NavIconKey}`;
  icon: NavIconKey;
  end?: boolean;
}

export interface NavGroupMeta {
  id: NavGroupId;
  labelTh: string;
}

export const NAV_GROUPS: readonly NavGroupMeta[] = [
  { id: 'learn', labelTh: 'บทเรียน ม.4' },
  { id: 'practice', labelTh: 'ฝึกโจทย์และสอบ' },
  { id: 'review', labelTh: 'ทบทวนและสรุปผล' },
] as const;

/** All 10 top-level navigation destinations focused on ม.4 math learning. */
export const NAV_ITEMS: readonly NavItem[] = [
  {
    id: 'home',
    group: 'learn',
    path: ROUTES.HOME,
    labelTh: 'หน้าหลัก ม.4',
    descriptionTh: 'แผนผังบทเรียนคณิตศาสตร์ ม.4 ครบทั้งเทอม 1 และเทอม 2',
    testId: 'nav-link-home',
    icon: 'home',
    end: true,
  },
  {
    id: 'notes',
    group: 'learn',
    path: ROUTES.NOTES,
    labelTh: 'บทเรียนและสรุปเนื้อหา',
    descriptionTh: 'เรียน ม.4 ทีละขั้นพร้อมภาพเคลื่อนไหวอธิบายที่มาและตัวอย่างโจทย์',
    testId: 'nav-link-notes',
    icon: 'notes',
    end: false,
  },
  {
    id: 'labs',
    group: 'learn',
    path: ROUTES.LABS,
    labelTh: 'ห้องทดลองกราฟและแผนภาพ',
    descriptionTh: 'ทดลองปรับค่าและลากกราฟ ม.4 ครบทั้ง 6 บทแบบเรียลไทม์',
    testId: 'nav-link-labs',
    icon: 'labs',
    end: false,
  },
  {
    id: 'formulas',
    group: 'learn',
    path: ROUTES.FORMULAS,
    labelTh: 'รวมสูตร ม.4',
    descriptionTh: 'สรุปสูตรและบทนิยามสำคัญ ม.4 สสวท. 2560 พร้อมปักหมุดและพิมพ์อ่านก่อนสอบ',
    testId: 'nav-link-formulas',
    icon: 'formulas',
    end: true,
  },
  {
    id: 'practice',
    group: 'practice',
    path: ROUTES.PRACTICE,
    labelTh: 'ฝึกทำโจทย์แยกบท',
    descriptionTh: 'คลังโจทย์ ม.4 ปรนัยและเติมคำตอบ พร้อมคำใบ้และเฉลยละเอียดทีละขั้น',
    testId: 'nav-link-practice',
    icon: 'practice',
    end: true,
  },
  {
    id: 'target-test',
    group: 'practice',
    path: ROUTES.TARGET_TEST,
    labelTh: 'จัดชุดฝึกเฉพาะบท',
    descriptionTh: 'เลือกบท ม.4 ระดับความยาก และจำนวนข้อที่ต้องการฝึกด้วยตนเอง',
    testId: 'nav-link-target-test',
    icon: 'target-test',
    end: true,
  },
  {
    id: 'mock',
    group: 'practice',
    path: ROUTES.MOCK,
    labelTh: 'จำลองสอบ ม.4',
    descriptionTh: 'ซ้อมสอบกลางภาค ปลายภาค และรวมบท ม.4 จับเวลาจริงพร้อมวิเคราะห์จุดอ่อน',
    testId: 'nav-link-mock',
    icon: 'mock',
    end: true,
  },
  {
    id: 'flashcards',
    group: 'practice',
    path: ROUTES.FLASHCARDS,
    labelTh: 'แฟลชการ์ดจำสูตร',
    descriptionTh: 'ทบทวนนิยาม สมบัติ และสูตร ม.4 ด้วยการพลิกการ์ดทวนความจำ',
    testId: 'nav-link-flashcards',
    icon: 'flashcards',
    end: true,
  },
  {
    id: 'mistakes',
    group: 'review',
    path: ROUTES.MISTAKES,
    labelTh: 'ข้อที่เคยทำผิด',
    descriptionTh: 'รวมโจทย์ที่เคยพลาดเพื่อกลับมาฝึกซ้ำจนทำได้คล่อง',
    testId: 'nav-link-mistakes',
    icon: 'mistakes',
    end: true,
  },
  {
    id: 'progress',
    group: 'review',
    path: ROUTES.PROGRESS,
    labelTh: 'สรุปความก้าวหน้า',
    descriptionTh: 'ดูจุดแข็ง-จุดอ่อนครบ 6 บท ม.4 บุ๊กมาร์ก และสำรองข้อมูลการเรียน',
    testId: 'nav-link-progress',
    icon: 'progress',
    end: true,
  },
] as const;

export interface PracticeRouteQuery {
  topic?: TopicId;
  subtopic?: string;
  difficulty?: Difficulty;
  type?: QuestionType;
  status?: QuestionStatusFilter;
}

export interface TargetTestRouteQuery {
  mode?: 'weak';
  topic?: TopicId;
}

export interface FlashcardsRouteQuery {
  topic?: TopicId;
  rating?: FlashcardRating | 'unreviewed';
}

export interface FormulasRouteQuery {
  topic?: TopicId;
  tab?: 'all' | 'pinned' | 'cram7';
}

export interface ProgressRouteQuery {
  tab?: 'overview' | 'bookmarks' | 'backup';
}

function appendQuery(basePath: string, entries: Record<string, string | undefined>): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(entries)) {
    if (value !== undefined && value !== '') {
      params.set(key, value);
    }
  }
  const qs = params.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}

/** Builds `/notes/:topicId/:subtopicId`. */
export function buildNotePath(topicId: TopicId, subtopicId: string): string {
  return `/notes/${encodeURIComponent(topicId)}/${encodeURIComponent(subtopicId)}`;
}

/** Builds `/labs/:labId` with optional `?preset=<presetId>`. */
export function buildLabPath(labId: LabId, presetId?: string): string {
  return appendQuery(`/labs/${encodeURIComponent(labId)}`, { preset: presetId });
}

/** Builds `/practice` with optional `?topic=&subtopic=&difficulty=&type=&status=`. */
export function buildPracticePath(query?: PracticeRouteQuery): string {
  if (!query) return ROUTES.PRACTICE;
  return appendQuery(ROUTES.PRACTICE, {
    topic: query.topic,
    subtopic: query.subtopic,
    difficulty: query.difficulty,
    type: query.type,
    status: query.status,
  });
}

/** Builds `/target-test` with optional `?mode=weak&topic=`. */
export function buildTargetTestPath(query?: TargetTestRouteQuery): string {
  if (!query) return ROUTES.TARGET_TEST;
  return appendQuery(ROUTES.TARGET_TEST, {
    mode: query.mode,
    topic: query.topic,
  });
}

/** Builds `/flashcards` with optional `?topic=&rating=`. */
export function buildFlashcardsPath(query?: FlashcardsRouteQuery): string {
  if (!query) return ROUTES.FLASHCARDS;
  return appendQuery(ROUTES.FLASHCARDS, {
    topic: query.topic,
    rating: query.rating,
  });
}

/** Builds `/formulas` with optional `?topic=&tab=`. */
export function buildFormulasPath(query?: FormulasRouteQuery): string {
  if (!query) return ROUTES.FORMULAS;
  return appendQuery(ROUTES.FORMULAS, {
    topic: query.topic,
    tab: query.tab,
  });
}

/** Builds `/progress` with optional `?tab=`. */
export function buildProgressPath(query?: ProgressRouteQuery): string {
  if (!query) return ROUTES.PROGRESS;
  return appendQuery(ROUTES.PROGRESS, {
    tab: query.tab,
  });
}

export interface BreadcrumbItem {
  labelTh: string;
  to?: string;
}

export interface RouteMeta {
  titleTh: string;
  documentTitle: string;
  breadcrumbs: BreadcrumbItem[];
}

const APP_BRAND_TITLE = 'MathCraft ม.4';

const TOPIC_LABELS_TH: Record<TopicId, string> = {
  sets: 'เซต',
  logic: 'ตรรกศาสตร์',
  'real-numbers': 'จำนวนจริง',
  'functions-quadratic': 'ความสัมพันธ์และฟังก์ชัน',
  'exp-log': 'เอกซ์โพเนนเชียลและลอการิทึม',
  conics: 'เรขาคณิตวิเคราะห์และภาคตัดกรวย',
};

const LAB_LABELS_TH: Record<LabId, string> = {
  'lab-sets': 'แล็บแผนภาพเวนน์และเซต',
  'lab-logic': 'แล็บตารางค่าความจริงและตรรกศาสตร์',
  'lab-real-numbers': 'แล็บเส้นจำนวนอสมการและค่าสัมบูรณ์',
  'lab-quadratic': 'แล็บพาราโบลาและฟังก์ชันกำลังสอง',
  'lab-exp-log': 'แล็บกราฟเอกซ์โพเนนเชียลและลอการิทึม',
  'lab-conics': 'แล็บเรขาคณิตวิเคราะห์และภาคตัดกรวย',
};

const SUBTOPIC_LABELS_TH: Record<string, string> = {
  'sets-operations': 'สับเซต พาวเวอร์เซต และการดำเนินการของเซต',
  'sets-venn-demorgan': 'แผนภาพเวนน์ กฎเดอมอร์แกน และผลต่างสมมาตร',
  'sets-cardinality-problems': 'หลักการรวมเข้า-ตัดออก และโจทย์จำนวนสมาชิก',
  'logic-propositions-tables': 'ประพจน์ ตัวเชื่อม และตารางค่าความจริง',
  'logic-equivalence-tautology': 'ประพจน์ที่สมมูลกัน นิเสธ และสัจนิรันดร์',
  'logic-quantifiers': 'ประโยคเปิด ตัวบ่งปริมาณ และนิเสธตัวบ่งปริมาณ',
  'real-polynomial-factoring': 'ระบบจำนวนจริง ทฤษฎีบทเศษเหลือ และหารสังเคราะห์',
  'real-inequalities-sign-chart': 'การแก้อสมการพหุนามและเศษส่วนด้วยเส้นจำนวน',
  'real-absolute-value': 'ค่าสัมบูรณ์ สมการ และอสมการค่าสัมบูรณ์',
  'quadratic-vertex-form': 'รูปมาตรฐาน รูปจุดยอด และกำลังสองสมบูรณ์',
  'quadratic-discriminant-roots': 'ดิสคริมิแนนต์ รากของสมการ และผลบวก-ผลคูณราก',
  'quadratic-domain-range-apps': 'โดเมน เรนจ์ อินเวอร์ส และโจทย์ค่าสูงสุด-ต่ำสุด',
  'exp-powers-graphs': 'เลขยกกำลังและกราฟฟังก์ชันเอกซ์โพเนนเชียล',
  'log-properties-graphs': 'ฟังก์ชันลอการิทึม สมบัติลอก และกราฟสะท้อนแกน y = x',
  'exp-log-equations-inequalities': 'สมการและอสมการเอกซ์โพเนนเชียล-ลอการิทึม',
  'analytic-line-circle': 'เรขาคณิตวิเคราะห์ ระยะห่างจุด-เส้นตรง และวงกลม',
  'ellipse-hyperbola': 'วงรี (Ellipse) และไฮเพอร์โบลา (Hyperbola)',
  'conic-parabola-focal': 'พาราโบลา (4c) โฟกัส และไดเรกตริกซ์',
};

function decodeSegment(segment: string): string {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

/** Computes Thai title, browser `document.title`, and breadcrumb trail for any pathname. */
export function getRouteMeta(pathname: string): RouteMeta {
  const normalized = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');

  if (normalized === ROUTES.HOME) {
    return {
      titleTh: 'หน้าหลัก ม.4',
      documentTitle: `${APP_BRAND_TITLE} — เรียนคณิตศาสตร์ ม.4 แบบเห็นภาพและลงมือทำ`,
      breadcrumbs: [{ labelTh: 'หน้าหลัก ม.4' }],
    };
  }

  if (normalized === ROUTES.PRICING) {
    return {
      titleTh: 'แพ็กเกจสมาชิก ม.4',
      documentTitle: `แพ็กเกจสมาชิก ม.4 | ${APP_BRAND_TITLE}`,
      breadcrumbs: [
        { labelTh: 'หน้าหลัก ม.4', to: ROUTES.HOME },
        { labelTh: 'แพ็กเกจสมาชิก ม.4' },
      ],
    };
  }

  if (normalized === ROUTES.DIAGNOSTIC) {
    return {
      titleTh: 'วัดพื้นฐาน ม.4 (3 นาที)',
      documentTitle: `วัดพื้นฐาน ม.4 (3 นาที) | ${APP_BRAND_TITLE}`,
      breadcrumbs: [
        { labelTh: 'หน้าหลัก ม.4', to: ROUTES.HOME },
        { labelTh: 'วัดพื้นฐาน ม.4 (3 นาที)' },
      ],
    };
  }

  const staticNav = NAV_ITEMS.find((item) => item.path === normalized);
  if (staticNav) {
    return {
      titleTh: staticNav.labelTh,
      documentTitle: `${staticNav.labelTh} | ${APP_BRAND_TITLE}`,
      breadcrumbs: [{ labelTh: 'หน้าหลัก ม.4', to: ROUTES.HOME }, { labelTh: staticNav.labelTh }],
    };
  }

  const segments = normalized.split('/').filter(Boolean);

  if (segments[0] === 'notes' && segments.length === 3) {
    const rawTopic = decodeSegment(segments[1]);
    const rawSubtopic = decodeSegment(segments[2]);
    const topicLabel = Object.prototype.hasOwnProperty.call(TOPIC_LABELS_TH, rawTopic)
      ? TOPIC_LABELS_TH[rawTopic as TopicId]
      : rawTopic;
    const subtopicLabel = Object.prototype.hasOwnProperty.call(SUBTOPIC_LABELS_TH, rawSubtopic)
      ? SUBTOPIC_LABELS_TH[rawSubtopic]
      : rawSubtopic;

    return {
      titleTh: `${topicLabel} — ${subtopicLabel}`,
      documentTitle: `${subtopicLabel} | ${topicLabel} | ${APP_BRAND_TITLE}`,
      breadcrumbs: [
        { labelTh: 'หน้าหลัก ม.4', to: ROUTES.HOME },
        { labelTh: 'บทเรียน ม.4', to: ROUTES.NOTES },
        { labelTh: topicLabel },
        { labelTh: subtopicLabel },
      ],
    };
  }

  if (segments[0] === 'labs' && segments.length === 2) {
    const rawLab = decodeSegment(segments[1]);
    const labLabel = Object.prototype.hasOwnProperty.call(LAB_LABELS_TH, rawLab)
      ? LAB_LABELS_TH[rawLab as LabId]
      : rawLab;

    return {
      titleTh: labLabel,
      documentTitle: `${labLabel} | ห้องทดลองกราฟ | ${APP_BRAND_TITLE}`,
      breadcrumbs: [
        { labelTh: 'หน้าหลัก ม.4', to: ROUTES.HOME },
        { labelTh: 'ห้องทดลองกราฟ', to: ROUTES.LABS },
        { labelTh: labLabel },
      ],
    };
  }

  return {
    titleTh: 'ไม่พบหน้าที่ต้องการ',
    documentTitle: `ไม่พบหน้าที่ต้องการ | ${APP_BRAND_TITLE}`,
    breadcrumbs: [
      { labelTh: 'หน้าหลัก ม.4', to: ROUTES.HOME },
      { labelTh: 'ไม่พบหน้าที่ต้องการ' },
    ],
  };
}
