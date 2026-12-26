import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AudioService } from '../../../core/audio/audio.service';
import { ActivityChallenge, findActivity, MatchChallenge } from '../data/activities';
import { MatchBoard } from './match-board';

function challengeOf(activityId: string, challengeId: string): MatchChallenge {
  const found: ActivityChallenge | undefined = findActivity(activityId)?.challenges.find(
    (item) => item.id === challengeId,
  );
  if (!found || !('pairs' in found)) {
    throw new Error(`Desafio de ligar "${activityId}/${challengeId}" não encontrado`);
  }
  return found;
}

describe('MatchBoard', () => {
  let fixture: ComponentFixture<MatchBoard>;
  let audio: { play: ReturnType<typeof vi.fn> };

  function setup(challenge: MatchChallenge, mode: 'pairs' | 'count' = 'pairs'): void {
    fixture = TestBed.createComponent(MatchBoard);
    fixture.componentRef.setInput('challenge', challenge);
    fixture.componentRef.setInput('mode', mode);
    fixture.detectChanges();
  }

  function button(name: string): HTMLButtonElement {
    return fixture.nativeElement.querySelector(`button[aria-label="${name}"]`) as HTMLButtonElement;
  }

  function status(): string {
    return fixture.nativeElement.querySelector('.match__status')?.textContent?.trim() ?? '';
  }

  beforeEach(async () => {
    audio = { play: vi.fn() };
    await TestBed.configureTestingModule({
      imports: [MatchBoard],
      providers: [{ provide: AudioService, useValue: audio }],
    }).compileComponents();
  });

  afterEach(() => {
    fixture?.destroy();
  });

  it('mostra as duas colunas com os pares embaralhados', () => {
    setup(challengeOf('pares', 'bichos'));

    const cards = Array.from(
      fixture.nativeElement.querySelectorAll('.match-card') as NodeListOf<HTMLButtonElement>,
    );
    expect(cards).toHaveLength(6);
    expect(cards.map((card) => card.getAttribute('aria-label'))).toEqual([
      'Cachorro',
      'Gatinho',
      'Coelhinho',
      'Peixinho',
      'Cenourinha',
      'Ossinho',
    ]);
    expect(status()).toContain('Toque em uma figura');
  });

  it('seleciona, desmarca e aceita um novo toque depois de errar', () => {
    vi.useFakeTimers();
    try {
      setup(challengeOf('pares', 'bichos'));
      const solved = vi.fn();
      fixture.componentInstance.solved.subscribe(solved);

      const cachorro = button('Cachorro');
      const ossinho = button('Ossinho');
      const peixinho = button('Peixinho');

      cachorro.click();
      fixture.detectChanges();
      expect(cachorro.getAttribute('aria-pressed')).toBe('true');
      expect(status()).toContain('Agora toque no que combina');

      cachorro.click();
      fixture.detectChanges();
      expect(cachorro.getAttribute('aria-pressed')).toBe('false');

      cachorro.click();
      peixinho.click();
      fixture.detectChanges();
      expect(status()).toContain('Quase! Esse não é o par');
      expect(cachorro.classList.contains('match-card--wrong')).toBe(true);
      expect(peixinho.classList.contains('match-card--wrong')).toBe(true);
      expect(cachorro.disabled).toBe(false);
      expect(fixture.nativeElement.querySelectorAll('.match__line')).toHaveLength(0);

      vi.advanceTimersByTime(700);
      fixture.detectChanges();
      expect(cachorro.classList.contains('match-card--wrong')).toBe(false);

      cachorro.click();
      ossinho.click();
      fixture.detectChanges();
      expect(cachorro.disabled).toBe(true);
      expect(ossinho.disabled).toBe(true);
      expect(status()).toBe('Cachorro combina com ossinho!');
      expect(fixture.nativeElement.querySelectorAll('.match__line')).toHaveLength(1);
      expect(solved).not.toHaveBeenCalled();
    } finally {
      vi.useRealTimers();
    }
  });

  it('avisa quando todos os pares foram ligados', () => {
    setup(challengeOf('pares', 'frutas'));
    const solved = vi.fn();
    fixture.componentInstance.solved.subscribe(solved);

    button('Maçã').click();
    button('Vermelho').click();
    fixture.detectChanges();
    expect(status()).toBe('Maçã combina com vermelho!');

    button('Limão').click();
    button('Amarelo').click();
    button('Uva').click();
    button('Roxo').click();
    fixture.detectChanges();

    expect(status()).toBe('Você completou todos os pares!');
    expect(solved).toHaveBeenCalledOnce();
    expect(fixture.nativeElement.querySelectorAll('.match__line')).toHaveLength(3);
    expect(audio.play).toHaveBeenCalledWith('fill', { step: 2 });
  });

  it('conta os grupos e liga cada quantidade ao numeral', () => {
    setup(challengeOf('conte', 'ate-5'), 'count');
    const solved = vi.fn();
    fixture.componentInstance.solved.subscribe(solved);

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('.match--count')).not.toBeNull();
    expect(element.querySelectorAll('.match-card__label')).toHaveLength(0);
    expect(button('Grupo com 2 morangos')).toBeTruthy();
    expect(button('Grupo com 4 peixinhos')).toBeTruthy();
    expect(button('Grupo com 5 estrelinhas')).toBeTruthy();
    expect(
      Array.from(element.querySelectorAll('.match-card__cluster')).map(
        (cluster) => cluster.querySelectorAll('.match-card__item').length,
      ),
    ).toEqual([2, 4, 5]);
    expect(status()).toContain('Conte os grupinhos');

    button('Grupo com 2 morangos').click();
    button('Número 4').click();
    fixture.detectChanges();
    expect(status()).toContain('Esse número não combina');

    button('Grupo com 2 morangos').click();
    button('Número 2').click();
    fixture.detectChanges();
    expect(status()).toBe('2 morangos com o número 2!');

    button('Grupo com 4 peixinhos').click();
    button('Número 4').click();
    button('Grupo com 5 estrelinhas').click();
    button('Número 5').click();
    fixture.detectChanges();

    expect(status()).toBe('Você completou todos os pares!');
    expect(solved).toHaveBeenCalledOnce();
  });
});
