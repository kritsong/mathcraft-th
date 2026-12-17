import { useProgress } from '../../storage';
import './curriculum.css';

/**
 * ม.4 Semester Scope Switcher (`ทั้งปี` / `เทอม 1` / `เทอม 2`).
 * Persists selected semester scope immediately to `UserProgressStoreV1.activeTrack`.
 */
export function TrackPicker() {
  const { store, setActiveTrack } = useProgress();
  const isAll = store.activeTrack === 'm4-all';
  const isTerm1 = store.activeTrack === 'm4-term1';
  const isTerm2 = store.activeTrack === 'm4-term2';

  return (
    <div className="track-picker" role="region" aria-label="เลือกภาคเรียน ม.4">
      <span className="track-picker__label">ขอบเขตเนื้อหา ม.4</span>
      <div className="track-picker__group track-picker__group--3" role="group" aria-label="สลับภาคเรียน ม.4">
        <button
          type="button"
          className="track-picker__btn"
          data-testid="track-picker-all"
          aria-pressed={isAll}
          onClick={() => setActiveTrack('m4-all')}
        >
          <span>ทั้งปี</span>
          <span className="track-picker__code">6 บท</span>
        </button>
        <button
          type="button"
          className="track-picker__btn"
          data-testid="track-picker-term1"
          aria-pressed={isTerm1}
          onClick={() => setActiveTrack('m4-term1')}
        >
          <span>เทอม 1</span>
          <span className="track-picker__code">3 บท</span>
        </button>
        <button
          type="button"
          className="track-picker__btn"
          data-testid="track-picker-term2"
          aria-pressed={isTerm2}
          onClick={() => setActiveTrack('m4-term2')}
        >
          <span>เทอม 2</span>
          <span className="track-picker__code">3 บท</span>
        </button>
      </div>
    </div>
  );
}
