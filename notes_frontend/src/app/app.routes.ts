import { Routes } from '@angular/router';
import { AppComponent } from './app.component';
// Components for lazy loading, but in this app, all are on one screen.

export const routes: Routes = [
  { path: '', component: AppComponent } // Single page
];
