import type { ExamTrackId } from '../../types';

export interface TargetFacultyGoal {
  id: string;
  labelTh: string;
  sublabelTh: string;
  trackId: ExamTrackId;
  targetScore: number;
  nationalMean: number;
}

/** Authentic Grade 10 (ม.4) student learning goals. */
export const FACULTY_GOALS: readonly TargetFacultyGoal[] = [
  {
    id: 'm4-grade4',
    labelTh: 'คว้าเกรด 4 คณิตศาสตร์ ม.4',
    sublabelTh: 'ครบทั้งเทอม 1 และเทอม 2',
    trackId: 'm4-all',
    targetScore: 80,
    nationalMean: 55,
  },
  {
    id: 'm4-term1-exam',
    labelTh: 'เตรียมสอบกลางภาค–ปลายภาค เทอม 1',
    sublabelTh: 'เซต · ตรรกศาสตร์ · จำนวนจริง',
    trackId: 'm4-term1',
    targetScore: 75,
    nationalMean: 55,
  },
  {
    id: 'm4-term2-exam',
    labelTh: 'เตรียมสอบกลางภาค–ปลายภาค เทอม 2',
    sublabelTh: 'ฟังก์ชัน · เอกซ์โพ-ลอก · ภาคตัดกรวย',
    trackId: 'm4-term2',
    targetScore: 75,
    nationalMean: 55,
  },
  {
    id: 'm4-foundation',
    labelTh: 'ปูพื้นฐาน ม.4 ให้แน่นก่อนขึ้น ม.5',
    sublabelTh: 'เน้นเข้าใจที่มาและทำโจทย์คล่อง',
    trackId: 'm4-all',
    targetScore: 70,
    nationalMean: 50,
  },
] as const;

export const FACULTY_STORAGE_KEY = 'mathcraft_th_target_faculty';

export function getFacultyGoalById(id: string | null | undefined): TargetFacultyGoal {
  if (!id) return FACULTY_GOALS[0];
  return FACULTY_GOALS.find((goal) => goal.id === id) ?? FACULTY_GOALS[0];
}

export function loadSavedFacultyId(): string {
  try {
    const raw = window.localStorage.getItem(FACULTY_STORAGE_KEY);
    if (raw && FACULTY_GOALS.some((g) => g.id === raw)) return raw;
  } catch {
    // Ignore restricted storage environments
  }
  return FACULTY_GOALS[0].id;
}

export function saveFacultyId(id: string): void {
  if (!FACULTY_GOALS.some((g) => g.id === id)) return;
  try {
    window.localStorage.setItem(FACULTY_STORAGE_KEY, id);
  } catch {
    // Ignore storage errors
  }
}
