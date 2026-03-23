import { Component } from '@angular/core';
import { FilterBar } from './components/filter-bar/filter-bar';
import { PatientList } from './components/patient-list/patient-list';
import { Pagination } from './components/pagination/pagination';
import { Footer } from './components/footer/footer';
import { Patient } from './models/patient.model';
import { NavbarComponent } from './components/navbar/navbar.component';
import { PatientDashboardStore } from './patient-dashboard.store';

@Component({
  selector: 'app-patient-dashboard',
  imports: [FilterBar, PatientList, Pagination, Footer, NavbarComponent],
  templateUrl: './patient-dashboard.html',
  styleUrl: './patient-dashboard.css',
  providers: [PatientDashboardStore],
})
export class PatientDashboard {
  constructor(public store: PatientDashboardStore) {}

  onView(p: Patient) {
    console.log('view', p);
  }

  onMenu(p: Patient) {
    console.log('menu', p);
  }
}
