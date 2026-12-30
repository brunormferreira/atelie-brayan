import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SwUpdate, VersionEvent } from '@angular/service-worker';
import { Subject } from 'rxjs';
import { DialogService } from '../dialog/dialog.service';
import { PAGE_RELOAD, PwaService } from '../pwa/pwa.service';
import { SettingsStore } from '../state/settings.store';
import { GalleryDatabase } from '../storage/gallery-database';
import { ParentsPanel } from './parents-panel';

const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

describe('ParentsPanel', () => {
  let updates: Subject<VersionEvent>;
  let sw: {
    isEnabled: boolean;
    versionUpdates: ReturnType<Subject<VersionEvent>['asObservable']>;
    checkForUpdate: ReturnType<typeof vi.fn>;
    activateUpdate: ReturnType<typeof vi.fn>;
  };
  let reload: ReturnType<typeof vi.fn>;
  let fixture: ComponentFixture<ParentsPanel>;

  beforeEach(async () => {
    localStorage.clear();
    updates = new Subject<VersionEvent>();
    sw = {
      isEnabled: true,
      versionUpdates: updates.asObservable(),
      checkForUpdate: vi.fn().mockResolvedValue(true),
      activateUpdate: vi.fn().mockResolvedValue(true),
    };
    reload = vi.fn();

    await TestBed.configureTestingModule({
      imports: [ParentsPanel],
      providers: [
        { provide: SwUpdate, useValue: sw },
        { provide: PAGE_RELOAD, useValue: reload },
      ],
    }).compileComponents();

    TestBed.inject(SettingsStore).openParents();
    fixture = TestBed.createComponent(ParentsPanel);
    fixture.detectChanges();
  });

  afterEach(() => {
    window.dispatchEvent(new Event('online'));
  });

  it('checks for updates on open and shows offline/install guidance', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('h2')?.textContent).toContain('Um ateliê seguro');
    expect(sw.checkForUpdate).toHaveBeenCalled();
    expect(element.textContent).toContain('Brincar de pensar');
    expect(element.textContent).toContain('Sem internet, o app continua funcionando');
    expect(element.querySelector('.parents__hint')?.textContent).toContain('menu do navegador');
  });

  it('offers the install button when the browser allows installation', async () => {
    const prompt = vi.fn().mockResolvedValue(undefined);
    const event = Object.assign(new Event('beforeinstallprompt', { cancelable: true }), {
      platforms: ['web'],
      prompt,
      userChoice: Promise.resolve({ outcome: 'accepted' as const, platform: 'web' }),
    });

    window.dispatchEvent(event);
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('.parents__install') as HTMLButtonElement;
    expect(button?.textContent).toContain('Instalar na tela inicial');

    button.click();
    await flush();
    fixture.detectChanges();

    expect(prompt).toHaveBeenCalledOnce();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('.parents__install')).toBeNull();
    expect(element.querySelector('.parents__status')?.textContent).toContain(
      'Instalado na tela inicial',
    );
  });

  it('offers to activate a ready update', async () => {
    updates.next({
      type: 'VERSION_READY',
      currentVersion: { hash: 'v1' },
      latestVersion: { hash: 'v2' },
    });
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('.parents__update-btn') as HTMLButtonElement;
    expect(button?.textContent).toContain('Atualizar agora');

    button.click();
    await flush();
    fixture.detectChanges();

    expect(sw.activateUpdate).toHaveBeenCalledOnce();
    expect(reload).toHaveBeenCalledOnce();
  });

  it('clears local and offline data only after confirmation and waits before reloading', async () => {
    const dialog = TestBed.inject(DialogService);
    const pwa = TestBed.inject(PwaService);
    const galleryDatabase = TestBed.inject(GalleryDatabase);
    const deleteDatabase = vi.spyOn(galleryDatabase, 'deleteDatabase').mockResolvedValue(undefined);
    let finishCleanup: () => void = () => undefined;
    const clearOffline = vi
      .spyOn(pwa, 'clearOfflineData')
      .mockReturnValue(new Promise<void>((resolve) => (finishCleanup = resolve)));
    localStorage.setItem('pinta-brayan:v1:drawing', '{"traços":1}');
    localStorage.setItem('outro-app', 'fica');

    const button = fixture.nativeElement.querySelector('.parents__danger') as HTMLButtonElement;
    button.click();
    fixture.detectChanges();

    expect(dialog.request()?.message).toContain('cache offline');
    dialog.resolve(false);
    await flush();
    expect(clearOffline).not.toHaveBeenCalled();
    expect(deleteDatabase).not.toHaveBeenCalled();
    expect(reload).not.toHaveBeenCalled();
    expect(localStorage.getItem('pinta-brayan:v1:drawing')).not.toBeNull();

    button.click();
    fixture.detectChanges();
    dialog.resolve(true);
    await flush();

    expect(localStorage.getItem('pinta-brayan:v1:drawing')).toBeNull();
    expect(localStorage.getItem('outro-app')).toBe('fica');
    expect(clearOffline).toHaveBeenCalledOnce();
    expect(deleteDatabase).toHaveBeenCalledOnce();
    expect(reload).not.toHaveBeenCalled();

    finishCleanup();
    await flush();
    expect(reload).toHaveBeenCalledOnce();
  });

  it('warns when the browser goes offline', () => {
    window.dispatchEvent(new Event('offline'));
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Sem internet agora');
  });
});
