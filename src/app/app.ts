import { Component } from '@angular/core';
import { PatientDashboard } from '../patient-dashboard/patient-dashboard';

@Component({
  selector: 'app-root',
  imports: [PatientDashboard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
