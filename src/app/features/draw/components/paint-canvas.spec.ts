import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { PaintCanvas } from './paint-canvas';
import { StudioStore } from '../state/studio.store';

describe('PaintCanvas', () => {
  let fixture: ComponentFixture<PaintCanvas>;
  let canvas: PaintCanvas;
  let store: StudioStore;

  beforeEach(async () => {
    localStorage.clear();

    const gradient = { addColorStop: vi.fn() };
    const context = new Proxy(
      {},
      {
        get: (_target, property) =>
          property === 'createLinearGradient' ? () => gradient : vi.fn(),
        set: () => true,
      },
    );

    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(
      context as unknown as CanvasRenderingContext2D,
    );
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({
      width: 320,
      height: 240,
      x: 0,
      y: 0,
      top: 0,
      left: 0,
      right: 320,
      bottom: 240,
      toJSON: () => ({}),
    } as DOMRect);
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe(): void {}
        unobserve(): void {}
        disconnect(): void {}
      },
    );
    vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: false }));

    await TestBed.configureTestingModule({
      imports: [PaintCanvas],
      providers: [StudioStore],
    }).compileComponents();

    fixture = TestBed.createComponent(PaintCanvas);
    store = TestBed.inject(StudioStore);
    canvas = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  afterEach(() => {
    TestBed.resetTestingModule();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('resolves an active sweep when destroyed', async () => {
    store.addStroke({
      id: 'one',
      tool: 'brush',
      color: '#ff5d6c',
      width: 0.02,
      points: [{ x: 0.2, y: 0.3 }],
    });

    const sweep = canvas.sweepClear();
    let settled = false;
    void sweep.then(() => {
      settled = true;
    });

    await Promise.resolve();
    expect(settled).toBe(false);

    fixture.destroy();
    await expect(sweep).resolves.toBeUndefined();
    expect(store.hasArtwork()).toBe(false);
  });
});
