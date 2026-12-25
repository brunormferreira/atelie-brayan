import { expect, test } from '@playwright/test';

test.describe('Pinta, Brayan!', () => {
  test('desenha, salva, recarrega e apaga um quadro', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error') {
        errors.push(message.text());
      }
    });
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Pinta, Brayan!' })).toBeVisible();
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
    await page.mouse.move(box.x + box.width * 0.55, box.y + box.height * 0.5, { steps: 8 });
    await page.mouse.move(box.x + box.width * 0.7, box.y + box.height * 0.65, { steps: 8 });
    await page.mouse.up();

    const undo = page.getByRole('button', { name: 'Desfazer' });
    await expect(undo).toBeEnabled();
    await undo.click();
    const redo = page.getByRole('button', { name: 'Refazer' });
    await expect(redo).toBeEnabled();
    await redo.click();

    const save = page.getByRole('button', { name: 'Salvar na galeria' });
    await expect(save).toBeEnabled();
    await save.click();
    await expect(page.locator('.toast')).toContainText('Guardado na galeria!');

    await page.goto('/#/gallery');
    await expect(page.locator('.art-card')).toHaveCount(1);
    await expect(page.locator('.art-card__copy strong')).toHaveText('Meu quadro');
    await expect(page.locator('.art-card img')).toHaveAttribute('src', /^data:image\/jpeg;base64,/);

    // The saved artwork and the draft both survive a full reload.
    await page.reload();
    await expect(page.locator('.art-card')).toHaveCount(1);
    await page.goto('/#/draw');
    await expect(page.getByRole('button', { name: 'Apagar o quadro' })).toBeEnabled();

    await page.goto('/#/gallery');
    await page.getByRole('button', { name: 'Apagar desenho' }).click();
    const dialog = page.getByRole('alertdialog');
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText('Apagar este desenho?');
    await dialog.getByRole('button', { name: 'Apagar' }).click();

    await expect(page.locator('.art-card')).toHaveCount(0);
    await expect(page.getByRole('heading', { name: 'A galeria está esperando!' })).toBeVisible();
    await page.reload();
    await expect(page.getByRole('heading', { name: 'A galeria está esperando!' })).toBeVisible();

    expect(errors).toEqual([]);
  });

  test('colore, guarda o progresso, completa com mágica e salva na galeria', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error') {
        errors.push(message.text());
      }
    });
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto('/#/color');
    await expect(page.getByRole('heading', { name: 'Livro de colorir' })).toBeVisible();
    await page.locator('.figure-card').filter({ hasText: 'Peixinho' }).click();
    await expect(page).toHaveURL(/#\/color\/peixe$/);
    await expect(page.getByRole('heading', { name: 'Peixinho' })).toBeVisible();

    const progress = page.locator('.color-caption__progress');
    const body = page.locator('.coloring-art [data-region="corpo"]');
    await expect(body).toHaveAttribute('role', 'button');
    await expect(body).toHaveAttribute('aria-label', 'Corpo, sem cor');
    const bodyBox = await body.boundingBox();
    if (!bodyBox) {
      throw new Error('A região do corpo não tem dimensões');
    }
    // Tap the top of the body, away from the eye and stripes drawn over it.
    await body.click({ position: { x: bodyBox.width * 0.5, y: bodyBox.height * 0.12 } });
    await expect(body).toHaveAttribute('fill', '#ff5d6c');
    await expect(body).toHaveAttribute('aria-label', 'Corpo, Vermelho');
    await expect(progress).toContainText('1 de');

    // Pick another color and paint by keyboard to keep the regions accessible.
    await page.getByRole('button', { name: 'Azul', exact: true }).click();
    const fin = page.locator('.coloring-art [data-region="barbatana-cima"]');
    await fin.focus();
    await page.keyboard.press('Enter');
    await expect(fin).toHaveAttribute('fill', '#4d9bff');
    await expect(progress).toContainText('2 de');

    await page.reload();
    await expect(page.locator('.coloring-art [data-region="corpo"]')).toHaveAttribute(
      'fill',
      '#ff5d6c',
    );
    await expect(page.locator('.coloring-art [data-region="barbatana-cima"]')).toHaveAttribute(
      'fill',
      '#4d9bff',
    );

    await page.getByRole('button', { name: 'Salvar na galeria' }).click();
    await expect(page.locator('.toast')).toContainText('Guardado na galeria!');
    await page.goto('/#/gallery');
    await expect(page.locator('.art-card__copy strong')).toHaveText('Peixinho');

    await page.goto('/#/color/peixe');
    await expect(page.getByRole('heading', { name: 'Peixinho' })).toBeVisible();
    await page.getByRole('button', { name: 'Colorir tudo com mágica' }).click();
    await expect(page.locator('.color-caption__done')).toContainText('Pronto!');
    await expect(page.locator('.color-cheer')).toBeVisible();
    await expect(page.locator('.coloring-art [data-region][fill="#ffffff"]')).toHaveCount(0);

    await page.getByRole('button', { name: 'Desfazer' }).click();
    await expect(page.locator('.color-caption__done')).toHaveCount(0);

    expect(errors).toEqual([]);
  });
});
