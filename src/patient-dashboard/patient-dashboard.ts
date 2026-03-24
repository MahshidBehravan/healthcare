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

  onMenu(event: { type: string; patient: Patient }) {
   const id = event.patient.id;

  switch (event.type) {

    case 'ltc':
      window.open(`/patients/forms/ltc/${id}`, '_blank');
      break;

    case 'bc':
      window.open(`/patients/forms/bc/${id}`, '_blank');
      break;

    case 'po':
      window.open(`/patients/forms/po/${id}`, '_blank');
      break;
  }
}
}
