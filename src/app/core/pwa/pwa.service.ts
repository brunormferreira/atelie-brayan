import {
  computed,
  DestroyRef,
  DOCUMENT,
  inject,
  Injectable,
  InjectionToken,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { SwUpdate } from '@angular/service-worker';

/** Reloads the current page; injectable so update activation can be tested. */
export const PAGE_RELOAD = new InjectionToken<() => void>('Page reload', {
  providedIn: 'root',
  factory: () => () => window.location.reload(),
});

/** Service worker container; injectable so the offline reset can be tested. */
export const SERVICE_WORKER_CONTAINER = new InjectionToken<ServiceWorkerContainer | null>(
  'Service worker container',
  {
    providedIn: 'root',
    factory: () =>
      typeof navigator !== 'undefined' && 'serviceWorker' in navigator
        ? navigator.serviceWorker
        : null,
  },
);

/** Browser Cache Storage; injectable so the offline reset can be tested. */
export const CACHE_STORAGE = new InjectionToken<CacheStorage | null>('Cache storage', {
  providedIn: 'root',
  factory: () => (typeof caches === 'undefined' ? null : caches),
});

/** Chromium's install prompt event; not yet part of the standard DOM types. */
export interface InstallPromptEvent extends Event {
  readonly platforms: readonly string[];
  readonly userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
  prompt(): Promise<void>;
}

export type InstallOutcome = 'accepted' | 'dismissed' | 'unavailable';

export function isIosDevice(userAgent: string, platform: string, maxTouchPoints: number): boolean {
  return (
    /iPad|iPhone|iPod/i.test(userAgent) || (platform === 'MacIntel' && maxTouchPoints > 1) // iPadOS reports itself as a Mac.
  );
}

export function isStandaloneDisplay(win: Window | null | undefined): boolean {
  if (!win) {
    return false;
  }

  const navigator = win.navigator as Navigator & { readonly standalone?: boolean };
  if (navigator.standalone === true) {
    return true;
  }

  return (
    typeof win.matchMedia === 'function' && win.matchMedia('(display-mode: standalone)').matches
  );
}

/**
 * PWA glue for a fully local app: install prompt, connectivity status and
 * update activation. It never throws when the service worker is unavailable.
 */
@Injectable({ providedIn: 'root' })
export class PwaService {
  private readonly sw = inject(SwUpdate, { optional: true });
  private readonly destroyRef = inject(DestroyRef);
  private readonly reload = inject(PAGE_RELOAD);
  private readonly swContainer = inject(SERVICE_WORKER_CONTAINER);
  private readonly cacheStorage = inject(CACHE_STORAGE);
  private readonly window = inject(DOCUMENT).defaultView;
  private readonly document = inject(DOCUMENT);
  private readonly ios = isIosDevice(
    this.window?.navigator.userAgent ?? '',
    this.window?.navigator.platform ?? '',
    this.window?.navigator.maxTouchPoints ?? 0,
  );

  readonly online = signal(this.window?.navigator.onLine ?? true);
  readonly canInstall = signal(false);
  readonly installed = signal(isStandaloneDisplay(this.window));
  readonly updateReady = signal(false);
  readonly updating = signal(false);

  readonly installHint = computed(() => {
    if (this.installed()) {
      return 'Pronto! O app já está instalado neste aparelho.';
    }

    return this.ios
      ? 'No iPhone ou iPad, toque em Compartilhar e escolha “Adicionar à Tela de Início”.'
      : 'No menu do navegador, escolha “Instalar app” ou “Adicionar à tela inicial”.';
  });

  private installPrompt: InstallPromptEvent | null = null;

  constructor() {
    const win = this.window;
    const doc = this.document;

    if (win) {
      win.addEventListener('beforeinstallprompt', this.onInstallPrompt);
      win.addEventListener('appinstalled', this.onInstalled);
      win.addEventListener('online', this.onOnline);
      win.addEventListener('offline', this.onOffline);

      this.destroyRef.onDestroy(() => {
        win.removeEventListener('beforeinstallprompt', this.onInstallPrompt);
        win.removeEventListener('appinstalled', this.onInstalled);
        win.removeEventListener('online', this.onOnline);
        win.removeEventListener('offline', this.onOffline);
      });
    }

    doc.addEventListener('visibilitychange', this.onVisibilityChange);
    this.destroyRef.onDestroy(() => {
      doc.removeEventListener('visibilitychange', this.onVisibilityChange);
    });

    if (this.sw?.isEnabled) {
      this.sw.versionUpdates.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((event) => {
        if (event.type === 'VERSION_READY') {
          this.updateReady.set(true);
        }
      });

      // Check right away; while the worker is still registering, SwUpdate
      // waits for it to control the page before sending the request.
      this.checkForUpdate();
    }
  }

  /** Shows the browser's install prompt, when the browser offered one. */
  async install(): Promise<InstallOutcome> {
    const prompt = this.installPrompt;
    if (!prompt) {
      return 'unavailable';
    }

    this.installPrompt = null;
    this.canInstall.set(false);

    try {
      await prompt.prompt();
      const choice = await prompt.userChoice;

      if (choice.outcome === 'accepted') {
        this.installed.set(true);
      }

      return choice.outcome;
    } catch {
      return 'unavailable';
    }
  }

  checkForUpdate(): void {
    const sw = this.sw;
    if (!sw?.isEnabled) {
      return;
    }

    sw.checkForUpdate().catch(() => {
      // Offline or unsupported: the current version keeps working.
    });
  }

  async applyUpdate(): Promise<boolean> {
    const sw = this.sw;
    if (!sw?.isEnabled || !this.updateReady() || this.updating()) {
      return false;
    }

    this.updating.set(true);

    try {
      await sw.activateUpdate();
      this.reload();
      return true;
    } catch {
      this.updateReady.set(false);
      this.updating.set(false);
      return false;
    }
  }

  /**
   * Unregisters the app workers and removes every cached file so a full reset
   * leaves nothing behind. Browser restrictions never make this throw.
   */
  async clearOfflineData(): Promise<void> {
    const container = this.swContainer;
    if (container) {
      try {
        const registrations = await container.getRegistrations();
        await Promise.allSettled(registrations.map((registration) => registration.unregister()));
      } catch {
        // Keep going: cache and local data still need to be removed.
      }
    }

    const storage = this.cacheStorage;
    if (storage) {
      try {
        const keys = await storage.keys();
        await Promise.allSettled(keys.map((key) => storage.delete(key)));
      } catch {
        // A partial cleanup must never block the reload after a reset.
      }
    }
  }

  private readonly onInstallPrompt = (event: Event): void => {
    event.preventDefault();
    this.installPrompt = event as InstallPromptEvent;
    this.canInstall.set(true);
  };

  private readonly onInstalled = (): void => {
    this.installPrompt = null;
    this.canInstall.set(false);
    this.installed.set(true);
  };

  private readonly onOnline = (): void => {
    this.online.set(true);
    this.checkForUpdate();
  };

  private readonly onOffline = (): void => {
    this.online.set(false);
  };

  private readonly onVisibilityChange = (): void => {
    if (this.document.visibilityState !== 'hidden') {
      this.checkForUpdate();
    }
  };
}
