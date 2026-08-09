import { Routes } from '@angular/router';

import { TripListComponent } from './components/trip-list/trip-list.component';
import { EditTripComponent } from './components/edit-trip/edit-trip.component';
import { AddTripComponent } from './components/add-trip/add-trip.component';

export const routes: Routes = [
  { path: '', component: TripListComponent },
  { path: 'edit-trip', component: EditTripComponent },
  { path: 'add-trip', component: AddTripComponent }
];
