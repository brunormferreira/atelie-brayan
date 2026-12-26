import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AudioService } from '../../../core/audio/audio.service';
import { findActivity, NumberPuzzle } from '../data/activities';
import { NumbersBoard } from './numbers-board';

function puzzle(id: string): NumberPuzzle {
  const found = findActivity('numeros')?.challenges.find((item) => item.id === id);
  if (!found || !('points' in found)) {
    throw new Error(`Desafio de números "${id}" não encontrado`);
  }
  return found;
}

describe('NumbersBoard', () => {
  let fixture: ComponentFixture<NumbersBoard>;
  let audio: { play: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    audio = { play: vi.fn() };
    await TestBed.configureTestingModule({
      imports: [NumbersBoard],
      providers: [{ provide: AudioService, useValue: audio }],
    }).compileComponents();

    fixture = TestBed.createComponent(NumbersBoard);
    fixture.componentRef.setInput('puzzle', puzzle('casinha'));
    fixture.detectChanges();
  });

  afterEach(() => {
    fixture.destroy();
    vi.useRealTimers();
  });

  function button(number: number): HTMLButtonElement {
    return fixture.nativeElement.querySelector(
      `button[aria-label="Número ${number}"]`,
    ) as HTMLButtonElement;
  }

  function status(): string {
    return fixture.nativeElement.querySelector('.numbers__status')?.textContent?.trim() ?? '';
  }

  it('mostra os cinco números e pede para começar pelo 1', () => {
    const buttons = fixture.nativeElement.querySelectorAll('.number-dot');
    expect(buttons).toHaveLength(5);
    expect((buttons[0] as HTMLElement).textContent?.trim()).toBe('1');
    expect(status()).toBe('Toque no número 1 para começar.');
    expect(button(1).classList.contains('number-dot--next')).toBe(true);
    expect(fixture.nativeElement.querySelector('.number-art__guide')).not.toBeNull();
  });

  it('aceita tentativas tranquilas, mantém o que já foi ligado e completa o desenho', () => {
    const solved = vi.fn();
    fixture.componentInstance.solved.subscribe(solved);

    button(3).click();
    fixture.detectChanges();
    expect(status()).toBe('Esse é o 3. Comece pelo 1.');
    expect(button(3).classList.contains('number-dot--wrong')).toBe(true);
    expect(button(1).getAttribute('aria-pressed')).toBe('false');

    button(1).click();
    fixture.detectChanges();
    expect(button(1).getAttribute('aria-pressed')).toBe('true');
    expect(button(1).classList.contains('number-dot--connected')).toBe(true);
    expect(status()).toBe('Agora toque no número 2.');

    button(2).click();
    button(4).click();
    fixture.detectChanges();
    expect(status()).toBe('Esse é o 4. Agora procure o 3.');
    expect(button(2).getAttribute('aria-pressed')).toBe('true');

    button(3).click();
    button(4).click();
    button(5).click();
    fixture.detectChanges();

    expect(solved).toHaveBeenCalledOnce();
    expect(status()).toBe('Pronto! Você ligou de 1 a 5.');
    expect(fixture.nativeElement.querySelector('.numbers__board--done')).not.toBeNull();
    expect(fixture.nativeElement.querySelector('.number-art__fill')).not.toBeNull();
    expect(fixture.nativeElement.querySelector('.number-art__trace')).not.toBeNull();
    for (let number = 1; number <= 5; number += 1) {
      expect(button(number).disabled).toBe(true);
    }
    expect(audio.play).toHaveBeenCalledWith('fill', { step: 4 });
  });

  it('mostra o caminho passo a passo como alternativa ao toque', async () => {
    vi.useFakeTimers();
    const solved = vi.fn();
    fixture.componentInstance.solved.subscribe(solved);
    const show = fixture.nativeElement.querySelector('.numbers__show') as HTMLButtonElement;

    show.click();
    fixture.detectChanges();
    expect(show.disabled).toBe(true);
    expect(show.textContent).toContain('Mostrando…');

    await vi.advanceTimersByTimeAsync(300);
    fixture.detectChanges();
    expect(button(1).getAttribute('aria-pressed')).toBe('true');
    expect(solved).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(430 * 4 + 10);
    fixture.detectChanges();

    expect(solved).toHaveBeenCalledOnce();
    expect(status()).toBe('Pronto! Você ligou de 1 a 5.');
    expect(show.textContent).toContain('Mostrar o caminho');
  });

  it('revela o desenho completo em cada um dos seis desafios', () => {
    const ids = ['casinha', 'foguete', 'barquinho', 'peixinho', 'gatinho', 'balao'];
    const solved = vi.fn();
    let expectedSolved = 0;

    for (const id of ids) {
      fixture.destroy();
      fixture = TestBed.createComponent(NumbersBoard);
      fixture.componentRef.setInput('puzzle', puzzle(id));
      fixture.componentInstance.solved.subscribe(solved);
      fixture.detectChanges();

      for (let number = 1; number <= 5; number += 1) {
        button(number).click();
      }
      fixture.detectChanges();

      expectedSolved += 1;
      expect(fixture.nativeElement.querySelector('.numbers__board--done'), id).not.toBeNull();
      expect(fixture.nativeElement.querySelector('.number-art__fill'), id).not.toBeNull();
      expect(
        fixture.nativeElement.querySelectorAll('.number-art__detail > *').length,
        id,
      ).toBeGreaterThan(0);
      expect(solved, id).toHaveBeenCalledTimes(expectedSolved);
      expect(status()).toBe('Pronto! Você ligou de 1 a 5.');
    }
  });
});
