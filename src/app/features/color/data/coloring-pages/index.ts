import { COLORING_CATEGORIES } from '../coloring-categories';
import {
  BACKGROUND_REGION_ID,
  ColoringCategoryId,
  ColoringPage,
  ColoringPageSeed,
} from '../coloring-page.model';
import { CASTELO } from './castelo';
import { CLASSICOS } from './classicos';
import { DINOSSAUROS } from './dinossauros';
import { ESPACO } from './espaco';
import { FAZENDA } from './fazenda';
import { FUNDO_DO_MAR } from './fundo-do-mar';
import { HEROIS } from './herois';
import { UNICORNIOS } from './unicornios';
import { VEICULOS } from './veiculos';

export * from '../coloring-categories';
export * from '../coloring-page.model';

/**
 * Artwork per group. The record is typed by category id so adding a group is
 * only possible after registering both its category and its page list.
 */
const PAGES_BY_CATEGORY: Readonly<Record<ColoringCategoryId, readonly ColoringPageSeed[]>> = {
  classicos: CLASSICOS,
  veiculos: VEICULOS,
  herois: HEROIS,
  dinossauros: DINOSSAUROS,
  'fundo-do-mar': FUNDO_DO_MAR,
  unicornios: UNICORNIOS,
  castelo: CASTELO,
  fazenda: FAZENDA,
  espaco: ESPACO,
};

/** Only the drawing itself is paintable; the pastel paper stays decorative. */
function extractRegions(svg: string): readonly string[] {
  return Array.from(svg.matchAll(/data-region="([^"]+)"/g), (match) => match[1]).filter(
    (regionId) => regionId !== BACKGROUND_REGION_ID,
  );
}

export const COLORING_PAGES: readonly ColoringPage[] = COLORING_CATEGORIES.flatMap((category) =>
  PAGES_BY_CATEGORY[category.id].map((page) => {
    const regionIds = extractRegions(page.svg);
    return {
      ...page,
      regionIds,
      regionCount: regionIds.length,
    };
  }),
);

export function findColoringPage(id: string): ColoringPage | undefined {
  return COLORING_PAGES.find((page) => page.id === id);
}
