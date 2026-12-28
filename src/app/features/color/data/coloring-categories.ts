import { ColoringCategory } from './coloring-page.model';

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
];
