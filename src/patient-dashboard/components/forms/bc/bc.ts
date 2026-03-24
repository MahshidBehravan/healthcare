import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-bc',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './bc.html',
  styleUrl: './bc.css',
})
export class Bc {
  private fb = inject(FormBuilder);

  readonly provinces = ['BC'];
  readonly genders = ['Male', 'Female', 'Other'];
  readonly facilities = [ 'OakVill'];

  patientForm: FormGroup = this.fb.group({
    firstName: ['', [Validators.required, Validators.minLength(2)]],
    lastName: ['', [Validators.required, Validators.minLength(2)]],
    dateOfBirth: ['', Validators.required],
    gender: ['', Validators.required],
    phone: [
      '',
      [
        Validators.required,
        Validators.pattern(/^[0-9+\-\s()]{10,20}$/)
      ]
    ],
    province: ['', Validators.required],
    facility: ['', Validators.required],
    notes: ['']
  });

  get firstName() {
    return this.patientForm.get('firstName');
  }

  get lastName() {
    return this.patientForm.get('lastName');
  }

  get dateOfBirth() {
    return this.patientForm.get('dateOfBirth');
  }

  get gender() {
    return this.patientForm.get('gender');
  }

  get phone() {
    return this.patientForm.get('phone');
  }

  get province() {
    return this.patientForm.get('province');
  }

  get facility() {
    return this.patientForm.get('facility');
  }

  get notes() {
    return this.patientForm.get('notes');
  }

  onSubmit(): void {
    if (this.patientForm.invalid) {
      this.patientForm.markAllAsTouched();
      return;
    }

    const formValue = this.patientForm.value;

    const payload = {
      ...formValue,
      createdAt: new Date().toISOString()
    };

    console.log('Patient form submitted:', payload);

    // here later:
    // this.patientService.createPatient(payload).subscribe(...)
  }

  onReset(): void {
    this.patientForm.reset({
      firstName: '',
      lastName: '',
      dateOfBirth: '',
      gender: '',
      phone: '',
      province: '',
      facility: '',
      notes: ''
    });
  }
}