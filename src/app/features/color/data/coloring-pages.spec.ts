import { COLORING_PAGES, findColoringPage } from './coloring-pages';

describe('coloring pages', () => {
  it('ships eight pages with unique ids', () => {
    expect(COLORING_PAGES.length).toBe(8);
    const ids = new Set(COLORING_PAGES.map((page) => page.id));
    expect(ids.size).toBe(COLORING_PAGES.length);
  });

  it('has valid, unique regions per page', () => {
    for (const page of COLORING_PAGES) {
      expect(page.regionIds.length).toBeGreaterThan(4);
      expect(page.regionCount).toBe(page.regionIds.length);

      const unique = new Set(page.regionIds);
      expect(unique.size).toBe(page.regionIds.length);
      expect(page.svg).toContain('data-region="fundo"');
    }
  });

  it('finds pages by id', () => {
    expect(findColoringPage('peixe')?.name).toBe('Peixinho');
    expect(findColoringPage('nope')).toBeUndefined();
  });
});
