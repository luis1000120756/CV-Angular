import { Routes } from '@angular/router';
import { PageLayout } from './page-layout/page-layout';
import { PersonalMe } from './personal-me/personal-me';
import { Skills } from '../skills/skills';
import { Projects } from './projects/projects';
import { Contacts } from '../contacts/contacts';
import { PageHomePrincipal } from './page-home-principal/page-home-principal';

export const CvRoutes: Routes = [
  {
    path: '',
    component: PageLayout,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' }, // default dentro de /CV
      { path: 'home', component: PageHomePrincipal },
      { path: 'personalMe', component: PersonalMe },
      { path: 'skills', component: Skills },
      { path: 'projects', component: Projects },
      { path: 'contacts', component: Contacts },
    ],
  },
];
