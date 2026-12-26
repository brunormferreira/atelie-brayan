import { TestBed } from '@angular/core/testing';
import { SwUpdate, VersionEvent } from '@angular/service-worker';
import { Subject } from 'rxjs';
import {
  CACHE_STORAGE,
  InstallPromptEvent,
  isIosDevice,
  isStandaloneDisplay,
  PAGE_RELOAD,
  PwaService,
  SERVICE_WORKER_CONTAINER,
} from './pwa.service';

function installEvent(outcome: 'accepted' | 'dismissed') {
  const prompt = vi.fn().mockResolvedValue(undefined);
  const event = Object.assign(new Event('beforeinstallprompt', { cancelable: true }), {
    platforms: ['web'],
    prompt,
    userChoice: Promise.resolve({ outcome, platform: 'web' }),
  });

  return { event: event as InstallPromptEvent, prompt };
}

function setVisibility(state: DocumentVisibilityState): void {
  Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => state });
}

function setupWithWorker() {
  const updates = new Subject<VersionEvent>();
  const sw = {
    isEnabled: true,
    versionUpdates: updates.asObservable(),
    checkForUpdate: vi.fn().mockResolvedValue(true),
    activateUpdate: vi.fn().mockResolvedValue(true),
  };

  const reload = vi.fn();

  TestBed.configureTestingModule({
    providers: [
      { provide: SwUpdate, useValue: sw },
      { provide: PAGE_RELOAD, useValue: reload },
    ],
  });

  return { service: TestBed.inject(PwaService), sw, updates, reload };
}

describe('Pwa helpers', () => {
  it('recognizes iPhones, iPads and iPadOS in desktop mode', () => {
    expect(
      isIosDevice(
        'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15',
        'iPhone',
        5,
      ),
    ).toBe(true);
    expect(isIosDevice('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', 'MacIntel', 5)).toBe(
      true,
    );
    expect(isIosDevice('Mozilla/5.0 (Linux; Android 14)', 'Linux armv8l', 5)).toBe(false);
    expect(isIosDevice('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', 'MacIntel', 0)).toBe(
      false,
    );
  });

  it('detects standalone display in both browser and iOS ways', () => {
    const standalone = {
      navigator: { standalone: true },
    } as unknown as Window;
    const media = {
      navigator: { standalone: false },
      matchMedia: (query: string) => ({ matches: query === '(display-mode: standalone)' }),
    } as unknown as Window;

    expect(isStandaloneDisplay(null)).toBe(false);
    expect(isStandaloneDisplay(standalone)).toBe(true);
    expect(isStandaloneDisplay(media)).toBe(true);
    expect(isStandaloneDisplay(window)).toBe(false);
  });
});

describe('PwaService', () => {
  afterEach(() => {
    Reflect.deleteProperty(document, 'visibilityState');
  });

  it('captures the install prompt and installs when accepted', async () => {
    TestBed.configureTestingModule({});
    const service = TestBed.inject(PwaService);
    expect(service.installed()).toBe(false);
    expect(service.canInstall()).toBe(false);
    expect(service.installHint()).toContain('menu do navegador');

    const { event, prompt } = installEvent('accepted');
    window.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
    expect(service.canInstall()).toBe(true);

    await expect(service.install()).resolves.toBe('accepted');
    expect(prompt).toHaveBeenCalledOnce();
    expect(service.canInstall()).toBe(false);
    expect(service.installed()).toBe(true);
    expect(service.installHint()).toContain('já está instalado');
  });

  it('keeps the app uninstalled when the prompt is dismissed or unavailable', async () => {
    TestBed.configureTestingModule({});
    const service = TestBed.inject(PwaService);

    await expect(service.install()).resolves.toBe('unavailable');

    const { event } = installEvent('dismissed');
    window.dispatchEvent(event);
    expect(service.canInstall()).toBe(true);

    await expect(service.install()).resolves.toBe('dismissed');
    expect(service.canInstall()).toBe(false);
    expect(service.installed()).toBe(false);
  });

  it('recovers when the browser refuses the install prompt', async () => {
    TestBed.configureTestingModule({});
    const service = TestBed.inject(PwaService);
    const { event, prompt } = installEvent('accepted');
    prompt.mockRejectedValueOnce(new Error('sem gesto'));
    window.dispatchEvent(event);

    await expect(service.install()).resolves.toBe('unavailable');
    expect(service.canInstall()).toBe(false);
    expect(service.installed()).toBe(false);
  });

  it('marks the app installed when the browser reports appinstalled', () => {
    TestBed.configureTestingModule({});
    const service = TestBed.inject(PwaService);
    const { event } = installEvent('dismissed');
    window.dispatchEvent(event);
    expect(service.canInstall()).toBe(true);

    window.dispatchEvent(new Event('appinstalled'));
    expect(service.installed()).toBe(true);
    expect(service.canInstall()).toBe(false);
  });

  it('tracks online and offline events', () => {
    TestBed.configureTestingModule({});
    const service = TestBed.inject(PwaService);
    expect(service.online()).toBe(true);

    window.dispatchEvent(new Event('offline'));
    expect(service.online()).toBe(false);

    window.dispatchEvent(new Event('online'));
    expect(service.online()).toBe(true);
  });

  it('stays inert when the service worker is not available', async () => {
    TestBed.configureTestingModule({});
    const service = TestBed.inject(PwaService);

    expect(() => {
      service.checkForUpdate();
      document.dispatchEvent(new Event('visibilitychange'));
      window.dispatchEvent(new Event('online'));
    }).not.toThrow();
    await expect(service.applyUpdate()).resolves.toBe(false);
    expect(service.updateReady()).toBe(false);
    expect(service.updating()).toBe(false);
  });

  it('flags updates when the worker reports a ready version', async () => {
    const { service, sw, updates } = setupWithWorker();

    // Booting the app already triggers an automatic check.
    expect(sw.checkForUpdate).toHaveBeenCalledOnce();

    updates.next({ type: 'VERSION_DETECTED', version: { hash: 'v1' } });
    expect(service.updateReady()).toBe(false);

    updates.next({
      type: 'VERSION_READY',
      currentVersion: { hash: 'v1' },
      latestVersion: { hash: 'v2' },
    });
    expect(service.updateReady()).toBe(true);

    service.checkForUpdate();
    expect(sw.checkForUpdate).toHaveBeenCalledTimes(2);

    sw.checkForUpdate.mockRejectedValueOnce(new Error('offline'));
    service.checkForUpdate();
    await Promise.resolve();
  });

  it('checks for updates when returning from background and when back online', () => {
    const { sw } = setupWithWorker();
    expect(sw.checkForUpdate).toHaveBeenCalledOnce();

    vi.mocked(sw.checkForUpdate).mockClear();

    setVisibility('hidden');
    document.dispatchEvent(new Event('visibilitychange'));
    expect(sw.checkForUpdate).not.toHaveBeenCalled();

    setVisibility('visible');
    document.dispatchEvent(new Event('visibilitychange'));
    expect(sw.checkForUpdate).toHaveBeenCalledOnce();

    window.dispatchEvent(new Event('offline'));
    window.dispatchEvent(new Event('online'));
    expect(sw.checkForUpdate).toHaveBeenCalledTimes(2);
  });

  it('stops checking for updates after the injector is destroyed', () => {
    const { sw } = setupWithWorker();
    vi.mocked(sw.checkForUpdate).mockClear();

    TestBed.resetTestingModule();
    window.dispatchEvent(new Event('online'));
    document.dispatchEvent(new Event('visibilitychange'));

    expect(sw.checkForUpdate).not.toHaveBeenCalled();
  });

  it('activates a ready update and reloads the page', async () => {
    const { service, sw, updates, reload } = setupWithWorker();
    await expect(service.applyUpdate()).resolves.toBe(false);
    expect(sw.activateUpdate).not.toHaveBeenCalled();

    updates.next({
      type: 'VERSION_READY',
      currentVersion: { hash: 'v1' },
      latestVersion: { hash: 'v2' },
    });

    await expect(service.applyUpdate()).resolves.toBe(true);
    expect(sw.activateUpdate).toHaveBeenCalledOnce();
    expect(reload).toHaveBeenCalledOnce();
  });

  it('resets the update state when activation fails', async () => {
    const { service, sw, updates } = setupWithWorker();
    updates.next({
      type: 'VERSION_READY',
      currentVersion: { hash: 'v1' },
      latestVersion: { hash: 'v2' },
    });
    sw.activateUpdate.mockRejectedValueOnce(new Error('falhou'));

    await expect(service.applyUpdate()).resolves.toBe(false);
    expect(service.updateReady()).toBe(false);
    expect(service.updating()).toBe(false);
  });

  it('unregisters every worker and deletes every cache when clearing offline data', async () => {
    const unregisterA = vi.fn().mockResolvedValue(true);
    const unregisterB = vi.fn().mockResolvedValue(true);
    const swContainer = {
      getRegistrations: vi
        .fn()
        .mockResolvedValue([
          { unregister: unregisterA },
          { unregister: unregisterB },
        ] as unknown as ServiceWorkerRegistration[]),
    } as unknown as ServiceWorkerContainer;
    const cacheStorage = {
      keys: vi.fn().mockResolvedValue(['ngsw:/:app:cache', 'ngsw:/:assets:cache']),
      delete: vi.fn().mockResolvedValue(true),
    } as unknown as CacheStorage;

    TestBed.configureTestingModule({
      providers: [
        { provide: SERVICE_WORKER_CONTAINER, useValue: swContainer },
        { provide: CACHE_STORAGE, useValue: cacheStorage },
      ],
    });
    const service = TestBed.inject(PwaService);

    await expect(service.clearOfflineData()).resolves.toBeUndefined();

    expect(unregisterA).toHaveBeenCalledOnce();
    expect(unregisterB).toHaveBeenCalledOnce();
    expect(cacheStorage.delete).toHaveBeenCalledWith('ngsw:/:app:cache');
    expect(cacheStorage.delete).toHaveBeenCalledWith('ngsw:/:assets:cache');
    expect(cacheStorage.delete).toHaveBeenCalledTimes(2);
  });

  it('still clears caches when the worker list fails and never throws on cache errors', async () => {
    const cacheStorage = {
      keys: vi.fn().mockResolvedValue(['ngsw:/:app:cache']),
      delete: vi.fn().mockResolvedValue(true),
    } as unknown as CacheStorage;
    const swContainer = {
      getRegistrations: vi.fn().mockRejectedValue(new Error('negado')),
    } as unknown as ServiceWorkerContainer;

    TestBed.configureTestingModule({
      providers: [
        { provide: SERVICE_WORKER_CONTAINER, useValue: swContainer },
        { provide: CACHE_STORAGE, useValue: cacheStorage },
      ],
    });
    const service = TestBed.inject(PwaService);

    await expect(service.clearOfflineData()).resolves.toBeUndefined();
    expect(cacheStorage.delete).toHaveBeenCalledWith('ngsw:/:app:cache');

    vi.mocked(cacheStorage.keys).mockRejectedValueOnce(new Error('cache indisponível'));
    await expect(service.clearOfflineData()).resolves.toBeUndefined();
  });

  it('ignores unavailable worker and cache storage while clearing offline data', async () => {
    TestBed.configureTestingModule({
      providers: [
        { provide: SERVICE_WORKER_CONTAINER, useValue: null },
        { provide: CACHE_STORAGE, useValue: null },
      ],
    });
    const service = TestBed.inject(PwaService);

    await expect(service.clearOfflineData()).resolves.toBeUndefined();
  });

  it('cleans up window listeners when the injector is destroyed', () => {
    TestBed.configureTestingModule({});
    const service = TestBed.inject(PwaService);
    TestBed.resetTestingModule();

    window.dispatchEvent(new Event('offline'));
    expect(service.online()).toBe(true);
    window.dispatchEvent(new Event('online'));
  });
});
