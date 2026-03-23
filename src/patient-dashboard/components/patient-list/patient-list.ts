import { Component, EventEmitter, Input, Output } from '@angular/core';
import { PatientRow } from "../patient-row/patient-row";
import { Patient } from '../../models/patient.model';

@Component({
  selector: 'app-patient-list',
  imports: [PatientRow],
  templateUrl: './patient-list.html',
  styleUrl: './patient-list.css',
})
export class PatientList {
@Input() patients: Patient[] = [];
  @Output() view = new EventEmitter<Patient>();
  @Output() menu = new EventEmitter<Patient>();

  trackById(_: number, p: Patient) {
    return p.id;
  }
}
