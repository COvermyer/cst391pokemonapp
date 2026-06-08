import { Routes } from '@angular/router';
import { TeamList } from './components/team-list/team-list';
import { DisplayTeam } from './components/display-team/display-team';
import { CreateTeam } from './components/create-team/create-team';

export const routes: Routes = [
  { path: '', redirectTo: '/team-list', pathMatch: 'full' },
  { path: 'team-list', component: TeamList },
  { path: 'teams',
    children: [
      { path: 'create', component: CreateTeam },
      { path: 'edit/:id', component: CreateTeam },
      { path: ':id', component: DisplayTeam }
    ]
  }
  // { path: 'teams/:id', component: DisplayTeam },
  // { path: 'teams/create', component: CreateTeam },
];
