import { COLORING_CATEGORIES, COLORING_PAGES, findColoringPage } from './coloring-pages';

describe('coloring pages', () => {
  it('ships unique pages grouped into categories', () => {
    expect(COLORING_PAGES.length).toBe(24);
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
    const classics = COLORING_PAGES.filter((page) => page.category === 'classicos');
    const vehicles = COLORING_PAGES.filter((page) => page.category === 'veiculos');
    const heroes = COLORING_PAGES.filter((page) => page.category === 'herois');

    expect(classics.length).toBe(8);
    expect(vehicles.length).toBe(8);
    expect(heroes.length).toBe(8);
    expect(findColoringPage('heroi')?.category).toBe('herois');
    expect(findColoringPage('escudo')?.category).toBe('herois');
    expect(findColoringPage('joaninha')?.category).toBe('classicos');
    expect(findColoringPage('barco')?.category).toBe('veiculos');
    expect(findColoringPage('trator')?.name).toBe('Trator');
    expect(findColoringPage('trator')?.category).toBe('veiculos');
    expect(findColoringPage('carro')?.category).toBe('veiculos');
  });

  it('has valid, unique regions per page', () => {
    for (const page of COLORING_PAGES) {
      expect(page.regionIds.length).toBeGreaterThan(4);
      expect(page.regionCount).toBe(page.regionIds.length);

      const unique = new Set(page.regionIds);
      expect(unique.size).toBe(page.regionIds.length);
      expect(page.svg).toContain('data-region="fundo"');
      expect(page.svg.match(/data-region="/g)?.length).toBe(page.regionCount);
    }
  });

  it('finds pages by id', () => {
    expect(findColoringPage('peixe')?.name).toBe('Peixinho');
    expect(findColoringPage('nope')).toBeUndefined();
  });
});
