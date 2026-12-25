import { ComponentFixture, TestBed } from '@angular/core/testing';
import { COLORING_PAGES } from '../data/coloring-pages';
import { ColoringArt, RegionTap } from './coloring-art';

const peixe = COLORING_PAGES.find((page) => page.id === 'peixe');
if (!peixe) {
  throw new Error('Figura de teste "peixe" não encontrada');
}

describe('ColoringArt', () => {
  let fixture: ComponentFixture<ColoringArt>;
  let component: ColoringArt;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ColoringArt] }).compileComponents();

    fixture = TestBed.createComponent(ColoringArt);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('page', peixe);
    fixture.detectChanges();
  });

  function region(id: string): SVGElement {
    const element = fixture.nativeElement.querySelector(`[data-region="${id}"]`);
    if (!element) {
      throw new Error(`Região "${id}" não encontrada`);
    }
    return element as SVGElement;
  }

  it('renders SVG regions as keyboard-accessible buttons', () => {
    const body = region('corpo');

    expect(body.getAttribute('role')).toBe('button');
    expect(body.getAttribute('tabindex')).toBe('0');
    expect(body.getAttribute('aria-label')).toBe('Corpo, sem cor');
    expect(body.getAttribute('fill')).toBe('#ffffff');
  });

  it('announces the chosen color in the region label', () => {
    fixture.componentRef.setInput('fills', { corpo: '#ff5d6c' });
    fixture.detectChanges();

    const body = region('corpo');
    expect(body.getAttribute('fill')).toBe('#ff5d6c');
    expect(body.getAttribute('aria-label')).toBe('Corpo, Vermelho');
  });

  it('emits a region tap from pointer and keyboard activation', () => {
    const taps: RegionTap[] = [];
    component.regionTap.subscribe((tap) => taps.push(tap));

    const body = region('corpo');
    body.dispatchEvent(
      new MouseEvent('pointerdown', { bubbles: true, button: 0, clientX: 120, clientY: 80 }),
    );
    expect(taps).toEqual([{ regionId: 'corpo', x: 120, y: 80 }]);

    const fin = region('barbatana-cima');
    fin.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    expect(taps.at(-1)?.regionId).toBe('barbatana-cima');
  });

  it('removes interactive semantics from preview artwork', () => {
    fixture.componentRef.setInput('interactive', false);
    fixture.detectChanges();

    const body = region('corpo');
    expect(body.hasAttribute('role')).toBe(false);
    expect(body.hasAttribute('tabindex')).toBe(false);
    expect(body.getAttribute('aria-label')).toBeNull();
  });
});
