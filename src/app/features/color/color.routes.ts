import { Routes } from '@angular/router';
import { ColoringStore } from './state/coloring.store';

/** Loaded together with the coloring book so the SVG catalog stays lazy. */
export const COLOR_ROUTES: Routes = [
  {
    path: '',
    providers: [ColoringStore],
    children: [
      {
        path: '',
        title: 'Colorir · Pinta, Brayan!',
        loadComponent: () =>
          import('./coloring-picker.page').then((module) => module.ColoringPickerPage),
      },
      {
        path: ':pageId',
        title: 'Colorir · Pinta, Brayan!',
        loadComponent: () => import('./coloring.page').then((module) => module.ColoringPage),
      },
    ],
  },
];
