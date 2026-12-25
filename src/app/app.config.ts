import {
  ApplicationConfig,
  inject,
  isDevMode,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import {
  provideRouter,
  RedirectCommand,
  Router,
  withComponentInputBinding,
  withHashLocation,
  withInMemoryScrolling,
  withNavigationErrorHandler,
} from '@angular/router';
import { provideServiceWorker } from '@angular/service-worker';
import { routes } from './app.routes';
import { PwaService } from './core/pwa/pwa.service';
import { isChunkLoadError } from './core/utils/chunk-error';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      // Hash routing keeps GitHub Pages refreshes and deep links working with
      // zero server-side rewrite rules.
      withHashLocation(),
      withComponentInputBinding(),
      withInMemoryScrolling({
        scrollPositionRestoration: 'enabled',
        anchorScrolling: 'enabled',
      }),
      // A lazy chunk can fail when the device is offline or a fresh deploy
      // replaced the hashed files. Show the friendly offline screen instead
      // of a blank outlet.
      withNavigationErrorHandler((error) => {
        if (!isChunkLoadError(error.error)) {
          return;
        }

        return new RedirectCommand(inject(Router).parseUrl('/offline'));
      }),
    ),
    provideServiceWorker('ngsw-worker.js', {
      enabled: !isDevMode(),
      registrationStrategy: 'registerWhenStable:30000',
    }),
    provideAppInitializer(() => {
      // Start the install-prompt, connectivity and update listeners before the
      // first paint; the browser may fire `beforeinstallprompt` early.
      inject(PwaService);
    }),
  ],
};
