import { expect, test } from '@playwright/test';
import { ChildProcess, spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

function startAppServer(root: string): Promise<{ child: ChildProcess; url: string }> {
  return new Promise((resolveServer, reject) => {
    const child = spawn(process.execPath, ['e2e/serve.mjs'], {
      env: { ...process.env, PORT: '0', E2E_ROOT: root },
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    let output = '';
    let started = false;

    const timer = setTimeout(() => {
      child.kill();
      reject(new Error(`O servidor E2E não iniciou: ${output}`));
    }, 15_000);

    const fail = (error: Error) => {
      if (started) {
        return;
      }
      clearTimeout(timer);
      child.kill();
      reject(error);
    };

    child.stdout?.setEncoding('utf8');
    child.stdout?.on('data', (chunk: string) => {
      output += chunk;
      const match = output.match(/http:\/\/127\.0\.0\.1:\d+/);
      if (match && !started) {
        started = true;
        clearTimeout(timer);
        resolveServer({ child, url: match[0] });
      }
    });
    child.stderr?.setEncoding('utf8');
    child.stderr?.on('data', (chunk: string) => {
      output += chunk;
    });
    child.once('error', fail);
    child.once('exit', (code) => {
      if (!started) {
        fail(new Error(`O servidor E2E encerrou (${code}): ${output}`));
      }
    });
  });
}

function stopAppServer(child: ChildProcess): Promise<void> {
  return new Promise((resolveStop) => {
    if (child.exitCode !== null) {
      resolveStop();
      return;
    }
    child.once('exit', () => resolveStop());
    child.kill();
    setTimeout(() => {
      if (child.exitCode === null) {
        child.kill('SIGKILL');
      }
      resolveStop();
    }, 3000);
  });
}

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

    // As atividades também abrem, brincam e recarregam sem internet.
    await page.goto('/#/atividades');
    await expect(page.locator('.activity-card')).toHaveCount(6);
    await page.locator('.activity-card').filter({ hasText: 'Ligue os números' }).click();
    await expect(page).toHaveURL(/#\/atividades\/numeros\/casinha$/);
    for (const number of [1, 2, 3, 4, 5]) {
      await page.getByRole('button', { name: `Número ${number}`, exact: true }).click();
    }
    await expect(page.locator('.activity-done')).toContainText('Olha a casinha!');
    await page.reload();
    await expect(page.locator('.activity__done-chip')).toContainText('Já brincou');
    await expect(page.locator('.activity-step--done')).toHaveCount(1);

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

    await page.evaluate(async () => {
      localStorage.setItem('pinta-brayan:v1:teste', 'apagar');
      localStorage.setItem('outro-app', 'manter');

      await new Promise<void>((resolve, reject) => {
        const request = indexedDB.open('pinta-brayan-gallery', 1);
        request.onupgradeneeded = () => {
          const store = request.result.createObjectStore('artworks', { keyPath: 'id' });
          store.createIndex('createdAt', 'createdAt');
        };
        request.onsuccess = () => {
          const db = request.result;
          const transaction = db.transaction('artworks', 'readwrite');
          transaction.objectStore('artworks').put({
            id: 'art_reset',
            kind: 'drawing',
            image: 'data:image/jpeg;base64,abc',
            title: 'Obra para apagar',
            createdAt: Date.now(),
          });
          transaction.oncomplete = () => {
            db.close();
            resolve();
          };
          transaction.onerror = () => reject(transaction.error);
        };
        request.onerror = () => reject(request.error);
      });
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
          const galleryItems = await new Promise<number>((resolve, reject) => {
            const request = indexedDB.open('pinta-brayan-gallery', 1);
            request.onupgradeneeded = () => {
              const store = request.result.createObjectStore('artworks', { keyPath: 'id' });
              store.createIndex('createdAt', 'createdAt');
            };
            request.onsuccess = () => {
              const db = request.result;
              const transaction = db.transaction('artworks', 'readonly');
              const count = transaction.objectStore('artworks').count();
              count.onsuccess = () => {
                db.close();
                resolve(count.result);
              };
              count.onerror = () => reject(count.error);
            };
            request.onerror = () => reject(request.error);
          });
          return {
            appData: localStorage.getItem('pinta-brayan:v1:teste'),
            unrelated: localStorage.getItem('outro-app'),
            registrations: registrations.length,
            caches: (await caches.keys()).length,
            controller: Boolean(navigator.serviceWorker.controller),
            galleryItems,
          };
        }),
      )
      .toEqual({
        appData: null,
        unrelated: 'manter',
        registrations: 0,
        caches: 0,
        controller: false,
        galleryItems: 0,
      });
  });
});

test.describe('Atualização sem reinstalar', () => {
  test('detecta uma versão nova, aplica na tela inicial e preserva os dados', async ({ page }) => {
    const temp = mkdtempSync(join(tmpdir(), 'pinta-brayan-update-'));
    const root = join(temp, 'app');
    cpSync(resolve('dist/paint-brayan/browser'), root, { recursive: true });
    let child: ChildProcess | null = null;

    try {
      const server = await startAppServer(root);
      child = server.child;

      await page.goto(`${server.url}/`);
      await expect(page.getByRole('heading', { name: 'Pinta, Brayan!' })).toBeVisible();

      // Wait until the first version is controlled by the worker and cached.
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

      await page.evaluate(() => {
        localStorage.setItem('pinta-brayan:v1:update-test', 'guardado');
      });

      // Publish a new version by changing index.html and regenerating the
      // manifest hash, like a fresh deploy changing ngsw.json.
      const indexPath = join(root, 'index.html');
      const updatedHtml = readFileSync(indexPath, 'utf8').replace(
        '</head>',
        '<meta name="e2e-version" content="v2" /></head>',
      );
      writeFileSync(indexPath, updatedHtml);

      const manifestPath = join(root, 'ngsw.json');
      const manifest = JSON.parse(readFileSync(manifestPath, 'utf8')) as {
        timestamp: number;
        hashTable: Record<string, string>;
      };
      manifest.timestamp = Date.now() + 1000;
      manifest.hashTable['/index.html'] = createHash('sha1').update(updatedHtml).digest('hex');
      writeFileSync(manifestPath, JSON.stringify(manifest));

      // Coming back to the app checks for updates automatically.
      await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));

      const notice = page.locator('.home__update');
      await expect(notice).toBeVisible({ timeout: 15_000 });
      await expect(notice).toContainText('Nova versão pronta!');

      // The home screen is idle, so the ready update activates and reloads.
      await page.waitForEvent('load', { timeout: 15_000 });
      await expect(page.locator('meta[name="e2e-version"]')).toHaveAttribute('content', 'v2');
      await expect
        .poll(() => page.evaluate(() => localStorage.getItem('pinta-brayan:v1:update-test')))
        .toBe('guardado');
      await expect
        .poll(() =>
          page.evaluate(async () => (await navigator.serviceWorker.getRegistrations()).length),
        )
        .toBe(1);
    } finally {
      if (child) {
        await stopAppServer(child);
      }
      rmSync(temp, { recursive: true, force: true });
    }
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
