import { Routes } from '@angular/router';
import { OfflinePage } from './core/offline/offline.page';

const activityPage = () =>
  import('./features/activities/activity.page').then((module) => module.ActivityPage);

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
    loadChildren: () =>
      import('./features/color/color.routes').then((module) => module.COLOR_ROUTES),
  },
  {
    path: 'atividades',
    children: [
      {
        path: '',
        title: 'Brincar de pensar · Pinta, Brayan!',
        loadComponent: () =>
          import('./features/activities/activity-picker.page').then(
            (module) => module.ActivityPickerPage,
          ),
      },
      {
        path: ':activityId',
        title: 'Brincar de pensar · Pinta, Brayan!',
        loadComponent: activityPage,
      },
      {
        path: ':activityId/:challengeId',
        title: 'Brincar de pensar · Pinta, Brayan!',
        loadComponent: activityPage,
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
