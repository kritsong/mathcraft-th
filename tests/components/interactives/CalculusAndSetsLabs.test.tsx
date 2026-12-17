import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LogicLab, SetsVennLab } from '../../../src/features/interactives';

describe('M.4 Term 1 Lab — SetsVennLab (lab-sets)', () => {
  it('evaluates De Morgan equivalence, clickable/keyboard SVG regions, 3-set inclusion-exclusion preset, and Thai syntax errors', async () => {
    const user = userEvent.setup();
    const { container } = render(<SetsVennLab />);

    expect(screen.getByTestId('lab-sets')).toHaveAttribute('data-lab-ready', 'true');
    // Default 2-set mode: 4 atomic regions (00..11)
    for (const bits of ['00', '01', '10', '11']) {
      expect(screen.getAllByTestId(`lab-sets-region-${bits}`)).toHaveLength(1);
      expect(screen.getAllByTestId(`lab-sets-count-${bits}`)).toHaveLength(1);
    }

    // De Morgan equivalence via presets: (A ∪ B)' and A' ∩ B' yield identical bitmask 0x01 (00)
    await user.click(screen.getByTestId('lab-sets-preset-demorgan-union'));
    const mask1 = screen.getByTestId('lab-sets-output-bitmask').textContent;
    expect(mask1).toContain('0x01');

    await user.click(screen.getByTestId('lab-sets-preset-demorgan-inter'));
    const mask2 = screen.getByTestId('lab-sets-output-bitmask').textContent;
    expect(mask2).toBe(mask1);

    // Syntax error preserves last valid bitmask (0x01) and shows lab-sets-error
    const exprInput = screen.getByTestId('lab-sets-expr-input');
    fireEvent.change(exprInput, { target: { value: 'A ∪ (B' } });
    expect(screen.getByTestId('lab-sets-error')).toBeInTheDocument();
    expect(screen.getByTestId('lab-sets-output-bitmask').textContent).toBe(mask1);

    // Keyboard toggle on atomic region 01 clears error and updates bitmask (0x01 ^ 0x02 = 0x03)
    const region01 = screen.getByTestId('lab-sets-region-01');
    fireEvent.keyDown(region01, { key: 'Enter' });
    expect(screen.queryByTestId('lab-sets-error')).not.toBeInTheDocument();
    expect(screen.getByTestId('lab-sets-output-bitmask')).toHaveTextContent('0x03');

    // 3-set preset: A - (B ∪ C) -> cardinality 2, 8 atomic regions
    await user.click(screen.getByTestId('lab-sets-preset-tcas68-q29'));
    for (const bits of ['000', '001', '010', '011', '100', '101', '110', '111']) {
      expect(screen.getAllByTestId(`lab-sets-region-${bits}`)).toHaveLength(1);
      expect(screen.getAllByTestId(`lab-sets-count-${bits}`)).toHaveLength(1);
    }
    expect(screen.getByTestId('lab-sets-output-cardinality')).toHaveTextContent('2');
    expect(screen.getByTestId('lab-sets-output-bitmask')).toHaveTextContent('0x02');
    expect(screen.getByTestId('lab-sets-output-inclusion-exclusion')).toHaveTextContent('40');

    // Editable region count updates live cardinality immediately
    const count001 = screen.getByTestId('lab-sets-count-001');
    fireEvent.change(count001, { target: { value: '7' } });
    expect(screen.getByTestId('lab-sets-output-cardinality')).toHaveTextContent('7');

    expect(container.querySelectorAll('.katex-error')).toHaveLength(0);
    expect(container.textContent).not.toMatch(/\bNaN\b|\bInfinity\b/);
  });

  it('enforces valid HTML5 <dl>, interactive SVG role="group", and unoccluded outer Venn rect (00 / 000) across SetsVennLab and LogicLab', async () => {
    const user = userEvent.setup();

    // LogicLab: valid HTML5 <dl>, interactive SVG role="group", zero KaTeX error
    const { container: logicContainer, unmount: unmountLogic } = render(<LogicLab />);
    expect(logicContainer.querySelectorAll('dl > div > :not(dt):not(dd)')).toHaveLength(0);
    expect(logicContainer.querySelector('svg.lab-svg')).toHaveAttribute('role', 'group');
    expect(logicContainer.querySelectorAll('.katex-error')).toHaveLength(0);
    unmountLogic();

    // SetsVennLab: interactive SVG role="group", valid <dl>, outer 00 & 000 are dedicated unoccluded <rect>s
    const { container: setsContainer } = render(<SetsVennLab />);
    expect(setsContainer.querySelectorAll('dl > div > :not(dt):not(dd)')).toHaveLength(0);
    expect(setsContainer.querySelector('svg.lab-svg')).toHaveAttribute('role', 'group');

    const outer2 = screen.getByTestId('lab-sets-region-00');
    expect(outer2.tagName.toLowerCase()).toBe('rect');
    expect(outer2).toHaveAttribute('role', 'button');
    expect(outer2).toHaveAttribute('aria-pressed', 'false');
    await user.click(outer2);
    expect(outer2).toHaveAttribute('aria-pressed', 'true');

    await user.click(screen.getByTestId('lab-sets-mode-3'));
    expect(setsContainer.querySelectorAll('dl > div > :not(dt):not(dd)')).toHaveLength(0);
    expect(screen.getAllByTestId('lab-sets-region-000')).toHaveLength(1);
    const outer3 = screen.getByTestId('lab-sets-region-000');
    expect(outer3.tagName.toLowerCase()).toBe('rect');
    expect(outer3).toHaveAttribute('role', 'button');
    // Bit 0 remained active across 2-set -> 3-set switch; Space toggles off, Enter toggles back on
    expect(outer3).toHaveAttribute('aria-pressed', 'true');
    fireEvent.keyDown(outer3, { key: ' ' });
    expect(outer3).toHaveAttribute('aria-pressed', 'false');
    fireEvent.keyDown(outer3, { key: 'Enter' });
    expect(outer3).toHaveAttribute('aria-pressed', 'true');
  });
});
