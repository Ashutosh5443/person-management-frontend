import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PersonListComponent } from './components/person-list/person-list.component';
import { PersonEditComponent } from './components/person-edit/person-edit.component';
import { AboutComponent } from './components/about/about.component'; // Import

const routes: Routes = [
  { path: '', component: PersonListComponent, pathMatch: 'full' },
  { path: 'people', component: PersonListComponent },
  { path: 'add', component: PersonEditComponent },
  { path: 'edit/:id', component: PersonEditComponent },
  // ✅ New Route
  { path: 'about', component: AboutComponent }, 
  { path: '**', redirectTo: 'people' }
];

@NgModule({
  // Keep the reload fix we added earlier
  imports: [RouterModule.forRoot(routes, { onSameUrlNavigation: 'reload' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }