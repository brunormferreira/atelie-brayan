export type ColoringCategoryId =
  | 'classicos'
  | 'veiculos'
  | 'herois'
  | 'dinossauros'
  | 'fundo-do-mar'
  | 'unicornios'
  | 'castelo'
  | 'fazenda'
  | 'espaco';

/** Region id of the decorative paper background. It is never painted. */
export const BACKGROUND_REGION_ID = 'fundo';

export interface ColoringCategory {
  readonly id: ColoringCategoryId;
  readonly name: string;
  readonly emoji: string;
  readonly tagline: string;
  /** Accent used by the group switcher. */
  readonly accent: string;
}

export interface ColoringPage {
  readonly id: string;
  readonly name: string;
  readonly emoji: string;
  readonly category: ColoringCategoryId;
  /** Card color in the page picker. */
  readonly accent: string;
  readonly description: string;
  readonly regionCount: number;
  readonly regionIds: readonly string[];
  readonly svg: string;
}

/** Raw artwork before the fillable regions are extracted from the SVG. */
export interface ColoringPageSeed {
  readonly id: string;
  readonly name: string;
  readonly emoji: string;
  readonly category: ColoringCategoryId;
  readonly accent: string;
  readonly description: string;
  readonly svg: string;
}
