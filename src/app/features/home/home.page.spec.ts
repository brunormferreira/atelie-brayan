import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { signal, WritableSignal } from '@angular/core';
import { ActivitiesStore } from '../../features/activities/state/activities.store';
import { ACTIVITIES } from '../../features/activities/data/activities';
import { AudioService } from '../../core/audio/audio.service';
import { FeedbackService } from '../../core/feedback/feedback.service';
import { PwaService } from '../../core/pwa/pwa.service';
import { SettingsStore } from '../../core/state/settings.store';
import { AUTO_UPDATE_DELAY_MS, HomePage } from './home.page';

function setVisibility(state: DocumentVisibilityState): void {
  Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => state });
}

describe('HomePage', () => {
  let updateReady: WritableSignal<boolean>;
  let updating: WritableSignal<boolean>;
  let applyUpdate: ReturnType<typeof vi.fn>;
  let feedback: { showToast: ReturnType<typeof vi.fn> };
  let fixture: ComponentFixture<HomePage>;

  beforeEach(async () => {
    vi.useFakeTimers();
    localStorage.clear();
    updateReady = signal(false);
    updating = signal(false);
    applyUpdate = vi.fn().mockResolvedValue(true);
    feedback = { showToast: vi.fn() };

    await TestBed.configureTestingModule({
      imports: [HomePage],
      providers: [
        provideRouter([]),
        { provide: PwaService, useValue: { updateReady, updating, applyUpdate } },
        { provide: AudioService, useValue: { play: vi.fn() } },
        { provide: FeedbackService, useValue: feedback },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(HomePage);
    fixture.detectChanges();
  });

  afterEach(() => {
    fixture.destroy();
    vi.useRealTimers();
    Reflect.deleteProperty(document, 'visibilityState');
    localStorage.clear();
  });

  it('shows the update notice on the home screen and applies it on tap', async () => {
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('.home__update')).toBeNull();

    updateReady.set(true);
    fixture.detectChanges();

    const notice = element.querySelector('.home__update') as HTMLElement;
    expect(notice.textContent).toContain('Nova versão pronta!');
    expect(notice.textContent).toContain('Atualize sem reinstalar');
    const button = notice.querySelector('.home__update-btn') as HTMLButtonElement;
    expect(button.textContent).toContain('Atualizar agora');

    button.click();
    await vi.advanceTimersByTimeAsync(0);
    expect(applyUpdate).toHaveBeenCalledOnce();
  });

  it('shows a friendly message when the manual update fails', async () => {
    applyUpdate.mockResolvedValueOnce(false);
    updateReady.set(true);
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('.home__update-btn') as HTMLButtonElement;
    button.click();
    await vi.advanceTimersByTimeAsync(0);

    expect(feedback.showToast).toHaveBeenCalledWith('Não deu para atualizar agora', '🙈');
  });

  it('applies a ready update after the home stays idle and restarts on interaction', async () => {
    updateReady.set(true);
    fixture.detectChanges();

    await vi.advanceTimersByTimeAsync(AUTO_UPDATE_DELAY_MS - 1000);
    expect(applyUpdate).not.toHaveBeenCalled();

    window.dispatchEvent(new Event('pointerdown'));
    fixture.detectChanges();
    await vi.advanceTimersByTimeAsync(AUTO_UPDATE_DELAY_MS - 1);
    expect(applyUpdate).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(1);
    expect(applyUpdate).toHaveBeenCalledOnce();
  });

  it('does not auto-apply while the parents panel is open or the app is hidden', async () => {
    const settings = TestBed.inject(SettingsStore);
    settings.openParents();
    updateReady.set(true);
    fixture.detectChanges();

    await vi.advanceTimersByTimeAsync(AUTO_UPDATE_DELAY_MS * 2);
    expect(applyUpdate).not.toHaveBeenCalled();

    settings.closeParents();
    fixture.detectChanges();
    await vi.advanceTimersByTimeAsync(AUTO_UPDATE_DELAY_MS - 1);
    expect(applyUpdate).not.toHaveBeenCalled();

    setVisibility('hidden');
    document.dispatchEvent(new Event('visibilitychange'));
    fixture.detectChanges();
    await vi.advanceTimersByTimeAsync(AUTO_UPDATE_DELAY_MS * 2);
    expect(applyUpdate).not.toHaveBeenCalled();

    setVisibility('visible');
    document.dispatchEvent(new Event('visibilitychange'));
    fixture.detectChanges();
    await vi.advanceTimersByTimeAsync(AUTO_UPDATE_DELAY_MS);
    expect(applyUpdate).toHaveBeenCalledOnce();
  });

  it('offers the thinking adventure and summarizes its saved progress', () => {
    const element = fixture.nativeElement as HTMLElement;
    const link = Array.from(element.querySelectorAll('.adventure')).find((item) =>
      item.textContent?.includes('Brincar de pensar'),
    ) as HTMLAnchorElement | undefined;

    expect(link).toBeTruthy();
    expect(link?.getAttribute('href')).toBe('/atividades');
    expect(link?.textContent).toContain('Ligar, contar, guardar, seguir e completar');

    const activities = TestBed.inject(ActivitiesStore);
    activities.complete('pares', 'bichos');
    fixture.detectChanges();
    expect(link?.textContent).toContain('1 de 25 desafios feitos');
    expect(link?.textContent).toContain('1/25');

    for (const activity of ACTIVITIES) {
      for (const challenge of activity.challenges) {
        activities.complete(activity.id, challenge.id);
      }
    }
    fixture.detectChanges();
    expect(link?.textContent).toContain('Tudo explorado! Pode repetir');
    expect(link?.textContent).toContain('25/25');
  });

  it('shows a friendly message when the automatic update fails', async () => {
    applyUpdate.mockResolvedValueOnce(false);
    updateReady.set(true);
    fixture.detectChanges();

    await vi.advanceTimersByTimeAsync(AUTO_UPDATE_DELAY_MS);
    expect(applyUpdate).toHaveBeenCalledOnce();
    expect(feedback.showToast).toHaveBeenCalledWith('Não deu para atualizar agora', '🙈');
  });
});
