import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./layout/public-layout/public-layout.component').then(m => m.PublicLayoutComponent),
    children: [
      {
        path: '',
        loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent)
      },
      {
        path: 'browse',
        loadComponent: () => import('./features/browse/browse.component').then(m => m.BrowseComponent)
      },
      {
        path: 'modules/:moduleName',
        loadComponent: () => import('./features/module-detail/module-detail.component').then(m => m.ModuleDetailComponent)
      },
      {
        path: 'docs',
        loadComponent: () => import('./features/docs/docs.component').then(m => m.DocsComponent)
      },
      {
        path: 'about',
        loadComponent: () => import('./features/about/about.component').then(m => m.AboutComponent)
      }
    ]
  },
  {
    path: '**',
    redirectTo: ''
  }
];
