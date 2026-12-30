import {
  COLORING_CATEGORIES,
  COLORING_PAGE_COUNT,
  COLORING_PAGES,
  findColoringPage,
} from './coloring-pages';

describe('coloring pages', () => {
  it('ships unique pages grouped into categories', () => {
    expect(COLORING_PAGES.length).toBe(72);
    expect(COLORING_PAGE_COUNT).toBe(COLORING_PAGES.length);
    const ids = new Set(COLORING_PAGES.map((page) => page.id));
    expect(ids.size).toBe(COLORING_PAGES.length);

    const categoryIds = new Set(COLORING_CATEGORIES.map((category) => category.id));
    for (const page of COLORING_PAGES) {
      expect(categoryIds.has(page.category)).toBe(true);
    }
    for (const category of COLORING_CATEGORIES) {
      expect(COLORING_PAGES.some((page) => page.category === category.id)).toBe(true);
    }
  });

  it('balances every group with eight figures each', () => {
    expect(COLORING_CATEGORIES.map((category) => category.id)).toEqual([
      'classicos',
      'veiculos',
      'herois',
      'dinossauros',
      'fundo-do-mar',
      'unicornios',
      'castelo',
      'fazenda',
      'espaco',
    ]);
    for (const category of COLORING_CATEGORIES) {
      expect(COLORING_PAGES.filter((page) => page.category === category.id)).toHaveLength(8);
    }

    expect(findColoringPage('heroi')?.category).toBe('herois');
    expect(findColoringPage('escudo')?.category).toBe('herois');
    expect(findColoringPage('joaninha')?.category).toBe('classicos');
    expect(findColoringPage('barco')?.category).toBe('veiculos');
    expect(findColoringPage('trator')?.name).toBe('Trator');
    expect(findColoringPage('trator')?.category).toBe('veiculos');
    expect(findColoringPage('carro')?.category).toBe('veiculos');
  });

  it('ships the dinosaur group with rich artwork of 13 to 15 regions', () => {
    const dinosaurs = COLORING_PAGES.filter((page) => page.category === 'dinossauros');

    expect(dinosaurs.map((page) => page.id)).toEqual([
      'tiranossauro',
      'triceratops',
      'estegossauro',
      'braquiossauro',
      'pterodactilo',
      'vulcao',
      'ovo-de-dino',
      'pegadas',
    ]);
    for (const page of dinosaurs) {
      expect(page.regionCount).toBeGreaterThanOrEqual(13);
      expect(page.regionCount).toBeLessThanOrEqual(15);
      expect(page.regionIds).not.toContain('fundo');
    }
  });

  it('ships the sea group with rich artwork of 13 to 15 regions', () => {
    const sea = COLORING_PAGES.filter((page) => page.category === 'fundo-do-mar');

    expect(sea.map((page) => page.id)).toEqual([
      'polvo',
      'tartaruga',
      'caranguejo',
      'baleia',
      'golfinho',
      'peixe-palhaco',
      'estrela-do-mar',
      'concha',
    ]);
    for (const page of sea) {
      expect(page.regionCount).toBeGreaterThanOrEqual(13);
      expect(page.regionCount).toBeLessThanOrEqual(15);
      expect(page.regionIds).not.toContain('fundo');
    }
  });

  it('ships the unicorn group with rich artwork of 13 to 15 regions', () => {
    const unicorns = COLORING_PAGES.filter((page) => page.category === 'unicornios');

    expect(unicorns.map((page) => page.id)).toEqual([
      'unicornio',
      'unicornio-alado',
      'unicornio-bebe',
      'narval',
      'arco-iris',
      'estrela-cadente',
      'lua-sonhadora',
      'coracao-magico',
    ]);
    for (const page of unicorns) {
      expect(page.regionCount).toBeGreaterThanOrEqual(13);
      expect(page.regionCount).toBeLessThanOrEqual(15);
      expect(page.regionIds).not.toContain('fundo');
    }
  });

  it('ships the castle group with rich artwork of 13 to 15 regions', () => {
    const castle = COLORING_PAGES.filter((page) => page.category === 'castelo');

    expect(castle.map((page) => page.id)).toEqual([
      'castelo',
      'poco-dos-desejos',
      'cavaleiro',
      'dragao',
      'fada',
      'mago',
      'coroa',
      'carruagem',
    ]);
    for (const page of castle) {
      expect(page.regionCount).toBeGreaterThanOrEqual(13);
      expect(page.regionCount).toBeLessThanOrEqual(15);
      expect(page.regionIds).not.toContain('fundo');
    }
  });

  it('ships the farm group with 14 regions per figure', () => {
    const farm = COLORING_PAGES.filter((page) => page.category === 'fazenda');

    expect(farm.map((page) => page.id)).toEqual([
      'celeiro',
      'vaca',
      'porco',
      'galinha',
      'cavalo',
      'ovelha',
      'pato',
      'espantalho',
    ]);
    for (const page of farm) {
      expect(page.regionCount).toBe(14);
      expect(page.regionIds).not.toContain('fundo');
    }
  });

  it('ships the space group with 14 regions per figure', () => {
    const space = COLORING_PAGES.filter((page) => page.category === 'espaco');

    expect(space.map((page) => page.id)).toEqual([
      'astronauta',
      'planeta',
      'disco-voador',
      'cometa',
      'satelite',
      'alienigena',
      'robo-espacial',
      'constelacao',
    ]);
    for (const page of space) {
      expect(page.regionCount).toBe(14);
      expect(page.regionIds).not.toContain('fundo');
    }
  });

  it('has valid, unique regions per page', () => {
    for (const page of COLORING_PAGES) {
      expect(page.regionIds.length).toBeGreaterThan(4);
      expect(page.regionCount).toBe(page.regionIds.length);

      const unique = new Set(page.regionIds);
      expect(unique.size).toBe(page.regionIds.length);
      // The pastel paper is still in the SVG, but it is not a paintable region.
      expect(page.svg).toContain('data-region="fundo"');
      expect(page.svg.match(/data-region="/g)?.length).toBe(page.regionCount + 1);
    }
  });

  it('finds pages by id', () => {
    expect(findColoringPage('peixe')?.name).toBe('Peixinho');
    expect(findColoringPage('nope')).toBeUndefined();
  });
});
