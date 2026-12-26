import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AudioService } from '../../../core/audio/audio.service';
import { findActivity, TraceChallenge } from '../data/activities';
import { buildTrail, smoothPathPoints } from '../utils/trace-path';
import { TraceBoard } from './trace-board';

function traceChallenge(id: string): TraceChallenge {
  const found = findActivity('caminho')?.challenges.find((item) => item.id === id);
  if (!found || !('waypoints' in found)) {
    throw new Error(`Desafio de caminho "${id}" não encontrado`);
  }
  return found;
}

describe('TraceBoard', () => {
  let fixture: ComponentFixture<TraceBoard>;
  let audio: { play: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    audio = { play: vi.fn() };
    vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: false }));

    await TestBed.configureTestingModule({
      imports: [TraceBoard],
      providers: [{ provide: AudioService, useValue: audio }],
    }).compileComponents();

    fixture = TestBed.createComponent(TraceBoard);
    fixture.componentRef.setInput('challenge', traceChallenge('flor'));
    fixture.detectChanges();
  });

  afterEach(() => {
    fixture.destroy();
    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  function status(): string {
    return fixture.nativeElement.querySelector('.trace__status')?.textContent?.trim() ?? '';
  }

  function board(): HTMLElement {
    return fixture.nativeElement.querySelector('.trace__board') as HTMLElement;
  }

  it('pede para começar na bolinha quando o dedo toca longe do início', () => {
    const rect = vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({
      width: 500,
      height: 500,
      left: 0,
      top: 0,
      right: 500,
      bottom: 500,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    } as DOMRect);

    const event = new Event('pointerdown', { bubbles: true, cancelable: true });
    Object.defineProperties(event, {
      clientX: { value: 450 },
      clientY: { value: 50 },
      pointerId: { value: 1 },
    });
    board().dispatchEvent(event);
    fixture.detectChanges();

    expect(rect).toHaveBeenCalled();
    expect(board().classList.contains('trace__board--active')).toBe(false);
    expect(status()).toContain('Comece na bolinha do amigo');
  });

  it('acompanha o dedo pela linha e termina ao chegar ao fim', () => {
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({
      width: 500,
      height: 500,
      left: 0,
      top: 0,
      right: 500,
      bottom: 500,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    } as DOMRect);
    const solved = vi.fn();
    fixture.componentInstance.solved.subscribe(solved);

    const trail = buildTrail(smoothPathPoints(traceChallenge('flor').waypoints));
    const fire = (type: string, point: { x: number; y: number }, pointerId = 1): void => {
      const event = new Event(type, { bubbles: true, cancelable: true });
      Object.defineProperties(event, {
        clientX: { value: point.x * 5 },
        clientY: { value: point.y * 5 },
        pointerId: { value: pointerId },
      });
      board().dispatchEvent(event);
      fixture.detectChanges();
    };

    fire('pointerdown', trail.points[0]!);
    expect(board().classList.contains('trace__board--active')).toBe(true);

    // Um segundo dedo não interfere no traço em andamento.
    fire('pointermove', trail.points[0]!, 2);

    for (const point of trail.points) {
      fire('pointermove', point);
    }
    fire('pointerup', trail.points.at(-1)!);

    expect(board().classList.contains('trace__board--done')).toBe(true);
    expect(board().classList.contains('trace__board--active')).toBe(false);
    expect(status()).toContain('Você chegou');
    expect(solved).toHaveBeenCalledOnce();
    expect(audio.play).toHaveBeenCalledWith('tap');
  });

  it('mostra o caminho sozinho com o botão alternativo', async () => {
    vi.useFakeTimers();
    const solved = vi.fn();
    fixture.componentInstance.solved.subscribe(solved);
    const show = fixture.nativeElement.querySelector('.trace__show') as HTMLButtonElement;

    show.click();
    fixture.detectChanges();
    expect(show.disabled).toBe(true);
    expect(show.textContent).toContain('Mostrando…');
    expect(status()).toContain('Mostrando o caminho');

    await vi.advanceTimersByTimeAsync(35 * 18);
    fixture.detectChanges();
    expect(solved).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(35 * 18 + 80);
    fixture.detectChanges();

    expect(solved).toHaveBeenCalledOnce();
    expect(board().classList.contains('trace__board--done')).toBe(true);
    expect(status()).toContain('Você chegou');
  });

  it('completa na hora quando o sistema pede menos movimento', () => {
    vi.mocked(window.matchMedia).mockReturnValue({
      matches: true,
    } as MediaQueryList);
    const solved = vi.fn();
    fixture.componentInstance.solved.subscribe(solved);
    const show = fixture.nativeElement.querySelector('.trace__show') as HTMLButtonElement;

    show.click();
    fixture.detectChanges();

    expect(solved).toHaveBeenCalledOnce();
    expect(board().classList.contains('trace__board--done')).toBe(true);
    expect(fixture.nativeElement.querySelector('.trace__line')).not.toBeNull();
  });
});
