import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-ltc',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './ltc.html',
  styleUrl: './ltc.css',
})
export class Ltc {
 private fb = inject(FormBuilder);

  readonly provinces = ['ON'];
  readonly genders = ['Male', 'Female', 'Other'];
  readonly facilities = ['Devonshire'];

  LTCpatientForm: FormGroup = this.fb.group({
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
    return this.LTCpatientForm.get('firstName');
  }

  get lastName() {
    return this.LTCpatientForm.get('lastName');
  }

  get dateOfBirth() {
    return this.LTCpatientForm.get('dateOfBirth');
  }

  get gender() {
    return this.LTCpatientForm.get('gender');
  }

  get phone() {
    return this.LTCpatientForm.get('phone');
  }

  get province() {
    return this.LTCpatientForm.get('province');
  }

  get facility() {
    return this.LTCpatientForm.get('facility');
  }

  get notes() {
    return this.LTCpatientForm.get('notes');
  }

  onSubmit(): void {
    if (this.LTCpatientForm.invalid) {
      this.LTCpatientForm.markAllAsTouched();
      return;
    }

    const formValue = this.LTCpatientForm.value;

    const payload = {
      ...formValue,
      createdAt: new Date().toISOString()
    };

    console.log('Patient form submitted:', payload);

    // here later:
    // this.patientService.createPatient(payload).subscribe(...)
  }

  onReset(): void {
    this.LTCpatientForm.reset({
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
