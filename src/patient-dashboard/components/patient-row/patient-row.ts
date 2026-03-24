import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Patient } from '../../models/patient.model';

interface FormOption {
  key: string;
  label: string;
  icon: string;
}

const FORM_CONFIG: Record<string, FormOption[]> = {
  BC: [
    { key: 'bc', label: 'BC Form', icon: 'assignment' }
  ],
  LTC: [
    { key: 'ltc', label: 'LTC Form', icon: 'description' },
    { key: 'po', label: 'PO Form', icon: 'folder_open' }

  ],
  ON: [
    { key: 'ltc', label: 'LTC Form', icon: 'description' }
  ]
};


@Component({
  selector: 'app-patient-row',
  standalone: true,
  imports: [],
  templateUrl: './patient-row.html',
  styleUrl: './patient-row.css',
})
export class PatientRow {
  @Input() patient!: Patient;

  
  @Output() view = new EventEmitter<Patient>();
  @Output() menu = new EventEmitter<{ type: string; patient: Patient }>();

  isMenuOpen = false;

  toggleMenu(event: MouseEvent): void {
    event.stopPropagation();
    this.isMenuOpen = !this.isMenuOpen;
  }

  openForm(type: string): void {
    this.menu.emit({ type, patient: this.patient });
    this.isMenuOpen = false;
  }

  get availableForms(): FormOption[] {
    const tags = this.patient.provinceTags ?? [];
    const forms: FormOption[] = [];

    tags.forEach(tag => {
      if (FORM_CONFIG[tag]) {
        forms.push(...FORM_CONFIG[tag]);
      }
    });

    const allForms = [...forms];

    return allForms.filter(
      (form, index, self) =>
        index === self.findIndex(item => item.key === form.key)
    );
  }
}