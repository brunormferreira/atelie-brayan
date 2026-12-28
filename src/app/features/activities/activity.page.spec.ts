import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { provideRouter, Router } from '@angular/router';
import { AudioService } from '../../core/audio/audio.service';
import { SpeechService } from '../../core/audio/speech.service';
import { FeedbackService } from '../../core/feedback/feedback.service';
import { ActivityPage } from './activity.page';
import { ActivitiesStore } from './state/activities.store';

describe('ActivityPage', () => {
  let fixture: ComponentFixture<ActivityPage>;
  let store: ActivitiesStore;
  let router: Router;
  let navigate: ReturnType<typeof vi.spyOn>;
  let audio: { play: ReturnType<typeof vi.fn> };
  let speech: {
    supported: boolean;
    speak: ReturnType<typeof vi.fn>;
    cancel: ReturnType<typeof vi.fn>;
  };
  let feedback: { celebrate: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    localStorage.clear();
    audio = { play: vi.fn() };
    speech = { supported: true, speak: vi.fn(), cancel: vi.fn() };
    feedback = { celebrate: vi.fn() };

    await TestBed.configureTestingModule({
      imports: [ActivityPage],
      providers: [
        provideRouter([]),
        { provide: AudioService, useValue: audio },
        { provide: SpeechService, useValue: speech },
        { provide: FeedbackService, useValue: feedback },
      ],
    }).compileComponents();

    store = TestBed.inject(ActivitiesStore);
    router = TestBed.inject(Router);
    navigate = vi.spyOn(router, 'navigate').mockResolvedValue(true);
  });

  afterEach(() => {
    fixture?.destroy();
    localStorage.clear();
    vi.restoreAllMocks();
  });

  function create(activityId: string, challengeId?: string): void {
    fixture = TestBed.createComponent(ActivityPage);
    fixture.componentRef.setInput('activityId', activityId);
    if (challengeId) {
      fixture.componentRef.setInput('challengeId', challengeId);
    }
    fixture.detectChanges();
  }

  function button(name: string): HTMLButtonElement {
    const element = fixture.nativeElement.querySelector(
      `button[aria-label="${name}"]`,
    ) as HTMLButtonElement | null;
    if (!element) {
      throw new Error(`Botão "${name}" não encontrado`);
    }
    return element;
  }

  it('abre um desafio de ligar pares, salva o progresso e permite repetir', () => {
    create('pares', 'bichos');

    expect(navigate).not.toHaveBeenCalled();
    expect(TestBed.inject(Title).getTitle()).toBe('Bichos e comidas · Pinta, Brayan!');
    expect(fixture.nativeElement.querySelector('h1')?.textContent).toContain('Quem combina?');
    expect(fixture.nativeElement.querySelector('.activity__prompt h2')?.textContent).toContain(
      'Bichos e comidas',
    );
    expect(fixture.nativeElement.querySelectorAll('.activity-step')).toHaveLength(3);

    const listen = button('Ouvir a instrução');
    listen.click();
    expect(speech.speak).toHaveBeenCalledWith('Toque em um bicho e depois na comida dele.');

    button('Cachorro').click();
    button('Ossinho').click();
    button('Gatinho').click();
    button('Peixinho').click();
    button('Coelhinho').click();
    button('Cenourinha').click();
    fixture.detectChanges();

    expect(store.isChallengeDone('pares', 'bichos')).toBe(true);
    expect(feedback.celebrate).toHaveBeenCalledWith(
      'Você juntou cada bicho à sua comida!',
      expect.any(Array),
    );
    expect(audio.play).toHaveBeenCalledWith('celebrate', { delay: 0.1 });

    const done = fixture.nativeElement.querySelector('.activity-done') as HTMLElement;
    expect(done).not.toBeNull();
    expect(done.textContent).toContain('Conseguiu!');
    expect(done.textContent).toContain('Você juntou cada bicho à sua comida!');
    const next = done.querySelector('.activity-done__next') as HTMLAnchorElement;
    expect(next.textContent).toContain('Próximo: Frutas e cores');
    expect(next.getAttribute('href')).toBe('/atividades/pares/frutas');
    expect(fixture.nativeElement.querySelectorAll('.activity-step--done')).toHaveLength(1);

    (done.querySelector('.activity-done__again') as HTMLButtonElement).click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.activity-done')).toBeNull();
    expect(fixture.nativeElement.querySelectorAll('.match__line')).toHaveLength(0);
    expect(button('Cachorro').disabled).toBe(false);
    expect(store.isChallengeDone('pares', 'bichos')).toBe(true);

    fixture.componentRef.setInput('challengeId', 'frutas');
    fixture.detectChanges();
    expect(TestBed.inject(Title).getTitle()).toBe('Frutas e cores · Pinta, Brayan!');
    expect(fixture.nativeElement.querySelector('.activity__prompt h2')?.textContent).toContain(
      'Frutas e cores',
    );
    expect(button('Maçã')).toBeTruthy();
    expect(fixture.nativeElement.querySelectorAll('.activity-step--done')).toHaveLength(1);
  });

  it('mostra o tabuleiro certo para cada tipo de atividade', () => {
    create('pares', 'bichos');
    expect(fixture.nativeElement.querySelector('app-match-board .match')).not.toBeNull();

    fixture.componentRef.setInput('activityId', 'conte');
    fixture.componentRef.setInput('challengeId', 'ate-3');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('app-match-board .match--count')).not.toBeNull();
    expect(button('Grupo com 1 pintinho')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('.match__status')?.textContent).toContain(
      'Conte os grupinhos',
    );

    fixture.componentRef.setInput('activityId', 'numeros');
    fixture.componentRef.setInput('challengeId', 'casinha');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('app-numbers-board')).not.toBeNull();
    expect(fixture.nativeElement.querySelector('app-match-board')).toBeNull();

    fixture.componentRef.setInput('activityId', 'caminho');
    fixture.componentRef.setInput('challengeId', 'flor');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('app-trace-board')).not.toBeNull();
    expect(fixture.nativeElement.querySelector('app-numbers-board')).toBeNull();
    expect(TestBed.inject(Title).getTitle()).toBe('Abelha e a flor · Pinta, Brayan!');

    fixture.componentRef.setInput('activityId', 'classificar');
    fixture.componentRef.setInput('challengeId', 'cores');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('app-sort-board .sort')).not.toBeNull();
    expect(fixture.nativeElement.querySelector('app-trace-board')).toBeNull();
    expect(fixture.nativeElement.querySelector('h1')?.textContent).toContain(
      'Classificar e guardar',
    );
    expect(TestBed.inject(Title).getTitle()).toBe('Por cor · Pinta, Brayan!');
    expect(fixture.nativeElement.querySelectorAll('.activity-step')).toHaveLength(4);
    expect(button('Maçã')).toBeTruthy();
    expect(button('Pote Vermelho')).toBeTruthy();

    fixture.componentRef.setInput('activityId', 'sequencias');
    fixture.componentRef.setInput('challengeId', 'padrao');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('app-sequence-board .seq')).not.toBeNull();
    expect(fixture.nativeElement.querySelector('app-sort-board')).toBeNull();
    expect(fixture.nativeElement.querySelector('h1')?.textContent).toContain('Sequências e noções');
    expect(TestBed.inject(Title).getTitle()).toBe('O que vem depois? · Pinta, Brayan!');
    expect(fixture.nativeElement.querySelectorAll('.activity-step')).toHaveLength(4);
    expect(fixture.nativeElement.querySelector('.activity__prompt-icon')?.textContent).toContain(
      '🍎',
    );
    expect(button('Maçã')).toBeTruthy();
    expect(button('Banana')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('button[aria-label="Número 1"]')).toBeNull();
  });

  it('conclui a sequência de frutas, salva o progresso e permite repetir', () => {
    create('sequencias', 'padrao');

    button('Maçã').click();
    fixture.detectChanges();

    expect(store.isChallengeDone('sequencias', 'padrao')).toBe(true);
    expect(feedback.celebrate).toHaveBeenCalledWith(
      'Você completou a sequência: maçã, banana, maçã, banana, maçã!',
      expect.any(Array),
    );
    expect(audio.play).toHaveBeenCalledWith('celebrate', { delay: 0.1 });

    const done = fixture.nativeElement.querySelector('.activity-done') as HTMLElement;
    expect(done).not.toBeNull();
    const next = done.querySelector('.activity-done__next') as HTMLAnchorElement;
    expect(next.textContent).toContain('Próximo: Do menor ao maior');
    expect(next.getAttribute('href')).toBe('/atividades/sequencias/tamanho');

    (done.querySelector('.activity-done__again') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.activity-done')).toBeNull();
    expect(button('Maçã').disabled).toBe(false);
    expect(button('Banana').disabled).toBe(false);
    expect(fixture.nativeElement.querySelector('.seq__slot')?.getAttribute('aria-label')).toContain(
      'Espaço vazio',
    );
    expect(fixture.nativeElement.querySelector('.seq__slot')?.textContent).toContain('?');
    expect(speech.cancel).toHaveBeenCalled();
  });

  it('conclui um desafio de classificar e guardar, salva o progresso e permite repetir', () => {
    create('classificar', 'cores');

    button('Maçã').click();
    button('Pote Vermelho').click();
    button('Peixinho').click();
    button('Pote Azul').click();
    button('Sol').click();
    button('Pote Amarelo').click();
    button('Coração').click();
    button('Pote Vermelho').click();
    button('Baleia').click();
    button('Pote Azul').click();
    button('Estrela').click();
    button('Pote Amarelo').click();
    fixture.detectChanges();

    expect(store.isChallengeDone('classificar', 'cores')).toBe(true);
    expect(feedback.celebrate).toHaveBeenCalledWith(
      'Tudo guardado por cor! Que organização.',
      expect.any(Array),
    );
    const done = fixture.nativeElement.querySelector('.activity-done') as HTMLElement;
    expect(done).not.toBeNull();
    const next = done.querySelector('.activity-done__next') as HTMLAnchorElement;
    expect(next.textContent).toContain('Próximo: Por tamanho');
    expect(next.getAttribute('href')).toBe('/atividades/classificar/tamanhos');

    (done.querySelector('.activity-done__again') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.activity-done')).toBeNull();
    expect(button('Maçã')).toBeTruthy();
  });

  it('escolhe sozinho o próximo desafio em aberto', () => {
    store.complete('pares', 'bichos');
    create('pares');

    expect(navigate).toHaveBeenCalledWith(['/atividades', 'pares', 'frutas'], {
      replaceUrl: true,
    });
  });

  it('redireciona atividades e desafios desconhecidos', () => {
    create('inventada', 'bichos');
    expect(navigate).toHaveBeenCalledWith(['/atividades'], { replaceUrl: true });
    fixture.destroy();

    navigate.mockClear();
    create('pares', 'inventado');
    expect(navigate).toHaveBeenCalledWith(['/atividades', 'pares'], { replaceUrl: true });
  });
});
