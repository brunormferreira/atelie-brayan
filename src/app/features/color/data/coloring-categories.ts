import { ColoringCategory } from './coloring-page.model';

/** Every group ships eight figures; checked by the catalog spec. */
export const COLORING_PAGES_PER_CATEGORY = 8;

/** Groups shown in the coloring book picker. Order here is the display order. */
export const COLORING_CATEGORIES: readonly ColoringCategory[] = [
  {
    id: 'classicos',
    name: 'Clássicos',
    emoji: '🌈',
    tagline: 'Os primeiros favoritos',
    accent: '#ffd166',
  },
  {
    id: 'veiculos',
    name: 'Veículos',
    emoji: '🚜',
    tagline: 'Motores em ação',
    accent: '#63a4ff',
  },
  {
    id: 'herois',
    name: 'Super-heróis',
    emoji: '🦸',
    tagline: 'Poderes de colorir',
    accent: '#ff7b7b',
  },
  {
    id: 'dinossauros',
    name: 'Dinossauros',
    emoji: '🦖',
    tagline: 'Rugidos e descobertas',
    accent: '#8fd68d',
  },
  {
    id: 'fundo-do-mar',
    name: 'Fundo do mar',
    emoji: '🌊',
    tagline: 'Bolhas e aventuras',
    accent: '#63c7ff',
  },
  {
    id: 'unicornios',
    name: 'Unicórnios',
    emoji: '🦄',
    tagline: 'Magia e arco-íris',
    accent: '#f58ed2',
  },
  {
    id: 'castelo',
    name: 'Castelo',
    emoji: '🏰',
    tagline: 'Reis, dragões e magia',
    accent: '#b79cff',
  },
  {
    id: 'fazenda',
    name: 'Fazenda',
    emoji: '🐄',
    tagline: 'Bichos e vida no campo',
    accent: '#9ed36a',
  },
  {
    id: 'espaco',
    name: 'Espaço',
    emoji: '🌌',
    tagline: 'Estrelas e aventuras',
    accent: '#8aa8ff',
  },
];

/** Lightweight count for the home card without loading the SVG catalog. */
export const COLORING_PAGE_COUNT = COLORING_CATEGORIES.length * COLORING_PAGES_PER_CATEGORY;
