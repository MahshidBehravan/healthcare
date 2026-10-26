import { Routes } from '@angular/router';
import { PatientDashboard } from '../patient-dashboard/patient-dashboard';
import { Ltc } from '../patient-dashboard/components/forms/ltc/ltc';
import { Bc } from '../patient-dashboard/components/forms/bc/bc';
import { Po } from '../patient-dashboard/components/forms/po/po';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'patients',
    pathMatch: 'full'
  },
  {
    path: 'patients',
    children: [
      { path: '', component: PatientDashboard },
      { path: 'forms/ltc/:id', component: Ltc },
      { path: 'forms/bc/:id', component: Bc },
      { path: 'forms/po/:id', component: Po }
    ]
  }
];
