import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AppRoutes } from '../../../src/app/router';
import { ROUTES } from '../../../src/app/routes';

const THIRD_PARTY_BRAND_RE = /3blue1brown|3b1b|brilliant|savemyexams/i;

function assertRouteHeadingAndMathIntegrity(container: HTMLElement, route: string) {
  expect(container.textContent ?? '', `Brand leak detected on ${route}`).not.toMatch(
    THIRD_PARTY_BRAND_RE,
  );
  expect(
    container.querySelectorAll('.katex-error'),
    `KaTeX error detected on ${route}`,
  ).toHaveLength(0);

  const h1s = container.querySelectorAll('h1');
  expect(h1s, `Expected exactly one <h1> on ${route}`).toHaveLength(1);
  expect(screen.getByTestId('page-heading').tagName).toBe('H1');

  const headingLevels = Array.from(
    container.querySelectorAll('h1, h2, h3, h4, h5, h6'),
  ).map((el) => Number(el.tagName[1]));
  expect(headingLevels[0], `First heading must be H1 on ${route}`).toBe(1);
  for (let i = 1; i < headingLevels.length; i += 1) {
    expect(
      headingLevels[i] - headingLevels[i - 1],
      `Skipped heading level H${headingLevels[i - 1]} -> H${headingLevels[i]} on ${route}`,
    ).toBeLessThanOrEqual(1);
  }
}

describe('Flagship ม.4 Features Integration', () => {
  it('solves HeroInteractiveHook challenge and filters Term 1 / Term 2 chapters cleanly on HomePage', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={[ROUTES.HOME]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    expect(screen.getByTestId('hero-interactive-hook')).toBeInTheDocument();
    expect(screen.queryByTestId('tcas-score-predictor')).not.toBeInTheDocument();

    const slider = screen.getByRole('slider', { name: 'ปรับค่า k ของพาราโบลาตัวอย่าง' });
    fireEvent.change(slider, { target: { value: '0' } });
    expect(screen.getByText(/ถูกต้อง! เมื่อ k = 0/)).toBeInTheDocument();

    // Switch semester scope pills between Term 1 (3 chapters) and Term 2 (3 chapters)
    const term1Btn = screen.getByRole('button', { name: 'เทอม 1 (3 บท)' });
    await user.click(term1Btn);
    expect(term1Btn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('แผนผังบทเรียนคณิตศาสตร์ ม.4 (3 บท)')).toBeInTheDocument();

    const term2Btn = screen.getByRole('button', { name: 'เทอม 2 (3 บท)' });
    await user.click(term2Btn);
    expect(term2Btn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('แผนผังบทเรียนคณิตศาสตร์ ม.4 (3 บท)')).toBeInTheDocument();

    const allBtn = screen.getByRole('button', { name: 'ทั้งปี (6 บท)' });
    await user.click(allBtn);
    expect(allBtn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('แผนผังบทเรียนคณิตศาสตร์ ม.4 (6 บท)')).toBeInTheDocument();
  });

  it('toggles Digital Scratchpad, shows pacing timer, opens step-by-step Mark Scheme, and switches to Quick-Thinking Shortcut tab', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={[ROUTES.PRACTICE]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    // Per-question pacing timer visible
    expect(screen.getByTestId('practice-pacing-timer')).toBeInTheDocument();

    // Toggle iPad / Apple Pencil Scratchpad
    expect(screen.queryByTestId('practice-scratchpad')).not.toBeInTheDocument();
    await user.click(screen.getByTestId('practice-scratchpad-toggle'));
    expect(screen.getByTestId('practice-scratchpad')).toBeInTheDocument();

    // Open step-by-step Mark Scheme and switch to Quick-Thinking Shortcut tab
    await user.click(screen.getByTestId('practice-solution-toggle'));
    const markScheme = screen.getByTestId('practice-mark-scheme');
    expect(markScheme).toBeInTheDocument();
    expect(markScheme).toHaveTextContent('ขั้นที่ 1');

    await user.click(screen.getByTestId('solution-tab-shortcut'));
    expect(screen.getByTestId('practice-exam-hack')).toBeInTheDocument();
  });

  it('renders VisualProofCinema and GuidedMicroChallenge on RevisionNotePage, and switches cleanly to step-by-step focus mode', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/notes/sets/sets-operations']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    // Default continuous lesson flow includes Visual Proof Cinema + Guided Discovery
    expect(screen.getByTestId('visual-proof-cinema-sets')).toBeInTheDocument();
    expect(screen.getByTestId('cinema-play-toggle')).toBeInTheDocument();
    expect(screen.getByTestId('note-guided-discovery')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'นอกวง A และ B' }));
    expect(screen.getByText(/ปลดล็อกความเข้าใจเชิงภาพแล้ว!/)).toBeInTheDocument();

    // Switch to step-by-step focus mode
    await user.click(screen.getByTestId('note-mode-brilliant'));
    expect(screen.getByTestId('brilliant-lesson-player')).toBeInTheDocument();
    expect(screen.getByTestId('brilliant-next-stage-btn')).toBeInTheDocument();

    // Advance stage cleanly
    await user.click(screen.getByTestId('brilliant-next-stage-btn'));
    expect(screen.getByTestId('brilliant-lesson-player')).toBeInTheDocument();
  });

  it('renders 6-chapter ม.4 Visual Proof Cinema Showcase on /labs gallery and switches across chapters cleanly', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={[ROUTES.LABS]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    expect(screen.getByTestId('labs-cinema-showcase')).toBeInTheDocument();
    expect(screen.getByTestId('visual-proof-cinema-sets')).toBeInTheDocument();

    for (const topicId of ['logic', 'real-numbers', 'functions-quadratic', 'exp-log', 'conics'] as const) {
      await user.click(screen.getByTestId(`labs-cinema-tab-${topicId}`));
      expect(screen.getByTestId(`visual-proof-cinema-${topicId}`)).toBeInTheDocument();
    }
  });
});

describe('Zero Brand-Leak & ม.4 Integrity Guard', () => {
  const GUARDED_ROUTES: readonly string[] = [
    '/',
    '/notes/sets/sets-operations',
    '/notes/logic/logic-propositions-tables',
    '/notes/real-numbers/real-inequalities-sign-chart',
    '/notes/exp-log/exp-powers-graphs',
    '/labs',
    '/practice',
    '/formulas',
    '/diagnostic',
    '/pricing',
    '/mock',
    '/progress',
  ];

  it('enforces zero third-party brand leaks, zero .katex-error, and strictly sequential headings across all 12 flagship ม.4 routes', () => {
    for (const route of GUARDED_ROUTES) {
      const { container, unmount } = render(
        <MemoryRouter initialEntries={[route]}>
          <AppRoutes />
        </MemoryRouter>,
      );

      assertRouteHeadingAndMathIntegrity(container, route);
      unmount();
    }
  });
});
