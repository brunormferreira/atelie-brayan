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

  test('migra desenhos antigos do localStorage e guarda mais de 12 obras', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error') {
        errors.push(message.text());
      }
    });
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Pinta, Brayan!' })).toBeVisible();

    const newest = Date.now();
    await page.evaluate((createdAt) => {
      const image =
        'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/wAALCAABAAEBAREA/8QAFAABAAAAAAAAAAAAAAAAAAAACf/EABQQAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQEAAD8AKp//2Q==';
      const artworks = Array.from({ length: 13 }, (_, index) => ({
        id: `art_legacy_${index + 1}`,
        kind: 'drawing',
        image,
        title: `Obra antiga ${index + 1}`,
        createdAt: createdAt - index,
      }));
      localStorage.setItem('pinta-brayan:v1:gallery:items', JSON.stringify(artworks));
    }, newest);

    await page.reload();
    await expect(page.locator('.adventure--grape .adventure__count')).toHaveText('13');
    await page.goto('/#/gallery');
    await expect(page.locator('.art-card')).toHaveCount(13);
    await expect(page.locator('.art-card__copy strong').first()).toHaveText('Obra antiga 1');
    await expect
      .poll(() => page.evaluate(() => localStorage.getItem('pinta-brayan:v1:gallery:items')))
      .toBeNull();

    await page.reload();
    await expect(page.locator('.art-card')).toHaveCount(13);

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

  test('escolhe dinossauros, colore uma figura e guarda o progresso no grupo', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error') {
        errors.push(message.text());
      }
    });
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto('/#/color');
    await expect(page.getByRole('heading', { name: 'Livro de colorir' })).toBeVisible();

    const dinosaurTab = page.locator('.group-tab').filter({ hasText: 'Dinossauros' });
    await expect(dinosaurTab).toContainText('0/8');
    await dinosaurTab.click();
    await expect(dinosaurTab).toHaveClass(/group-tab--active/);
    await expect(page.locator('.figure-card')).toHaveCount(8);

    await page.locator('.figure-card').filter({ hasText: 'Tiranossauro' }).click();
    await expect(page).toHaveURL(/#\/color\/tiranossauro$/);
    await expect(page.getByRole('heading', { name: 'Tiranossauro' })).toBeVisible();

    const progress = page.locator('.color-caption__progress');
    await expect(progress).toContainText('0 de 14');

    const tail = page.locator('.coloring-art [data-region="cauda"]');
    await tail.click();
    await expect(tail).toHaveAttribute('fill', '#ff5d6c');
    await expect(progress).toContainText('1 de 14');

    await page.getByRole('button', { name: 'Azul', exact: true }).click();
    const head = page.locator('.coloring-art [data-region="cabeca"]');
    await head.focus();
    await page.keyboard.press('Enter');
    await expect(head).toHaveAttribute('fill', '#4d9bff');
    await expect(progress).toContainText('2 de 14');

    await page.reload();
    await expect(page.locator('.coloring-art [data-region="cauda"]')).toHaveAttribute(
      'fill',
      '#ff5d6c',
    );
    await expect(page.locator('.coloring-art [data-region="cabeca"]')).toHaveAttribute(
      'fill',
      '#4d9bff',
    );

    await page.goto('/#/color');
    await page.locator('.group-tab').filter({ hasText: 'Dinossauros' }).click();
    const card = page.locator('.figure-card').filter({ hasText: 'Tiranossauro' });
    await expect(card.locator('.figure-card__progress')).toHaveText('2/14');

    await card.click();
    await page.getByRole('button', { name: 'Colorir tudo com mágica' }).click();
    await expect(page.locator('.color-caption__done')).toContainText('Pronto!');
    await expect(page.locator('.coloring-art [data-region][fill="#ffffff"]')).toHaveCount(0);

    await page.goto('/#/color');
    await page.locator('.group-tab').filter({ hasText: 'Dinossauros' }).click();
    await expect(page.locator('.figure-card__done')).toHaveCount(1);

    expect(errors).toEqual([]);
  });

  test('escolhe o fundo do mar, colore uma figura e guarda o progresso no grupo', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error') {
        errors.push(message.text());
      }
    });
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto('/#/color');
    await expect(page.getByRole('heading', { name: 'Livro de colorir' })).toBeVisible();

    const seaTab = page.locator('.group-tab').filter({ hasText: 'Fundo do mar' });
    await expect(seaTab).toContainText('0/8');
    await seaTab.click();
    await expect(seaTab).toHaveClass(/group-tab--active/);
    await expect(page.locator('.figure-card')).toHaveCount(8);

    await page.locator('.figure-card').filter({ hasText: 'Polvo' }).click();
    await expect(page).toHaveURL(/#\/color\/polvo$/);
    await expect(page.getByRole('heading', { name: 'Polvo' })).toBeVisible();

    const progress = page.locator('.color-caption__progress');
    await expect(progress).toContainText('0 de 14');

    const arm = page.locator('.coloring-art [data-region="braco-3"]');
    await arm.click();
    await expect(arm).toHaveAttribute('fill', '#ff5d6c');
    await expect(progress).toContainText('1 de 14');

    await page.getByRole('button', { name: 'Azul', exact: true }).click();
    const head = page.locator('.coloring-art [data-region="cabeca"]');
    await head.focus();
    await page.keyboard.press('Enter');
    await expect(head).toHaveAttribute('fill', '#4d9bff');
    await expect(progress).toContainText('2 de 14');

    await page.reload();
    await expect(page.locator('.coloring-art [data-region="braco-3"]')).toHaveAttribute(
      'fill',
      '#ff5d6c',
    );
    await expect(page.locator('.coloring-art [data-region="cabeca"]')).toHaveAttribute(
      'fill',
      '#4d9bff',
    );

    await page.goto('/#/color');
    await page.locator('.group-tab').filter({ hasText: 'Fundo do mar' }).click();
    const card = page.locator('.figure-card').filter({ hasText: 'Polvo' });
    await expect(card.locator('.figure-card__progress')).toHaveText('2/14');

    await card.click();
    await page.getByRole('button', { name: 'Colorir tudo com mágica' }).click();
    await expect(page.locator('.color-caption__done')).toContainText('Pronto!');
    await expect(page.locator('.coloring-art [data-region][fill="#ffffff"]')).toHaveCount(0);

    await page.goto('/#/color');
    await page.locator('.group-tab').filter({ hasText: 'Fundo do mar' }).click();
    await expect(page.locator('.figure-card__done')).toHaveCount(1);

    expect(errors).toEqual([]);
  });

  test('escolhe os unicórnios, colore uma figura e guarda o progresso no grupo', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error') {
        errors.push(message.text());
      }
    });
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto('/#/color');
    await expect(page.getByRole('heading', { name: 'Livro de colorir' })).toBeVisible();

    const unicornTab = page.locator('.group-tab').filter({ hasText: 'Unicórnios' });
    await expect(unicornTab).toContainText('0/8');
    await unicornTab.click();
    await expect(unicornTab).toHaveClass(/group-tab--active/);
    await expect(page.locator('.figure-card')).toHaveCount(8);

    await page.locator('.figure-card').filter({ hasText: 'Unicórnio' }).first().click();
    await expect(page).toHaveURL(/#\/color\/unicornio$/);
    await expect(page.getByRole('heading', { name: 'Unicórnio', exact: true })).toBeVisible();

    const progress = page.locator('.color-caption__progress');
    await expect(progress).toContainText('0 de 14');

    const horn = page.locator('.coloring-art [data-region="chifre"]');
    await horn.click();
    await expect(horn).toHaveAttribute('fill', '#ff5d6c');
    await expect(progress).toContainText('1 de 14');

    await page.getByRole('button', { name: 'Azul', exact: true }).click();
    const body = page.locator('.coloring-art [data-region="corpo"]');
    await body.focus();
    await page.keyboard.press('Enter');
    await expect(body).toHaveAttribute('fill', '#4d9bff');
    await expect(progress).toContainText('2 de 14');

    await page.reload();
    await expect(page.locator('.coloring-art [data-region="chifre"]')).toHaveAttribute(
      'fill',
      '#ff5d6c',
    );
    await expect(page.locator('.coloring-art [data-region="corpo"]')).toHaveAttribute(
      'fill',
      '#4d9bff',
    );

    await page.goto('/#/color');
    await page.locator('.group-tab').filter({ hasText: 'Unicórnios' }).click();
    const card = page.locator('.figure-card').filter({ hasText: 'Unicórnio' }).first();
    await expect(card.locator('.figure-card__progress')).toHaveText('2/14');

    await card.click();
    await page.getByRole('button', { name: 'Colorir tudo com mágica' }).click();
    await expect(page.locator('.color-caption__done')).toContainText('Pronto!');
    await expect(page.locator('.coloring-art [data-region][fill="#ffffff"]')).toHaveCount(0);

    await page.goto('/#/color');
    await page.locator('.group-tab').filter({ hasText: 'Unicórnios' }).click();
    await expect(page.locator('.figure-card__done')).toHaveCount(1);

    expect(errors).toEqual([]);
  });

  test('escolhe o castelo, colore uma figura e guarda o progresso no grupo', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error') {
        errors.push(message.text());
      }
    });
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto('/#/color');
    await expect(page.getByRole('heading', { name: 'Livro de colorir' })).toBeVisible();

    const castleTab = page.locator('.group-tab').filter({ hasText: 'Castelo' });
    await expect(castleTab).toContainText('0/8');
    await castleTab.click();
    await expect(castleTab).toHaveClass(/group-tab--active/);
    await expect(page.locator('.figure-card')).toHaveCount(8);

    await page.locator('.figure-card').filter({ hasText: 'Castelo' }).first().click();
    await expect(page).toHaveURL(/#\/color\/castelo$/);
    await expect(page.getByRole('heading', { name: 'Castelo', exact: true })).toBeVisible();

    const progress = page.locator('.color-caption__progress');
    await expect(progress).toContainText('0 de 14');

    const flag = page.locator('.coloring-art [data-region="bandeira"]');
    await flag.click();
    await expect(flag).toHaveAttribute('fill', '#ff5d6c');
    await expect(progress).toContainText('1 de 14');

    await page.getByRole('button', { name: 'Azul', exact: true }).click();
    const gate = page.locator('.coloring-art [data-region="portao"]');
    await gate.focus();
    await page.keyboard.press('Enter');
    await expect(gate).toHaveAttribute('fill', '#4d9bff');
    await expect(progress).toContainText('2 de 14');

    await page.reload();
    await expect(page.locator('.coloring-art [data-region="bandeira"]')).toHaveAttribute(
      'fill',
      '#ff5d6c',
    );
    await expect(page.locator('.coloring-art [data-region="portao"]')).toHaveAttribute(
      'fill',
      '#4d9bff',
    );

    await page.goto('/#/color');
    await page.locator('.group-tab').filter({ hasText: 'Castelo' }).click();
    const card = page.locator('.figure-card').filter({ hasText: 'Castelo' }).first();
    await expect(card.locator('.figure-card__progress')).toHaveText('2/14');

    await card.click();
    await page.getByRole('button', { name: 'Colorir tudo com mágica' }).click();
    await expect(page.locator('.color-caption__done')).toContainText('Pronto!');
    await expect(page.locator('.coloring-art [data-region][fill="#ffffff"]')).toHaveCount(0);

    await page.goto('/#/color');
    await page.locator('.group-tab').filter({ hasText: 'Castelo' }).click();
    await expect(page.locator('.figure-card__done')).toHaveCount(1);

    expect(errors).toEqual([]);
  });

  test('escolhe a fazenda, colore uma figura e guarda o progresso no grupo', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error') {
        errors.push(message.text());
      }
    });
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto('/#/color');
    await expect(page.getByRole('heading', { name: 'Livro de colorir' })).toBeVisible();

    const farmTab = page.locator('.group-tab').filter({ hasText: 'Fazenda' });
    await expect(farmTab).toContainText('0/8');
    await farmTab.click();
    await expect(farmTab).toHaveClass(/group-tab--active/);
    await expect(page.locator('.figure-card')).toHaveCount(8);

    await page.locator('.figure-card').filter({ hasText: 'Celeiro' }).click();
    await expect(page).toHaveURL(/#\/color\/celeiro$/);
    await expect(page.getByRole('heading', { name: 'Celeiro' })).toBeVisible();

    const progress = page.locator('.color-caption__progress');
    await expect(progress).toContainText('0 de 14');

    const hay = page.locator('.coloring-art [data-region="fardo"]');
    await hay.click();
    await expect(hay).toHaveAttribute('fill', '#ff5d6c');
    await expect(progress).toContainText('1 de 14');

    await page.getByRole('button', { name: 'Azul', exact: true }).click();
    const roof = page.locator('.coloring-art [data-region="celeiro-telhado"]');
    await roof.focus();
    await page.keyboard.press('Enter');
    await expect(roof).toHaveAttribute('fill', '#4d9bff');
    await expect(progress).toContainText('2 de 14');

    await page.reload();
    await expect(page.locator('.coloring-art [data-region="fardo"]')).toHaveAttribute(
      'fill',
      '#ff5d6c',
    );
    await expect(page.locator('.coloring-art [data-region="celeiro-telhado"]')).toHaveAttribute(
      'fill',
      '#4d9bff',
    );

    await page.goto('/#/color');
    await page.locator('.group-tab').filter({ hasText: 'Fazenda' }).click();
    const card = page.locator('.figure-card').filter({ hasText: 'Celeiro' });
    await expect(card.locator('.figure-card__progress')).toHaveText('2/14');

    await card.click();
    await page.getByRole('button', { name: 'Colorir tudo com mágica' }).click();
    await expect(page.locator('.color-caption__done')).toContainText('Pronto!');
    await expect(page.locator('.coloring-art [data-region][fill="#ffffff"]')).toHaveCount(0);

    await page.goto('/#/color');
    await page.locator('.group-tab').filter({ hasText: 'Fazenda' }).click();
    await expect(page.locator('.figure-card__done')).toHaveCount(1);

    expect(errors).toEqual([]);
  });

  test('escolhe o espaço, colore uma figura e guarda o progresso no grupo', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error') {
        errors.push(message.text());
      }
    });
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto('/#/color');
    await expect(page.getByRole('heading', { name: 'Livro de colorir' })).toBeVisible();

    const spaceTab = page.locator('.group-tab').filter({ hasText: 'Espaço' });
    await expect(spaceTab).toContainText('0/8');
    await spaceTab.click();
    await expect(spaceTab).toHaveClass(/group-tab--active/);
    await expect(page.locator('.figure-card')).toHaveCount(8);

    await page.locator('.figure-card').filter({ hasText: 'Astronauta' }).click();
    await expect(page).toHaveURL(/#\/color\/astronauta$/);
    await expect(page.getByRole('heading', { name: 'Astronauta' })).toBeVisible();

    const progress = page.locator('.color-caption__progress');
    await expect(progress).toContainText('0 de 14');

    const planet = page.locator('.coloring-art [data-region="planeta"]');
    await planet.click();
    await expect(planet).toHaveAttribute('fill', '#ff5d6c');
    await expect(progress).toContainText('1 de 14');

    await page.getByRole('button', { name: 'Azul', exact: true }).click();
    const suit = page.locator('.coloring-art [data-region="traje"]');
    await suit.focus();
    await page.keyboard.press('Enter');
    await expect(suit).toHaveAttribute('fill', '#4d9bff');
    await expect(progress).toContainText('2 de 14');

    await page.reload();
    await expect(page.locator('.coloring-art [data-region="planeta"]')).toHaveAttribute(
      'fill',
      '#ff5d6c',
    );
    await expect(page.locator('.coloring-art [data-region="traje"]')).toHaveAttribute(
      'fill',
      '#4d9bff',
    );

    await page.goto('/#/color');
    await page.locator('.group-tab').filter({ hasText: 'Espaço' }).click();
    const card = page.locator('.figure-card').filter({ hasText: 'Astronauta' });
    await expect(card.locator('.figure-card__progress')).toHaveText('2/14');

    await card.click();
    await page.getByRole('button', { name: 'Colorir tudo com mágica' }).click();
    await expect(page.locator('.color-caption__done')).toContainText('Pronto!');
    await expect(page.locator('.coloring-art [data-region][fill="#ffffff"]')).toHaveCount(0);

    await page.goto('/#/color');
    await page.locator('.group-tab').filter({ hasText: 'Espaço' }).click();
    await expect(page.locator('.figure-card__done')).toHaveCount(1);

    expect(errors).toEqual([]);
  });

  test('brinca de ligar, contar, seguir caminho e ligar números, guardando o progresso', async ({
    page,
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
    await page.getByRole('link', { name: /Brincar de pensar/ }).click();
    await expect(page).toHaveURL(/#\/atividades$/);
    await expect(page.getByRole('heading', { name: 'Brincar de pensar' })).toBeVisible();
    await expect(page.locator('.activity-card')).toHaveCount(6);
    await expect(page.locator('.activities__note')).toContainText('0 de 25 desafios concluídos');

    // Ligar pares: um erro tranquilo, acertos e o desenho da linha.
    await page.locator('.activity-card').filter({ hasText: 'Quem combina?' }).click();
    await expect(page).toHaveURL(/#\/atividades\/pares\/bichos$/);
    await expect(page.getByRole('heading', { name: 'Quem combina?' })).toBeVisible();
    expect(await page.locator('.match__col').first().locator('.match-card').count()).toBe(3);
    expect(await page.locator('.match__col').nth(1).locator('.match-card').count()).toBe(3);

    await page.getByRole('button', { name: 'Cachorro', exact: true }).click();
    await page.getByRole('button', { name: 'Peixinho', exact: true }).click();
    await expect(page.locator('.match__status')).toContainText('Quase!');
    await expect(page.getByRole('button', { name: 'Cachorro', exact: true })).toBeEnabled();

    await page.getByRole('button', { name: 'Cachorro', exact: true }).click();
    await page.getByRole('button', { name: 'Ossinho', exact: true }).click();
    await expect(page.locator('.match__line')).toHaveCount(1);
    await expect(page.getByRole('button', { name: 'Cachorro', exact: true })).toBeDisabled();

    await page.getByRole('button', { name: 'Gatinho', exact: true }).click();
    await page.getByRole('button', { name: 'Peixinho', exact: true }).click();
    await page.getByRole('button', { name: 'Coelhinho', exact: true }).click();
    await page.getByRole('button', { name: 'Cenourinha', exact: true }).click();
    await expect(page.locator('.match__line')).toHaveCount(3);
    await expect(page.locator('.match__status')).toContainText('Você completou todos os pares!');
    await expect(page.locator('.activity-done')).toContainText(
      'Você juntou cada bicho à sua comida!',
    );
    await expect(page.locator('.toast')).toContainText('Você juntou cada bicho à sua comida!');

    // O progresso sobrevive a recarregar a página.
    await page.reload();
    await expect(page).toHaveURL(/#\/atividades\/pares\/bichos$/);
    await expect(page.locator('.activity-step--done')).toHaveCount(1);
    await expect(page.locator('.activity__done-chip')).toContainText('Já brincou');

    await page.getByRole('link', { name: 'Desafio 2: Frutas e cores' }).click();
    await expect(page).toHaveURL(/#\/atividades\/pares\/frutas$/);
    await expect(page.locator('.activity__prompt h2')).toHaveText('Frutas e cores');

    // Ligar números de 1 a 5: alternativa por teclado e desenho revelado.
    await page.goto('/#/atividades/numeros/casinha');
    await expect(page.getByRole('heading', { name: 'Ligue os números' })).toBeVisible();
    await expect(page.locator('.activity__prompt h2')).toHaveText('Casinha');

    await page.getByRole('button', { name: 'Número 3', exact: true }).click();
    await expect(page.locator('.numbers__status')).toContainText('Esse é o 3. Comece pelo 1.');
    await page.getByRole('button', { name: 'Número 1', exact: true }).click();
    await page.getByRole('button', { name: 'Número 2', exact: true }).click();
    await page.getByRole('button', { name: 'Número 3', exact: true }).focus();
    await page.keyboard.press('Enter');
    await page.getByRole('button', { name: 'Número 4', exact: true }).click();
    await page.getByRole('button', { name: 'Número 5', exact: true }).click();
    await expect(page.locator('.numbers__board--done')).toBeVisible();
    await expect(page.locator('.number-art__fill')).toHaveCount(1);
    await expect(page.locator('.activity-done')).toContainText('Olha a casinha!');
    await expect(page.locator('.activity-step')).toHaveCount(6);

    // Um dos novos desenhos: o peixinho.
    await page.getByRole('link', { name: 'Desafio 4: Peixinho' }).click();
    await expect(page).toHaveURL(/#\/atividades\/numeros\/peixinho$/);
    await expect(page.locator('.activity__prompt h2')).toHaveText('Peixinho');
    for (const number of [1, 2, 3, 4, 5]) {
      await page.getByRole('button', { name: `Número ${number}`, exact: true }).click();
    }
    await expect(page.locator('.numbers__board--done')).toBeVisible();
    await expect(page.locator('.number-art__detail')).toBeVisible();
    await expect(page.locator('.activity-done')).toContainText('Olha o peixinho!');

    // Seguir a linha: o dedo (mouse) acompanha o caminho curvo até o fim.
    await page.goto('/#/atividades/caminho/flor');
    await expect(page.getByRole('heading', { name: 'Siga a linha' })).toBeVisible();
    const trace = page.locator('.trace__board');
    await expect(trace).toBeVisible();
    const traceBox = await trace.boundingBox();
    if (!traceBox) {
      throw new Error('O tabuleiro de seguir a linha não tem dimensões');
    }
    const waypoints = [
      [12, 58],
      [30, 44],
      [50, 60],
      [70, 44],
      [88, 50],
    ] as const;
    const boardPoint = ([x, y]: readonly [number, number]): { x: number; y: number } => ({
      x: traceBox.x + (traceBox.width * x) / 100,
      y: traceBox.y + (traceBox.height * y) / 100,
    });
    const start = boardPoint(waypoints[0]);
    await page.mouse.move(start.x, start.y);
    await page.mouse.down();
    for (const waypoint of waypoints.slice(1)) {
      const target = boardPoint(waypoint);
      await page.mouse.move(target.x, target.y, { steps: 14 });
    }
    await page.mouse.up();
    await expect(trace).toHaveClass(/trace__board--done/);
    await expect(page.locator('.activity-done')).toContainText('A abelha chegou à flor');

    // Um dos novos caminhos: a joaninha até a folha com o caminho guiado.
    await expect(page.locator('.activity-step')).toHaveCount(6);
    await page.getByRole('link', { name: 'Desafio 6: Joaninha e a folha' }).click();
    await expect(page).toHaveURL(/#\/atividades\/caminho\/folha$/);
    await expect(page.locator('.activity__prompt h2')).toHaveText('Joaninha e a folha');
    await page.getByRole('button', { name: 'Mostrar o caminho' }).click();
    await expect(page.locator('.trace__board')).toHaveClass(/trace__board--done/);
    await expect(page.locator('.activity-done')).toContainText('A joaninha pousou na folha!');

    // Contar até 5: ligar cada grupo ao numeral.
    await page.goto('/#/atividades/conte/ate-5');
    await expect(page.getByRole('heading', { name: 'Conte e ligue' })).toBeVisible();
    await expect(page.locator('.match-card__cluster')).toHaveCount(3);
    await page.getByRole('button', { name: 'Grupo com 2 morangos' }).click();
    await page.getByRole('button', { name: 'Número 2', exact: true }).click();
    await page.getByRole('button', { name: 'Grupo com 4 peixinhos' }).click();
    await page.getByRole('button', { name: 'Número 4', exact: true }).click();
    await page.getByRole('button', { name: 'Grupo com 5 estrelinhas' }).click();
    await page.getByRole('button', { name: 'Número 5', exact: true }).click();
    await expect(page.locator('.activity-done')).toContainText('Você contou até 5!');

    // Classificar e guardar: pote errado devolve com calma, arrastar e tocar guardam.
    await page.goto('/#/atividades/classificar/cores');
    await expect(page.getByRole('heading', { name: 'Classificar e guardar' })).toBeVisible();
    await expect(page.locator('.sort-item')).toHaveCount(6);
    await expect(page.locator('.sort-bin')).toHaveCount(3);

    await page.getByRole('button', { name: 'Maçã', exact: true }).click();
    await page.getByRole('button', { name: 'Pote Azul', exact: true }).click();
    await expect(page.locator('.sort__status')).toContainText('Quase!');
    await expect(page.getByRole('button', { name: 'Maçã', exact: true })).toBeVisible();
    await expect(page.locator('.sort-bin--wrong')).toHaveCount(1);

    const apple = page.getByRole('button', { name: 'Maçã', exact: true });
    const redBin = page.locator('.sort-bin[data-bin-id="vermelho"]');
    const appleBox = await apple.boundingBox();
    const redBox = await redBin.boundingBox();
    if (!appleBox || !redBox) {
      throw new Error('Os potes ou os itens de classificar não têm dimensões');
    }
    await page.mouse.move(appleBox.x + appleBox.width / 2, appleBox.y + appleBox.height / 2);
    await page.mouse.down();
    await page.mouse.move(redBox.x + redBox.width / 2, redBox.y + redBox.height / 2, {
      steps: 12,
    });
    await page.mouse.up();
    await expect(redBin).toContainText('🍎');
    await expect(page.locator('.sort__ghost')).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Maçã', exact: true })).toHaveCount(0);

    await page.getByRole('button', { name: 'Peixinho', exact: true }).click();
    await page.getByRole('button', { name: 'Pote Azul', exact: true }).click();
    await page.getByRole('button', { name: 'Sol', exact: true }).click();
    await page.getByRole('button', { name: 'Pote Amarelo', exact: true }).click();
    await page.getByRole('button', { name: 'Coração', exact: true }).click();
    await page.getByRole('button', { name: 'Pote Vermelho', exact: true }).click();
    await page.getByRole('button', { name: 'Baleia', exact: true }).click();
    await page.getByRole('button', { name: 'Pote Azul', exact: true }).click();
    await page.getByRole('button', { name: 'Estrela', exact: true }).click();
    await page.getByRole('button', { name: 'Pote Amarelo', exact: true }).click();
    await expect(page.locator('.activity-done')).toContainText('Tudo guardado por cor!');
    await expect(page.locator('.activity-step')).toHaveCount(4);

    // Sequências e noções: padrão de frutas com toque direto, dica e áudio opcional.
    await page.goto('/#/atividades/sequencias/padrao');
    await expect(page.getByRole('heading', { name: 'Sequências e noções' })).toBeVisible();
    await expect(page.locator('.seq__token')).toHaveCount(4);
    const listen = page.getByRole('button', { name: 'Ouvir a instrução' });
    if ((await listen.count()) > 0) {
      await listen.click();
    }
    const sequenceApple = page.getByRole('button', { name: 'Maçã', exact: true });
    const sequenceBanana = page.getByRole('button', { name: 'Banana', exact: true });
    await sequenceBanana.click();
    await expect(page.locator('.seq__status')).toContainText('Quase! Olha: maçã, banana');
    await expect(sequenceBanana).toBeEnabled();
    await expect(sequenceApple).not.toHaveClass(/seq__option--hint/);
    await expect(page.locator('.seq__token--tail')).toHaveCount(2);
    await sequenceBanana.click();
    await expect(page.locator('.seq__status')).toContainText('Quase! Olha a dica');
    await expect(sequenceApple).toHaveClass(/seq__option--hint/);
    await expect(sequenceBanana).toBeEnabled();
    await sequenceApple.click();
    await expect(page.locator('.activity-done')).toContainText(
      'Você completou a sequência: maçã, banana, maçã, banana, maçã!',
    );

    // Do menor ao maior: teclado, toque e arrasto até os lugares certos.
    await page.goto('/#/atividades/sequencias/tamanho');
    await expect(page.locator('.seq__order-slot')).toHaveCount(3);
    await page.getByRole('button', { name: 'Lugar Menor vazio', exact: true }).click();
    await expect(page.locator('.seq__status')).toContainText('Primeiro toque em uma estrela');
    await page.getByRole('button', { name: 'Estrela grande', exact: true }).click();
    await page.getByRole('button', { name: 'Lugar Menor vazio', exact: true }).click();
    await expect(page.locator('.seq__status')).toContainText('Quase!');
    await expect(page.getByRole('button', { name: 'Estrela grande', exact: true })).toBeEnabled();

    const smallPiece = page.getByRole('button', { name: 'Estrela pequena', exact: true });
    await smallPiece.focus();
    await page.keyboard.press('Enter');
    await expect(smallPiece).toHaveAttribute('aria-pressed', 'true');
    const smallSlot = page.getByRole('button', { name: 'Lugar Menor vazio', exact: true });
    await smallSlot.focus();
    await page.keyboard.press('Enter');
    await expect(
      page.getByRole('button', { name: 'Lugar Menor: Estrela pequena', exact: true }),
    ).toBeDisabled();

    await page.getByRole('button', { name: 'Estrela média', exact: true }).click();
    await page.getByRole('button', { name: 'Lugar Médio vazio', exact: true }).click();

    const bigPiece = page.getByRole('button', { name: 'Estrela grande', exact: true });
    const bigSlot = page.getByRole('button', { name: 'Lugar Maior vazio', exact: true });
    const bigBox = await bigPiece.boundingBox();
    const slotBox = await bigSlot.boundingBox();
    if (!bigBox || !slotBox) {
      throw new Error('A estrela ou o lugar de ordenar não tem dimensões');
    }
    await page.mouse.move(bigBox.x + bigBox.width / 2, bigBox.y + bigBox.height / 2);
    await page.mouse.down();
    await page.mouse.move(slotBox.x + slotBox.width / 2, slotBox.y + slotBox.height / 2, {
      steps: 12,
    });
    await page.mouse.up();
    await expect(page.locator('.activity-done')).toContainText(
      'Pequena, média e grande! Você ordenou direitinho.',
    );

    // Igual/diferente e dentro/fora com duas rodadas cada.
    await page.goto('/#/atividades/sequencias/igual-diferente');
    await page.getByRole('button', { name: 'Porco', exact: true }).click();
    await expect(page.locator('.seq__status')).toContainText('Quase!');
    await page.getByRole('button', { name: 'Sapo', exact: true }).click();
    await expect(page.locator('.seq__round')).toContainText('Rodada 2 de 2');
    await page.getByRole('button', { name: 'Coelho', exact: true }).click();
    await expect(page.locator('.seq__status')).toContainText('Quase!');
    await page.getByRole('button', { name: 'Gato', exact: true }).click();
    await expect(page.locator('.activity-done')).toContainText('Você achou o igual e o diferente!');

    await page.goto('/#/atividades/sequencias/dentro-fora');
    await page.getByRole('button', { name: 'Bola', exact: true }).click();
    await expect(page.locator('.seq__status')).toContainText('Quase!');
    await page.getByRole('button', { name: 'Ursinho', exact: true }).click();
    await expect(page.locator('.seq__status')).toContainText('fora da caixa');
    await page.getByRole('button', { name: 'Carrinho', exact: true }).click();
    await expect(page.locator('.seq__status')).toContainText('Quase!');
    await page.getByRole('button', { name: 'Estrela', exact: true }).click();
    await expect(page.locator('.activity-done')).toContainText(
      'Dentro da cesta e fora da caixa! Você descobriu!',
    );

    // O seletor mostra o resumo guardado, mesmo depois de recarregar.
    await page.goto('/#/atividades');
    await expect(page.locator('.activities__note')).toContainText('11 de 25 desafios concluídos');
    await expect(page.locator('.activity-card').filter({ hasText: 'Quem combina?' })).toContainText(
      '1 de 3',
    );
    await expect(
      page.locator('.activity-card').filter({ hasText: 'Ligue os números' }),
    ).toContainText('2 de 6');
    await expect(
      page.locator('.activity-card').filter({ hasText: 'Classificar e guardar' }),
    ).toContainText('1 de 4');
    await expect(
      page.locator('.activity-card').filter({ hasText: 'Sequências e noções' }),
    ).toContainText('Pronto!');
    await page.reload();
    await expect(page.locator('.activities__note')).toContainText('11 de 25 desafios concluídos');
    await expect(page.locator('.activity-card').filter({ hasText: 'Siga a linha' })).toContainText(
      '2 de 6',
    );

    // Recomeçar as brincadeiras zera o progresso dos desafios, sem apagar o resto.
    await page.getByRole('button', { name: 'Recomeçar as brincadeiras' }).click();
    const dialog = page.getByRole('alertdialog', { name: 'Recomeçar as brincadeiras?' });
    await expect(dialog).toContainText('Seus desenhos e as cores das figuras continuam guardados');
    await dialog.getByRole('button', { name: 'Recomeçar', exact: true }).click();
    await expect(dialog).toBeHidden();
    await expect(page.locator('.activities__note')).toContainText('0 de 25 desafios concluídos');
    await expect(
      page.locator('.activity-card').filter({ hasText: 'Ligue os números' }),
    ).toContainText('Começar');
    await expect(
      page.locator('.activity-card').filter({ hasText: 'Sequências e noções' }),
    ).toContainText('Começar');
    await expect(page.getByRole('button', { name: 'Recomeçar as brincadeiras' })).toHaveCount(0);
    await page.reload();
    await expect(page.locator('.activities__note')).toContainText('0 de 25 desafios concluídos');
    await expect(page.locator('.activity-card').filter({ hasText: 'Quem combina?' })).toContainText(
      'Começar',
    );

    expect(errors).toEqual([]);
  });
});
