import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  ExpLogLab,
  LAB_CATALOG,
  LogicLab,
  RealNumbersLab,
  getLabByTopicId,
  getLabComponent,
  getLabDefinition,
  isLabId,
} from '../../../src/features/interactives';
import { EXP_LOG_SAFE_BASES, LAB_PRESETS_BY_ID } from '../../../src/features/interactives/labs/labMath';

function assertSvgAndDomClean(container: HTMLElement) {
  expect(container.querySelectorAll('.katex-error')).toHaveLength(0);
  expect(container.querySelectorAll('h1')).toHaveLength(0);
  expect(container.querySelectorAll('dl > div > :not(dt):not(dd)')).toHaveLength(0);
  expect(container.textContent ?? '').not.toMatch(/\bNaN\b|\bInfinity\b/);
  expect(container.textContent ?? '').not.toMatch(/3Blue1Brown|3b1b|Brilliant|SaveMyExams|TCAS|A-Level/i);

  const svg = container.querySelector('svg.lab-svg');
  expect(svg).not.toBeNull();
  expect(svg).toHaveAttribute('role', 'group');

  if (svg) {
    const elements = svg.querySelectorAll('*');
    elements.forEach((el) => {
      for (const attr of Array.from(el.attributes)) {
        expect(attr.value, `SVG attribute ${attr.name} on <${el.tagName}>`).not.toMatch(
          /\bNaN\b|\bInfinity\b/,
        );
      }
    });
  }
}

describe('InteractiveRegistry — M.4 IPST 2560 6-Lab Catalog', () => {
  it('registers all 6 Grade 10 (M.4) labs with valid term1/term2 metadata and presets', () => {
    expect(LAB_CATALOG).toHaveLength(6);

    const ids = LAB_CATALOG.map((lab) => lab.id);
    expect(ids).toEqual([
      'lab-sets',
      'lab-logic',
      'lab-real-numbers',
      'lab-quadratic',
      'lab-exp-log',
      'lab-conics',
    ]);

    for (const lab of LAB_CATALOG) {
      expect(lab.gradeLevel).toBe('ม.4');
      expect(isLabId(lab.id)).toBe(true);
      expect(getLabDefinition(lab.id)?.id).toBe(lab.id);
      expect(getLabByTopicId(lab.topicId)?.id).toBe(lab.id);
      expect(typeof getLabComponent(lab.id)).toBe('function');
      expect(lab.presets).toBe(LAB_PRESETS_BY_ID[lab.id]);
      expect(lab.presets.length).toBeGreaterThanOrEqual(4);
      expect(`${lab.titleTh} ${lab.shortDescriptionTh} ${lab.highlightsTh.join(' ')}`).not.toMatch(
        /3Blue1Brown|3b1b|Brilliant|SaveMyExams|TCAS|A-Level/i,
      );
    }

    expect(getLabDefinition('lab-sets')?.examTrack).toBe('term1');
    expect(getLabDefinition('lab-logic')?.examTrack).toBe('term1');
    expect(getLabDefinition('lab-real-numbers')?.examTrack).toBe('term1');
    expect(getLabDefinition('lab-quadratic')?.examTrack).toBe('term2');
    expect(getLabDefinition('lab-exp-log')?.examTrack).toBe('term2');
    expect(getLabDefinition('lab-conics')?.examTrack).toBe('term2');
  });
});

describe('M.4 Lab — LogicLab (lab-logic)', () => {
  it('supports p/q toggles, all 4 presets, active truth-table row, equivalence verdict, and quantifiers', async () => {
    const user = userEvent.setup();
    const { container } = render(<LogicLab />);

    expect(screen.getByTestId('lab-logic')).toHaveAttribute('data-lab-ready', 'true');
    assertSvgAndDomClean(container);

    // Default implication preset: p=T, q=F -> LHS=F, RHS=F, equivalent
    expect(screen.getByTestId('lab-logic-output-lhs')).toHaveTextContent('เท็จ (F)');
    expect(screen.getByTestId('lab-logic-output-rhs')).toHaveTextContent('เท็จ (F)');
    expect(screen.getByTestId('lab-logic-output-verdict')).toHaveTextContent('สมมูลกันทุกกรณี');
    expect(screen.getByTestId('lab-logic-row-T-F')).toHaveAttribute('data-active', 'true');

    // Toggle q -> T via pill
    await user.click(screen.getByTestId('lab-logic-q-true'));
    expect(screen.getByTestId('lab-logic-output-lhs')).toHaveTextContent('จริง (T)');
    expect(screen.getByTestId('lab-logic-output-rhs')).toHaveTextContent('จริง (T)');
    expect(screen.getByTestId('lab-logic-row-T-T')).toHaveAttribute('data-active', 'true');

    // Switch presets: demorgan, contrapositive
    await user.click(screen.getByTestId('lab-logic-preset-demorgan'));
    expect(screen.getByTestId('lab-logic-verdict-banner')).toHaveTextContent('สัจนิรันดร์');
    assertSvgAndDomClean(container);

    await user.click(screen.getByTestId('lab-logic-preset-contrapositive'));
    expect(screen.getByTestId('lab-logic-verdict-banner')).toHaveTextContent('สมมูลกันทุกกรณี');
    assertSvgAndDomClean(container);

    // Select non-equivalent converse trap
    await user.selectOptions(screen.getByTestId('lab-logic-pair-select'), 'converse-trap');
    expect(screen.getByTestId('lab-logic-output-verdict')).toHaveTextContent('ไม่สมมูลกัน');
    assertSvgAndDomClean(container);

    // Switch to quantifier preset on U = {-2, -1, 0, 1, 2}
    await user.click(screen.getByTestId('lab-logic-preset-quantifier'));
    expect(screen.getByTestId('lab-logic-output-forall')).toHaveTextContent('เท็จ (F)');
    expect(screen.getByTestId('lab-logic-output-exists')).toHaveTextContent('จริง (T)');
    assertSvgAndDomClean(container);

    // Change predicate to x^2 >= 0 -> both ∀x and ∃x are T
    await user.selectOptions(screen.getByTestId('lab-logic-predicate-select'), 'x2-ge-0');
    expect(screen.getByTestId('lab-logic-output-forall')).toHaveTextContent('จริง (T)');
    expect(screen.getByTestId('lab-logic-output-exists')).toHaveTextContent('จริง (T)');
    assertSvgAndDomClean(container);
  });

  it('renders cleanly in compact embedded mode without skipped headings', () => {
    const { container } = render(<LogicLab initialPresetId="demorgan" compact />);
    expect(screen.getByTestId('lab-logic')).toHaveAttribute('data-lab-ready', 'true');
    expect(container.querySelectorAll('h1, h2')).toHaveLength(0);
    expect(container.querySelectorAll('h3').length).toBeGreaterThanOrEqual(1);
    assertSvgAndDomClean(container);
  });
});

describe('M.4 Lab — RealNumbersLab (lab-real-numbers)', () => {
  it('verifies cubic sign chart, even-power sign preservation, isolated root, and absolute value modes', async () => {
    const user = userEvent.setup();
    const { container } = render(<RealNumbersLab />);

    expect(screen.getByTestId('lab-real-numbers')).toHaveAttribute('data-lab-ready', 'true');
    assertSvgAndDomClean(container);

    // Default cubic-sign: (x+3)(x-1)(x-4) <= 0
    expect(screen.getByTestId('lab-real-numbers-output-signs')).toHaveTextContent('− | + | − | +');
    expect(container.textContent).toContain('(-∞, -3] ∪ [1, 4]');

    // Even-power preset: (x+2)(x-1)^2(x-4) > 0 -> sign stays '-' across x=1!
    await user.click(screen.getByTestId('lab-real-numbers-preset-even-power'));
    expect(screen.getByTestId('lab-real-numbers-output-signs')).toHaveTextContent('+ | − | − | +');
    expect(container.textContent).toContain('(-∞, -2) ∪ (4, ∞)');
    assertSvgAndDomClean(container);

    // Switch operator to >= -> includes isolated point {1}
    await user.click(screen.getByTestId('lab-real-numbers-op-gte'));
    expect(container.textContent).toContain('(-∞, -2] ∪ {1} ∪ [4, ∞)');
    assertSvgAndDomClean(container);

    // Switch operator to <= -> merges (-2, 1) + {1} + (1, 4) into [-2, 4]
    await user.click(screen.getByTestId('lab-real-numbers-op-lte'));
    expect(container.textContent).toContain('[-2, 4]');
    assertSvgAndDomClean(container);

    // Preset abs-less: |x - 2| < 3 -> (-1, 5)
    await user.click(screen.getByTestId('lab-real-numbers-preset-abs-less'));
    expect(container.textContent).toContain('(-1, 5)');
    assertSvgAndDomClean(container);

    // Preset abs-greater: |x + 1| >= 2 -> (-∞, -3] ∪ [1, ∞)
    await user.click(screen.getByTestId('lab-real-numbers-preset-abs-greater'));
    expect(container.textContent).toContain('(-∞, -3] ∪ [1, ∞)');
    assertSvgAndDomClean(container);

    // Negative radius edge case (r = -1 with < -> empty set, zero NaN)
    fireEvent.change(screen.getByTestId('lab-real-numbers-slider-r'), { target: { value: '-1' } });
    await user.click(screen.getByTestId('lab-real-numbers-op-lt'));
    expect(container.textContent).toContain('∅');
    assertSvgAndDomClean(container);
  });
});

describe('M.4 Lab — ExpLogLab (lab-exp-log)', () => {
  it('verifies all presets, inverse reflection P <-> P prime, toggles, and zero NaN/Infinity across all bases', async () => {
    const user = userEvent.setup();
    const { container } = render(<ExpLogLab />);

    expect(screen.getByTestId('lab-exp-log')).toHaveAttribute('data-lab-ready', 'true');
    assertSvgAndDomClean(container);

    // Default growth-base2: a=2, t=1.5 -> increasing, P(1.5, 2.83), P'(2.83, 1.5)
    expect(screen.getByTestId('lab-explog-output-monotonicity')).toHaveTextContent('ฟังก์ชันเพิ่ม');
    expect(screen.getByTestId('lab-explog-output-point-p')).toHaveTextContent('(1.5, 2.83)');
    expect(screen.getByTestId('lab-explog-output-point-p-prime')).toHaveTextContent('(2.83, 1.5)');

    // Decay preset: a=0.5, t=-1 -> decreasing, P(-1, 2), P'(2, -1)
    await user.click(screen.getByTestId('lab-exp-log-preset-decay-half'));
    expect(screen.getByTestId('lab-explog-output-monotonicity')).toHaveTextContent('ฟังก์ชันลด');
    expect(screen.getByTestId('lab-explog-output-point-p')).toHaveTextContent('(-1, 2)');
    expect(screen.getByTestId('lab-explog-output-point-p-prime')).toHaveTextContent('(2, -1)');
    assertSvgAndDomClean(container);

    // Mirror-inverse and base-3 presets
    await user.click(screen.getByTestId('lab-exp-log-preset-mirror-inverse'));
    assertSvgAndDomClean(container);

    await user.click(screen.getByTestId('lab-exp-log-preset-base-3'));
    expect(screen.getByTestId('lab-explog-output-point-p')).toHaveTextContent('(1, 3)');
    expect(screen.getByTestId('lab-explog-output-point-p-prime')).toHaveTextContent('(3, 1)');
    assertSvgAndDomClean(container);

    // Sweep EVERY safe base index & extreme probe values -> zero NaN/Infinity and never a=1
    const baseSlider = screen.getByTestId('lab-explog-slider-base');
    const tSlider = screen.getByTestId('lab-explog-slider-t');
    for (let idx = 0; idx < EXP_LOG_SAFE_BASES.length; idx++) {
      expect(EXP_LOG_SAFE_BASES[idx]).not.toBe(1);
      fireEvent.change(baseSlider, { target: { value: String(idx) } });
      fireEvent.change(tSlider, { target: { value: '-2.5' } });
      assertSvgAndDomClean(container);
      fireEvent.change(tSlider, { target: { value: '2.5' } });
      assertSvgAndDomClean(container);
    }

    // Layer toggles hide/show curves cleanly
    await user.click(screen.getByTestId('lab-explog-toggle-exp'));
    expect(screen.queryByTestId('lab-explog-curve-exp')).not.toBeInTheDocument();
    await user.click(screen.getByTestId('lab-explog-toggle-log'));
    expect(screen.queryByTestId('lab-explog-curve-log')).not.toBeInTheDocument();
    assertSvgAndDomClean(container);
  });
});
