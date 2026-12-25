import { Routes } from '@angular/router';
import { OfflinePage } from './core/offline/offline.page';
import { ColoringStore } from './features/color/state/coloring.store';

export const routes: Routes = [
  {
    path: '',
    title: 'Pinta, Brayan!',
    loadComponent: () => import('./features/home/home.page').then((module) => module.HomePage),
  },
  {
    path: 'draw',
    title: 'Meu quadro · Pinta, Brayan!',
    loadComponent: () => import('./features/draw/draw.page').then((module) => module.DrawPage),
  },
  {
    path: 'color',
    providers: [ColoringStore],
    children: [
      {
        path: '',
        title: 'Colorir · Pinta, Brayan!',
        loadComponent: () =>
          import('./features/color/coloring-picker.page').then(
            (module) => module.ColoringPickerPage,
          ),
      },
      {
        path: ':pageId',
        title: 'Colorir · Pinta, Brayan!',
        loadComponent: () =>
          import('./features/color/coloring.page').then((module) => module.ColoringPage),
      },
    ],
  },
  {
    path: 'gallery',
    title: 'Meus desenhos · Pinta, Brayan!',
    loadComponent: () =>
      import('./features/gallery/gallery.page').then((module) => module.GalleryPage),
  },
  {
    path: 'offline',
    title: 'Sem internet · Pinta, Brayan!',
    component: OfflinePage,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
