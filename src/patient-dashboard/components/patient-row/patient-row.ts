import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Patient } from '../../models/patient.model';

@Component({
  selector: 'app-patient-row',
  imports: [],
  templateUrl: './patient-row.html',
  styleUrl: './patient-row.css',
})
export class PatientRow {
  @Input({ required: true }) patient!: Patient;
  @Output() view = new EventEmitter<Patient>();
  @Output() menu = new EventEmitter<Patient>();
}
