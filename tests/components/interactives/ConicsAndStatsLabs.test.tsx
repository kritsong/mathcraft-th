import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ConicsLab, RealNumbersLab } from '../../../src/features/interactives';

describe('M.4 Term 2 Lab — ConicsLab (lab-conics)', () => {
  it('verifies Ellipse, Circle, 2-branch Hyperbola, IPST 4c Parabola, and Point-to-Line Distance', async () => {
    const user = userEvent.setup();
    const { container } = render(<ConicsLab />);

    expect(screen.getByTestId('lab-conics')).toHaveAttribute('data-lab-ready', 'true');
    // Default ellipse-default: h=1, k=-2, a=5, b=3 -> foci (-3,-2), (5,-2), e=0.80, L=3.60, PF1+PF2=10.00
    expect(screen.getByTestId('lab-conics-output-foci')).toHaveTextContent('(-3, -2), (5, -2)');
    expect(screen.getByTestId('lab-conics-output-vertices')).toHaveTextContent('(-4, -2), (6, -2)');
    expect(screen.getByTestId('lab-conics-output-eccentricity')).toHaveTextContent('0.80');
    expect(screen.getByTestId('lab-conics-output-latus-rectum')).toHaveTextContent('3.60');
    expect(screen.getByTestId('lab-conics-output-focal-property')).toHaveTextContent('10.00 = 2a');

    // Ellipse a = b -> circle notice
    await user.click(screen.getByTestId('lab-conics-preset-ellipse-circle'));
    expect(screen.getByTestId('lab-conics-output-eccentricity')).toHaveTextContent('0');

    // Hyperbola 3-4-5: TWO separate branch SVG <path> elements, e = 1.6667, |PF1-PF2| = 6.00
    await user.click(screen.getByTestId('lab-conics-preset-hyperbola-345'));
    expect(screen.getByTestId('lab-conics-hyperbola-branch-1')).toBeInTheDocument();
    expect(screen.getByTestId('lab-conics-hyperbola-branch-2')).toBeInTheDocument();
    expect(screen.getByTestId('lab-conics-output-foci')).toHaveTextContent('(-5, 0), (5, 0)');
    expect(screen.getByTestId('lab-conics-output-eccentricity')).toHaveTextContent('1.6667');
    expect(screen.getByTestId('lab-conics-output-focal-property')).toHaveTextContent('6.00 = 2a');

    // Orientation toggle flips hyperbola foci to vertical
    await user.click(screen.getByTestId('lab-conics-orientation-toggle'));
    expect(screen.getByTestId('lab-conics-output-foci')).toHaveTextContent('(0, -5), (0, 5)');

    // Parabola IPST 4c preset
    await user.click(screen.getByTestId('lab-conics-preset-parabola-up'));
    expect(screen.getByTestId('lab-conics-output-foci')).toHaveTextContent('(0, 2)');
    expect(screen.getByTestId('lab-conics-output-latus-rectum')).toHaveTextContent('8');
    expect(screen.getByTestId('lab-conics-output-eccentricity')).toHaveTextContent('1');
    expect(screen.queryByTestId('lab-conics-slider-b')).not.toBeInTheDocument();

    // Point-to-Line Distance preset (3x + 4y - 10 = 0, P(2, 6) -> d = 4)
    await user.click(screen.getByTestId('lab-conics-preset-line-dist-345'));
    expect(screen.getByTestId('lab-conics-output-focal-property')).toHaveTextContent('d = 4');
    expect(screen.getByTestId('lab-conics-orientation-toggle')).toBeDisabled();

    // Circle tab
    await user.click(screen.getByTestId('lab-conics-type-circle'));
    expect(screen.getByTestId('lab-conics-output-eccentricity')).toHaveTextContent('0');

    expect(container.querySelectorAll('.katex-error')).toHaveLength(0);
    expect(container.textContent).not.toMatch(/\bNaN\b|\bInfinity\b/);
  });

  it('enforces isotropic Conics SVG, tabpanel wiring, bounded dynamic ARIA, End/Shift/Home keys, and valid <dl> across ConicsLab and RealNumbersLab', async () => {
    const user = userEvent.setup();

    const assertSlidersValid = (root: HTMLElement) => {
      const sliders = root.querySelectorAll<HTMLElement>('input[type="range"], [role="slider"]');
      expect(sliders.length).toBeGreaterThan(0);
      sliders.forEach((el) => {
        const min = Number(el.getAttribute('aria-valuemin'));
        const max = Number(el.getAttribute('aria-valuemax'));
        const now = Number(el.getAttribute('aria-valuenow'));
        const text = el.getAttribute('aria-valuetext') ?? '';
        expect(Number.isFinite(min) && Number.isFinite(max) && Number.isFinite(now)).toBe(true);
        expect(now).toBeGreaterThanOrEqual(min);
        expect(now).toBeLessThanOrEqual(max);
        expect(text.trim().length).toBeGreaterThan(0);
      });
    };

    // ConicsLab
    const { container: conicsContainer, unmount: unmountConics } = render(<ConicsLab />);
    const conicsSvg = conicsContainer.querySelector('svg.lab-svg')!;
    expect(conicsSvg).toHaveAttribute('role', 'group');
    expect(conicsSvg).toHaveAttribute('viewBox', '0 0 462 456');

    // WAI-ARIA tablist <-> tabpanel wiring
    const tabpanel = conicsContainer.querySelector('[role="tabpanel"]');
    expect(tabpanel).not.toBeNull();
    const activeTab = screen.getByTestId('lab-conics-type-ellipse');
    expect(activeTab).toHaveAttribute('aria-controls', tabpanel!.getAttribute('id'));
    expect(tabpanel).toHaveAttribute('aria-labelledby', activeTab.getAttribute('id'));

    // Ellipse a=b circle preset: valid <dl> and truly circular rx === ry
    await user.click(screen.getByTestId('lab-conics-preset-ellipse-circle'));
    expect(conicsContainer.querySelectorAll('dl > div > :not(dt):not(dd)')).toHaveLength(0);
    const ellShape = conicsSvg.querySelector('ellipse')!;
    expect(Number(ellShape.getAttribute('rx'))).toBeCloseTo(Number(ellShape.getAttribute('ry')), 6);

    // 30x ArrowRight on locus handle stays wrapped inside [-180, 180]
    const locusHandle = screen.getByTestId('lab-conics-locus-handle');
    for (let i = 0; i < 30; i++) {
      fireEvent.keyDown(locusHandle, { key: 'ArrowRight' });
    }
    assertSlidersValid(conicsContainer);
    fireEvent.keyDown(locusHandle, { key: 'Home' });
    expect(locusHandle).toHaveAttribute('aria-valuenow', '0');
    fireEvent.keyDown(locusHandle, { key: 'End' });
    expect(locusHandle).toHaveAttribute('aria-valuenow', '180');

    // Center handle End key moves h to centerBound (5)
    const centerHandle = screen.getByTestId('lab-conics-center-handle');
    fireEvent.keyDown(centerHandle, { key: 'End' });
    expect(centerHandle).toHaveAttribute('aria-valuenow', '5');

    // Hyperbola & Parabola dynamic ARIA ranges on locus handle
    await user.click(screen.getByTestId('lab-conics-preset-hyperbola-345'));
    const hypLocus = screen.getByTestId('lab-conics-locus-handle');
    expect(hypLocus).toHaveAttribute('aria-valuemin', '-120');
    expect(hypLocus).toHaveAttribute('aria-valuemax', '120');
    fireEvent.keyDown(hypLocus, { key: 'ArrowRight', shiftKey: true });
    assertSlidersValid(conicsContainer);

    await user.click(screen.getByTestId('lab-conics-preset-parabola-up'));
    const paraLocus = screen.getByTestId('lab-conics-locus-handle');
    expect(paraLocus).toHaveAttribute('aria-valuemin', '-6');
    expect(paraLocus).toHaveAttribute('aria-valuemax', '6');
    fireEvent.keyDown(paraLocus, { key: 'Home' });
    expect(paraLocus).toHaveAttribute('aria-valuenow', '0');
    assertSlidersValid(conicsContainer);

    // Circle tab renders strictly isotropic rx === ry
    await user.click(screen.getByTestId('lab-conics-type-circle'));
    const circleShape = conicsSvg.querySelector('ellipse')!;
    expect(Number(circleShape.getAttribute('rx'))).toBeCloseTo(Number(circleShape.getAttribute('ry')), 6);

    // Point-to-Line Distance tab: all 5 sliders valid ARIA & valid <dl>
    await user.click(screen.getByTestId('lab-conics-preset-line-dist-345'));
    expect(conicsContainer.querySelectorAll('dl > div > :not(dt):not(dd)')).toHaveLength(0);
    assertSlidersValid(conicsContainer);
    unmountConics();

    // RealNumbersLab: valid <dl>, interactive SVG role="group", and valid ARIA sliders in both modes
    const { container: realContainer } = render(<RealNumbersLab />);
    expect(realContainer.querySelectorAll('dl > div > :not(dt):not(dd)')).toHaveLength(0);
    expect(realContainer.querySelector('svg.lab-svg')).toHaveAttribute('role', 'group');
    assertSlidersValid(realContainer);

    await user.click(screen.getByTestId('lab-real-numbers-preset-abs-less'));
    expect(realContainer.querySelectorAll('dl > div > :not(dt):not(dd)')).toHaveLength(0);
    assertSlidersValid(realContainer);
  });
});
