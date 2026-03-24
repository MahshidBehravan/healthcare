import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Patient } from '../../models/patient.model';
import { PatientRow } from '../patient-row/patient-row';

@Component({
  selector: 'app-patient-list',
  imports: [PatientRow],
  templateUrl: './patient-list.html',
  styleUrl: './patient-list.css',
})
export class PatientList {
@Input() patients: Patient[] = [];
@Output() view = new EventEmitter<Patient>();
@Output() menu = new EventEmitter<{ type: string; patient: Patient }>();

  trackById(_: number, p: Patient) {
    return p.id;
  }

  onView(patient: Patient) {
  this.view.emit(patient);
}

onMenu(event: { type: string; patient: Patient }) {
  this.menu.emit(event);
}
}
