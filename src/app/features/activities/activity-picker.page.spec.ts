import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { AudioService } from '../../core/audio/audio.service';
import { DialogService } from '../../core/dialog/dialog.service';
import { FeedbackService } from '../../core/feedback/feedback.service';
import { ActivityPickerPage } from './activity-picker.page';
import { ActivitiesStore } from './state/activities.store';

describe('ActivityPickerPage', () => {
  let fixture: ComponentFixture<ActivityPickerPage>;
  let store: ActivitiesStore;
  let audio: { play: ReturnType<typeof vi.fn> };
  let feedback: { showToast: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    localStorage.clear();
    audio = { play: vi.fn() };
    feedback = { showToast: vi.fn() };

    await TestBed.configureTestingModule({
      imports: [ActivityPickerPage],
      providers: [
        provideRouter([]),
        { provide: AudioService, useValue: audio },
        { provide: FeedbackService, useValue: feedback },
      ],
    }).compileComponents();

    store = TestBed.inject(ActivitiesStore);
    fixture = TestBed.createComponent(ActivityPickerPage);
    fixture.detectChanges();
  });

  afterEach(() => {
    fixture.destroy();
    localStorage.clear();
    vi.restoreAllMocks();
  });

  function cards(): HTMLAnchorElement[] {
    return Array.from(
      fixture.nativeElement.querySelectorAll('.activity-card') as NodeListOf<HTMLAnchorElement>,
    );
  }

  it('apresenta as seis atividades com seus desafios', () => {
    const links = cards();
    expect(links).toHaveLength(6);
    expect(links.map((link) => link.querySelector('strong')?.textContent)).toEqual([
      'Quem combina?',
      'Ligue os números',
      'Siga a linha',
      'Conte e ligue',
      'Classificar e guardar',
      'Sequências e noções',
    ]);
    expect(links[0]?.getAttribute('href')).toBe('/atividades/pares/bichos');
    expect(links[1]?.getAttribute('href')).toBe('/atividades/numeros/casinha');
    expect(links[2]?.getAttribute('href')).toBe('/atividades/caminho/flor');
    expect(links[3]?.getAttribute('href')).toBe('/atividades/conte/ate-3');
    expect(links[4]?.getAttribute('href')).toBe('/atividades/classificar/cores');
    expect(links[5]?.getAttribute('href')).toBe('/atividades/sequencias/padrao');
    expect(links.every((link) => link.textContent?.includes('Começar'))).toBe(true);
    expect(fixture.nativeElement.textContent).toContain('0 de 25 desafios concluídos');

    const navigate = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
    links[0]?.click();
    expect(navigate).toHaveBeenCalled();
    expect(audio.play).toHaveBeenCalledWith('page');
  });

  it('atualiza o progresso e leva ao próximo desafio em aberto', () => {
    store.complete('pares', 'bichos');
    store.complete('pares', 'frutas');
    fixture.detectChanges();

    const first = cards()[0]!;
    expect(first.querySelector('.activity-card__status')?.textContent).toContain('2 de 3');
    expect(first.getAttribute('href')).toBe('/atividades/pares/cantinhos');
    expect(fixture.nativeElement.textContent).toContain('2 de 25 desafios concluídos');

    store.complete('pares', 'cantinhos');
    fixture.detectChanges();

    const completed = cards()[0]!;
    expect(completed.querySelector('.activity-card__status')?.textContent).toContain('Pronto!');
    expect(completed.querySelector('.activity-card__meter span')?.getAttribute('style')).toContain(
      'width: 100%',
    );
  });

  it('recomeça o progresso só depois da confirmação, preservando o restante', async () => {
    const dialog = TestBed.inject(DialogService);
    const resetButton = (): HTMLButtonElement | null =>
      fixture.nativeElement.querySelector('.activities__reset-btn');

    expect(resetButton()).toBeNull();

    store.complete('pares', 'bichos');
    store.complete('numeros', 'gatinho');
    localStorage.setItem('pinta-brayan:v1:drawing', 'conservar');
    fixture.detectChanges();
    expect(resetButton()?.textContent).toContain('Recomeçar as brincadeiras');
    expect(resetButton()?.getAttribute('type')).toBe('button');

    const flush = async (): Promise<void> => {
      await Promise.resolve();
      await Promise.resolve();
      fixture.detectChanges();
    };

    resetButton()?.click();
    expect(dialog.request()?.title).toBe('Recomeçar as brincadeiras?');
    expect(dialog.request()?.confirmLabel).toBe('Recomeçar');
    dialog.resolve(false);
    await flush();
    expect(store.totalCompleted()).toBe(2);
    expect(resetButton()).not.toBeNull();

    resetButton()?.click();
    dialog.resolve(true);
    await flush();

    expect(store.totalCompleted()).toBe(0);
    expect(store.completed()).toEqual({
      pares: [],
      numeros: [],
      caminho: [],
      conte: [],
      classificar: [],
      sequencias: [],
    });
    expect(resetButton()).toBeNull();
    expect(fixture.nativeElement.textContent).toContain('0 de 25 desafios concluídos');
    expect(cards().every((card) => card.textContent?.includes('Começar'))).toBe(true);
    expect(cards()[1]?.getAttribute('href')).toBe('/atividades/numeros/casinha');
    expect(audio.play).toHaveBeenCalledWith('clear');
    expect(feedback.showToast).toHaveBeenCalledWith('Pronto para brincar de novo!', '🔄');
    expect(localStorage.getItem('pinta-brayan:v1:drawing')).toBe('conservar');
    expect(localStorage.getItem('pinta-brayan:v1:activities:progress')).toBeNull();
  });
});
