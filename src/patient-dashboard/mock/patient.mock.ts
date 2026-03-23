import { Patient } from '../models/patient.model';  

export const MOCK_PATIENTS: Patient[] = [
 { initials: 'EM', name: 'Emily Martin', id: '1001-ON', submissionDate: 'Oct 01, 2023', provinceTags: ['ON'], opportunity: 'none', facility: 'Devonshire', unit: 'Unit A' },
{ initials: 'NJ', name: 'Noah Johnson', id: '1002-BC', submissionDate: 'Oct 02, 2023', provinceTags: ['BC'], opportunity: 'doctorSuggestion', facility: 'OakVill', unit: 'Unit B' },
{ initials: 'SC', name: 'Sophia Chen', id: '1003-SK', submissionDate: 'Oct 03, 2023', provinceTags: ['SK'], opportunity: 'none', facility: 'MapleCare', unit: 'Unit C' },
{ initials: 'LB', name: 'Liam Brown', id: '1004-ON', submissionDate: 'Oct 04, 2023', provinceTags: ['ON'], opportunity: 'medicalInfo', facility: 'Devonshire', unit: 'Unit D' },
{ initials: 'AG', name: 'Ava Garcia', id: '1005-BC', submissionDate: 'Oct 05, 2023', provinceTags: ['BC'], opportunity: 'none', facility: 'OakVill', unit: 'Unit A' },

{ initials: 'MW', name: 'Mason Wilson', id: '1006-SK', submissionDate: 'Oct 06, 2023', provinceTags: ['SK'], opportunity: 'doctorSuggestion', facility: 'MapleCare', unit: 'Unit B' },
{ initials: 'IC', name: 'Isabella Clark', id: '1007-ON', submissionDate: 'Oct 07, 2023', provinceTags: ['ON'], opportunity: 'none', facility: 'Devonshire', unit: 'Unit C' },
{ initials: 'EW', name: 'Ethan Walker', id: '1008-BC', submissionDate: 'Oct 08, 2023', provinceTags: ['BC'], opportunity: 'medicalInfo', facility: 'OakVill', unit: 'Unit D' },
{ initials: 'MH', name: 'Mia Hall', id: '1009-SK', submissionDate: 'Oct 09, 2023', provinceTags: ['SK'], opportunity: 'none', facility: 'MapleCare', unit: 'Unit A' },
{ initials: 'JL', name: 'James Lewis', id: '1010-ON', submissionDate: 'Oct 10, 2023', provinceTags: ['ON'], opportunity: 'doctorSuggestion', facility: 'Devonshire', unit: 'Unit B' },

{ initials: 'CH', name: 'Charlotte Harris', id: '1011-BC', submissionDate: 'Oct 11, 2023', provinceTags: ['BC'], opportunity: 'none', facility: 'OakVill', unit: 'Unit C' },
{ initials: 'BW', name: 'Benjamin White', id: '1012-SK', submissionDate: 'Oct 12, 2023', provinceTags: ['SK'], opportunity: 'medicalInfo', facility: 'MapleCare', unit: 'Unit D' },
{ initials: 'AE', name: 'Amelia Evans', id: '1013-ON', submissionDate: 'Oct 13, 2023', provinceTags: ['ON'], opportunity: 'none', facility: 'Devonshire', unit: 'Unit A' },
{ initials: 'LH', name: 'Lucas Hill', id: '1014-BC', submissionDate: 'Oct 14, 2023', provinceTags: ['BC'], opportunity: 'doctorSuggestion', facility: 'OakVill', unit: 'Unit B' },
{ initials: 'GE', name: 'Grace Edwards', id: '1015-SK', submissionDate: 'Oct 15, 2023', provinceTags: ['SK'], opportunity: 'none', facility: 'MapleCare', unit: 'Unit C' },

{ initials: 'HJ', name: 'Henry Jones', id: '1016-ON', submissionDate: 'Oct 16, 2023', provinceTags: ['ON'], opportunity: 'medicalInfo', facility: 'Devonshire', unit: 'Unit D' },
{ initials: 'EL', name: 'Ella Lopez', id: '1017-BC', submissionDate: 'Oct 17, 2023', provinceTags: ['BC'], opportunity: 'none', facility: 'OakVill', unit: 'Unit A' },
{ initials: 'AL', name: 'Alexander Lee', id: '1018-SK', submissionDate: 'Oct 18, 2023', provinceTags: ['SK'], opportunity: 'doctorSuggestion', facility: 'MapleCare', unit: 'Unit B' },
{ initials: 'ZP', name: 'Zoe Parker', id: '1019-ON', submissionDate: 'Oct 19, 2023', provinceTags: ['ON'], opportunity: 'none', facility: 'Devonshire', unit: 'Unit C' },
{ initials: 'DO', name: 'Daniel Ortiz', id: '1020-BC', submissionDate: 'Oct 20, 2023', provinceTags: ['BC'], opportunity: 'medicalInfo', facility: 'OakVill', unit: 'Unit D' },

{ initials: 'VL', name: 'Victoria Long', id: '1021-SK', submissionDate: 'Oct 21, 2023', provinceTags: ['SK'], opportunity: 'none', facility: 'MapleCare', unit: 'Unit A' },
{ initials: 'MJ', name: 'Michael Young', id: '1022-ON', submissionDate: 'Oct 22, 2023', provinceTags: ['ON'], opportunity: 'doctorSuggestion', facility: 'Devonshire', unit: 'Unit B' },
{ initials: 'NC', name: 'Nora Cooper', id: '1023-BC', submissionDate: 'Oct 23, 2023', provinceTags: ['BC'], opportunity: 'none', facility: 'OakVill', unit: 'Unit C' },
{ initials: 'WG', name: 'William Green', id: '1024-SK', submissionDate: 'Oct 24, 2023', provinceTags: ['SK'], opportunity: 'medicalInfo', facility: 'MapleCare', unit: 'Unit D' },
{ initials: 'HC', name: 'Harper Cox', id: '1025-ON', submissionDate: 'Oct 25, 2023', provinceTags: ['ON'], opportunity: 'none', facility: 'Devonshire', unit: 'Unit A' },

{ initials: 'SW', name: 'Samuel Ward', id: '1026-BC', submissionDate: 'Oct 26, 2023', provinceTags: ['BC'], opportunity: 'doctorSuggestion', facility: 'OakVill', unit: 'Unit B' },
{ initials: 'AN', name: 'Aria Nguyen', id: '1027-SK', submissionDate: 'Oct 27, 2023', provinceTags: ['SK'], opportunity: 'none', facility: 'MapleCare', unit: 'Unit C' },
{ initials: 'JW', name: 'Jack Wood', id: '1028-ON', submissionDate: 'Oct 28, 2023', provinceTags: ['ON'], opportunity: 'medicalInfo', facility: 'Devonshire', unit: 'Unit D' },
{ initials: 'SL', name: 'Scarlett Lewis', id: '1029-BC', submissionDate: 'Oct 29, 2023', provinceTags: ['BC'], opportunity: 'none', facility: 'OakVill', unit: 'Unit A' },
{ initials: 'DR', name: 'David Roberts', id: '1030-SK', submissionDate: 'Oct 30, 2023', provinceTags: ['SK'], opportunity: 'doctorSuggestion', facility: 'MapleCare', unit: 'Unit B' },

{ initials: 'PN', name: 'Penelope Nelson', id: '1031-ON', submissionDate: 'Oct 31, 2023', provinceTags: ['ON'], opportunity: 'none', facility: 'Devonshire', unit: 'Unit C' },
{ initials: 'JO', name: 'Joseph Owens', id: '1032-BC', submissionDate: 'Nov 01, 2023', provinceTags: ['BC'], opportunity: 'medicalInfo', facility: 'OakVill', unit: 'Unit D' },
{ initials: 'LM', name: 'Lily Mitchell', id: '1033-SK', submissionDate: 'Nov 02, 2023', provinceTags: ['SK'], opportunity: 'none', facility: 'MapleCare', unit: 'Unit A' },
{ initials: 'MO', name: 'Matthew Ortiz', id: '1034-ON', submissionDate: 'Nov 03, 2023', provinceTags: ['ON'], opportunity: 'doctorSuggestion', facility: 'Devonshire', unit: 'Unit B' },
{ initials: 'AB', name: 'Abigail Brooks', id: '1035-BC', submissionDate: 'Nov 04, 2023', provinceTags: ['BC'], opportunity: 'none', facility: 'OakVill', unit: 'Unit C' },

{ initials: 'CG', name: 'Christopher Gray', id: '1036-SK', submissionDate: 'Nov 05, 2023', provinceTags: ['SK'], opportunity: 'medicalInfo', facility: 'MapleCare', unit: 'Unit D' },
{ initials: 'EH', name: 'Emily Hughes', id: '1037-ON', submissionDate: 'Nov 06, 2023', provinceTags: ['ON'], opportunity: 'none', facility: 'Devonshire', unit: 'Unit A' },
{ initials: 'LN', name: 'Logan Nelson', id: '1038-BC', submissionDate: 'Nov 07, 2023', provinceTags: ['BC'], opportunity: 'doctorSuggestion', facility: 'OakVill', unit: 'Unit B' },
{ initials: 'SB', name: 'Sofia Bennett', id: '1039-SK', submissionDate: 'Nov 08, 2023', provinceTags: ['SK'], opportunity: 'none', facility: 'MapleCare', unit: 'Unit C' },
{ initials: 'AW', name: 'Andrew West', id: '1040-ON', submissionDate: 'Nov 09, 2023', provinceTags: ['ON'], opportunity: 'medicalInfo', facility: 'Devonshire', unit: 'Unit D' }

  
];