import { Routes } from '@angular/router';
import { PersonListComponent } from './components/person-list/person-list.component';
import { PersonEditComponent } from './components/person-edit/person-edit.component';
import { PersonDeleteComponent } from './components/person-delete/person-delete.component';

export const routes: Routes = [
  { path: '', redirectTo: '/persons', pathMatch: 'full' },
  { path: 'persons', component: PersonListComponent },
  { path: 'person/add', component: PersonEditComponent },
  { path: 'person/edit/:id', component: PersonEditComponent },
  { path: 'person/delete/:id', component: PersonDeleteComponent }
];