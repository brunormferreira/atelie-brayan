import { expect, test } from '@playwright/test';

test.describe('PWA offline', () => {
  test('abre, usa as fontes e cria arte sem internet depois de cachear o app', async ({
    page,
    context,
  }) => {
    const errors: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error') {
        errors.push(message.text());
      }
    });
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Pinta, Brayan!' })).toBeVisible();

    // Wait until the service worker controls the page and has prefetched every
    // asset listed in the generated ngsw.json (shell, lazy chunks, fonts,
    // icons). Cutting the network while the worker is still prefetching would
    // fail its initialization. (An async predicate inside waitForFunction
    // resolves immediately because a Promise is truthy.)
    await expect
      .poll(
        () =>
          page.evaluate(async () => {
            if (!navigator.serviceWorker.controller) {
              return false;
            }
            const manifest = (await (await fetch('ngsw.json', { cache: 'no-store' })).json()) as {
              assetGroups?: { urls?: string[] }[];
            };
            const expected = (manifest.assetGroups ?? []).flatMap((group) => group.urls ?? []);
            const cached = new Set<string>();
            for (const key of await caches.keys()) {
              const cache = await caches.open(key);
              for (const request of await cache.keys()) {
                cached.add(new URL(request.url).pathname);
              }
            }
            return expected.every((url) => cached.has(new URL(url, location.href).pathname));
          }),
        { timeout: 30_000 },
      )
      .toBe(true);

    await context.setOffline(true);
    await page.reload();

    await expect(page.getByRole('heading', { name: 'Pinta, Brayan!' })).toBeVisible();
    const fonts = await page.evaluate(async () => {
      const [baloo, nunito] = await Promise.all([
        document.fonts.load('700 24px "Baloo 2"'),
        document.fonts.load('700 16px "Nunito"'),
      ]);
      return {
        baloo: baloo.length > 0 && document.fonts.check('700 24px "Baloo 2"'),
        nunito: nunito.length > 0 && document.fonts.check('700 16px "Nunito"'),
      };
    });
    expect(fonts).toEqual({ baloo: true, nunito: true });

    await page.getByRole('link', { name: /Quadro livre/ }).click();
    await expect(page).toHaveURL(/#\/draw$/);

    const canvas = page.locator('canvas');
    await expect(canvas).toBeVisible();
    const box = await canvas.boundingBox();
    if (!box) {
      throw new Error('O quadro não tem dimensões para desenhar');
    }

    await page.mouse.move(box.x + box.width * 0.3, box.y + box.height * 0.35);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width * 0.6, box.y + box.height * 0.55, { steps: 8 });
    await page.mouse.up();

    const save = page.getByRole('button', { name: 'Salvar na galeria' });
    await expect(save).toBeEnabled();
    await save.click();
    await expect(page.locator('.toast')).toContainText('Guardado na galeria!');

    await page.goto('/#/gallery');
    await expect(page.locator('.art-card')).toHaveCount(1);

    expect(errors).toEqual([]);
  });
});

test.describe('Reset completo pelo painel dos pais', () => {
  test('apaga dados locais, service worker e cache offline', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Pinta, Brayan!' })).toBeVisible();

    await expect
      .poll(
        () =>
          page.evaluate(async () => {
            const registrations = await navigator.serviceWorker.getRegistrations();
            const keys = await caches.keys();
            return (
              Boolean(navigator.serviceWorker.controller) &&
              registrations.length > 0 &&
              keys.length > 0
            );
          }),
        { timeout: 30_000 },
      )
      .toBe(true);

    // Prevent the reload from registering a fresh worker and refilling the
    // cache before we can inspect the cleanup done by the reset.
    await page.addInitScript(() => {
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register = () =>
          new Promise<ServiceWorkerRegistration>(() => undefined);
      }
    });

    await page.evaluate(() => {
      localStorage.setItem('pinta-brayan:v1:teste', 'apagar');
      localStorage.setItem('outro-app', 'manter');
    });

    await page.locator('.parent-link').click();
    await expect(
      page.getByRole('heading', { name: 'Um ateliê seguro para pequenos artistas' }),
    ).toBeVisible();
    await page.getByRole('button', { name: 'Apagar todos os dados do app' }).click();

    const dialog = page.getByRole('alertdialog');
    await expect(dialog).toContainText('cache offline');
    const reloaded = page.waitForEvent('load');
    await dialog.getByRole('button', { name: 'Apagar tudo' }).click();
    await reloaded;

    await expect(page.getByRole('heading', { name: 'Pinta, Brayan!' })).toBeVisible();
    await expect
      .poll(() =>
        page.evaluate(async () => {
          const registrations = await navigator.serviceWorker.getRegistrations();
          return {
            appData: localStorage.getItem('pinta-brayan:v1:teste'),
            unrelated: localStorage.getItem('outro-app'),
            registrations: registrations.length,
            caches: (await caches.keys()).length,
            controller: Boolean(navigator.serviceWorker.controller),
          };
        }),
      )
      .toEqual({
        appData: null,
        unrelated: 'manter',
        registrations: 0,
        caches: 0,
        controller: false,
      });
  });
});

test.describe('Tela offline de emergência', () => {
  test.use({ serviceWorkers: 'block' });

  test('mostra o mascote quando um pedaço do app não carrega', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Pinta, Brayan!' })).toBeVisible();

    // After the home chunk is loaded, block the lazy chunks to simulate a
    // missing piece of the app (offline without cache or a stale deploy).
    await page.route('**/*.js', (route) => route.abort());
    await page.getByRole('link', { name: /Quadro livre/ }).click();

    await expect(page).toHaveURL(/#\/offline$/);
    await expect(
      page.getByRole('heading', { name: 'Opa, a internet deu uma pausa!' }),
    ).toBeVisible();
    await expect(page.locator('app-offline-page app-mascot svg')).toBeVisible();

    await page.getByRole('button', { name: 'Tentar de novo' }).click();
    await expect(page.getByRole('heading', { name: 'Pinta, Brayan!' })).toBeVisible();
  });
});
