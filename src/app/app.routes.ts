import { Routes } from '@angular/router';
import { Header } from './components/header/header';
import { CvRoutes } from './pages/pages.routes';
import { PageLayout } from './pages/page-layout/page-layout';

export const routes: Routes = [
  {
    path: 'CV',
    component: PageLayout,
    children: CvRoutes,
  },
  { path: '', redirectTo: 'CV', pathMatch: 'full' },
  // 404 simple -> redirige a CV
  { path: '**', redirectTo: 'CV' },
];
