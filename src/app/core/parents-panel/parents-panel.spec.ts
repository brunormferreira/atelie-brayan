import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SwUpdate, VersionEvent } from '@angular/service-worker';
import { Subject } from 'rxjs';
import { PAGE_RELOAD } from '../pwa/pwa.service';
import { SettingsStore } from '../state/settings.store';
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

  it('warns when the browser goes offline', () => {
    window.dispatchEvent(new Event('offline'));
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Sem internet agora');
  });
});
