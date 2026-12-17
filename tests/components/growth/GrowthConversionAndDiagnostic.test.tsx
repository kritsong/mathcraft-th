import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AppRoutes } from '../../../src/app/router';
import { NAV_ITEMS, ROUTES } from '../../../src/app/routes';
import { getDiagnosticQuestions } from '../../../src/features/growth';
import { MockResultsView } from '../../../src/features/mock/MockResultsView';
import { GROWTH_STORAGE_KEY, GrowthProvider, PROGRESS_STORAGE_KEY } from '../../../src/storage';
import type { MockExamResult } from '../../../src/types';

function assertSequentialHeadings(container: HTMLElement) {
  expect(container.querySelectorAll('h1')).toHaveLength(1);
  expect(screen.getByTestId('page-heading').tagName).toBe('H1');
  const levels = Array.from(container.querySelectorAll('h1, h2, h3, h4, h5, h6')).map((el) =>
    Number(el.tagName[1]),
  );
  expect(levels[0]).toBe(1);
  for (let i = 1; i < levels.length; i += 1) {
    expect(levels[i] - levels[i - 1]).toBeLessThanOrEqual(1);
  }
}

describe('Cycle 1: Conversion Engine (/pricing) & 3-Minute ม.4 Diagnostic (/diagnostic)', () => {
  it('renders /pricing with sequential headings, 3 tiers, ROI table, and syncs 1-click Demo Pro toggle across Header, Sidebar & localStorage', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <MemoryRouter initialEntries={[ROUTES.PRICING]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    expect(screen.getByTestId('pricing-page')).toBeInTheDocument();
    assertSequentialHeadings(container);
    expect(container.querySelector('.katex-error')).toBeNull();
    expect(NAV_ITEMS).toHaveLength(10);

    // Zero heading tags in Header and Sidebar
    const header = container.querySelector('header.app-header')!;
    const sidebar = screen.getByTestId('curriculum-sidebar');
    expect(header.querySelectorAll('h1, h2, h3, h4, h5, h6')).toHaveLength(0);
    expect(sidebar.querySelectorAll('h1, h2, h3, h4, h5, h6')).toHaveLength(0);

    // 3 tier cards & Cram School ROI table (honest ม.4 pricing)
    expect(screen.getByTestId('pricing-tier-monthly')).toHaveTextContent('฿249');
    expect(screen.getByTestId('pricing-tier-term')).toHaveTextContent('฿990');
    expect(screen.getByTestId('pricing-tier-annual')).toHaveTextContent('฿1,490');
    expect(screen.getByTestId('pricing-roi-table')).toHaveTextContent('฿3,900');
    expect(screen.getByTestId('pricing-parent-guarantee')).toHaveTextContent('คืนเงินใน 7 วัน');
    expect(screen.getByTestId('pricing-parent-guarantee')).toHaveTextContent('ไม่มีต่ออายุอัตโนมัติ');

    // Initial free state
    const demoToggle = screen.getByTestId('pricing-demo-toggle');
    const headerPro = screen.getByTestId('header-pro-cta');
    const sidebarPro = screen.getByTestId('sidebar-pro-cta');
    expect(demoToggle).toHaveAttribute('aria-pressed', 'false');
    expect(headerPro).toHaveTextContent('แพ็กเกจ ม.4');
    expect(sidebarPro).toHaveTextContent('MathCraft ม.4 Pro');

    // Toggle Demo Pro ON
    await user.click(demoToggle);
    expect(demoToggle).toHaveAttribute('aria-pressed', 'true');
    expect(headerPro).toHaveTextContent('สมาชิก ม.4 Pro');
    expect(sidebarPro).toHaveTextContent('สมาชิก ม.4 Pro');

    const stored = JSON.parse(window.localStorage.getItem(GROWTH_STORAGE_KEY) ?? '{}');
    expect(stored.version).toBe(1);
    expect(stored.proStatus).toBe('demo_trial');
    expect(stored.proPlan).toBe('annual');
    // Must not touch progress storage schema
    expect(window.localStorage.getItem(PROGRESS_STORAGE_KEY)).toBeNull();

    // Toggle Demo Pro OFF
    await user.click(demoToggle);
    expect(demoToggle).toHaveAttribute('aria-pressed', 'false');
    expect(headerPro).toHaveTextContent('แพ็กเกจ ม.4');
  });

  it('completes PromptPay & 7-Eleven offline SVG checkout modal flow and activates paid Pro plan with emerald receipt', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={[ROUTES.PRICING]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    await user.click(screen.getByTestId('pricing-select-annual'));
    const modal = screen.getByTestId('pricing-checkout-modal');
    expect(modal).toBeInTheDocument();

    // PromptPay offline SVG QR present
    const promptpayPanel = within(modal).getByTestId('checkout-panel-promptpay');
    expect(promptpayPanel.querySelector('svg')).not.toBeNull();
    expect(modal).toHaveTextContent('฿1,490');

    // Switch to 7-Eleven Counter Service tab and verify offline SVG barcode
    await user.click(within(modal).getByTestId('checkout-tab-seven-eleven'));
    const sevenPanel = within(modal).getByTestId('checkout-panel-seven-eleven');
    expect(sevenPanel.querySelector('svg')).not.toBeNull();

    // Switch back to PromptPay and confirm demo payment
    await user.click(within(modal).getByTestId('checkout-tab-promptpay'));
    await user.click(within(modal).getByTestId('checkout-confirm-btn'));

    // Immediate emerald receipt & persisted state
    expect(within(modal).getByTestId('checkout-success-receipt')).toBeInTheDocument();
    expect(screen.getByTestId('header-pro-cta')).toHaveTextContent('สมาชิก ม.4 Pro');

    const stored = JSON.parse(window.localStorage.getItem(GROWTH_STORAGE_KEY) ?? '{}');
    expect(stored.proStatus).toBe('active');
    expect(stored.proPlan).toBe('annual');
    expect(stored.paymentMethod).toBe('promptpay');
  });

  it('completes full 6-question ม.4 Complete (m4-all) Diagnostic flow with KaTeX, SVG radar chart, 14-day plan, mistake sync, and clean Home navigation', async () => {
    const user = userEvent.setup();
    const m4AllQuestions = getDiagnosticQuestions('m4-all');
    expect(m4AllQuestions).toHaveLength(6);

    const { container } = render(
      <MemoryRouter initialEntries={[ROUTES.DIAGNOSTIC]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    expect(screen.getByTestId('diagnostic-page')).toBeInTheDocument();
    assertSequentialHeadings(container);

    // Start ม.4 Complete (all 6 chapters) diagnostic
    await user.click(screen.getByTestId('diagnostic-track-all'));
    await user.click(screen.getByTestId('diagnostic-start-btn'));
    assertSequentialHeadings(container);

    // Q1 (q-sets-003) renders compound ก./ข./ค. statements cleanly without raw $ or KaTeX errors
    expect(container.querySelector('.question-statements')).not.toBeNull();
    expect(container.querySelector('.katex-error')).toBeNull();

    // Answer 4 correct and 2 wrong (Q1 and Q3 wrong)
    for (let i = 0; i < m4AllQuestions.length; i += 1) {
      const q = m4AllQuestions[i];
      const correctId = q.correctOptionId ?? '1';
      const wrongId = correctId === '1' ? '2' : '1';
      const pick = i === 0 || i === 2 ? wrongId : correctId;

      expect(container.querySelector('.katex-error')).toBeNull();
      const mainText = container.querySelector('main')?.textContent ?? '';
      expect(mainText).not.toContain('**');

      await user.click(screen.getByTestId(`diagnostic-option-${pick}`));
      await user.click(screen.getByTestId('diagnostic-next-btn'));
    }

    // Results screen
    const results = screen.getByTestId('diagnostic-results');
    expect(results).toBeInTheDocument();
    assertSequentialHeadings(container);
    expect(container.querySelector('.katex-error')).toBeNull();

    const calibratedText = screen.getByTestId('diagnostic-calibrated-score').textContent ?? '';
    const calibratedVal = parseInt(calibratedText, 10);
    expect(calibratedVal).toBeGreaterThanOrEqual(22);
    expect(calibratedVal).toBeLessThanOrEqual(96);

    // Offline 6-axis SVG radar chart & 14-day plan links
    const chart = screen.getByTestId('diagnostic-chart');
    expect(chart.querySelector('svg.diagnostic-radar-svg')).not.toBeNull();

    const plan = screen.getByTestId('diagnostic-14day-plan');
    const planLinks = Array.from(plan.querySelectorAll('a')).map((a) => a.getAttribute('href') ?? '');
    expect(planLinks.some((href) => href.includes('/notes/'))).toBe(true);
    expect(planLinks.some((href) => href.includes('/labs/'))).toBe(true);
    expect(planLinks.some((href) => href.includes('/mock'))).toBe(true);
    expect(screen.getByTestId('diagnostic-upgrade-cta')).toBeInTheDocument();

    // Sync wrong answers into Mistake Notebook
    const syncBtn = screen.getByTestId('diagnostic-sync-mistakes-btn');
    await user.click(syncBtn);
    const progressStored = JSON.parse(window.localStorage.getItem(PROGRESS_STORAGE_KEY) ?? '{}');
    expect(Object.keys(progressStored.mistakeNotebook ?? {})).toHaveLength(2);

    // Navigate Home -> clean ม.4 roadmap (no TcasScorePredictor) + DailyChallengeCard + sequential headings
    await user.click(screen.getByTestId('nav-link-home'));
    expect(screen.getByTestId('home-page')).toBeInTheDocument();
    expect(screen.getByTestId('home-start-lesson-cta')).toBeInTheDocument();
    expect(screen.getByTestId('daily-challenge-card')).toBeInTheDocument();
    expect(screen.queryByTestId('tcas-score-predictor')).not.toBeInTheDocument();
    assertSequentialHeadings(container);
  });

  it('completes full 6-question ม.4 Term 2 Diagnostic flow and renders offline 3-chapter benchmark bar SVG', async () => {
    const user = userEvent.setup();
    const term2Questions = getDiagnosticQuestions('m4-term2');
    expect(term2Questions).toHaveLength(6);

    const { container } = render(
      <MemoryRouter initialEntries={[ROUTES.DIAGNOSTIC]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    await user.click(screen.getByTestId('diagnostic-track-term2'));
    await user.click(screen.getByTestId('diagnostic-start-btn'));

    for (const q of term2Questions) {
      expect(container.querySelector('.katex-error')).toBeNull();
      await user.click(screen.getByTestId(`diagnostic-option-${q.correctOptionId ?? '1'}`));
      await user.click(screen.getByTestId('diagnostic-next-btn'));
    }

    expect(screen.getByTestId('diagnostic-results')).toBeInTheDocument();
    assertSequentialHeadings(container);
    const chart = screen.getByTestId('diagnostic-chart');
    expect(chart.querySelector('svg.diagnostic-bar-svg')).not.toBeNull();
    expect(screen.getByTestId('diagnostic-calibrated-score')).toHaveTextContent('96 / 100');
  });

  it('renders non-blocking MockResultsView Pro promo card with zero heading tags and spotlights weakest ม.4 mock chapter', () => {
    const sampleResult: MockExamResult = {
      sessionId: 'mock-test-1',
      presetId: 'm4-term2',
      titleTh: 'จำลองสอบ ม.4 เทอม 2',
      completedAt: new Date().toISOString(),
      durationSec: 2700,
      timeSpentSec: 900,
      score: 6,
      maxScore: 12,
      mcqScore: 6,
      mcqMaxScore: 12,
      numericScore: 0,
      numericMaxScore: 0,
      topicBreakdown: {
        sets: { correct: 2, total: 2, score: 6, maxScore: 6 },
        'exp-log': { correct: 0, total: 2, score: 0, maxScore: 6 },
      },
      items: [],
    };

    const { container } = render(
      <MemoryRouter>
        <GrowthProvider>
          <MockResultsView result={sampleResult} onStartNew={() => {}} />
        </GrowthProvider>
      </MemoryRouter>,
    );

    const promo = screen.getByTestId('mock-pro-upgrade-cta');
    expect(promo).toBeInTheDocument();
    expect(promo.querySelectorAll('h1, h2, h3, h4, h5, h6')).toHaveLength(0);
    expect(promo).toHaveTextContent('ฟังก์ชันเอกซ์โพเนนเชียลและลอการิทึม');
    assertSequentialHeadings(container);
  });
});
