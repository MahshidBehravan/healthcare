// src/app/patient-dashboard/models/patient.model.ts
export type OpportunityType = 'none' | 'doctorSuggestion' | 'medicalInfo';

export interface Patient {
  initials: string;
  name: string;
  id: string;             
  submissionDate: string; 
  provinceTags: string[]; 
  opportunity: OpportunityType;
  facility?: string; 
  unit?: string;
}
