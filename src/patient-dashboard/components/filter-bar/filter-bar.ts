import { Component, EventEmitter, Input, Output } from '@angular/core';

export type PatientTab = 'all' | 'opportunities' | 'critical' | 'scheduled';

export interface PatientFilters {
  facility: string;
  unit: string;
  search: string;
  tab: PatientTab;
}

@Component({
  selector: 'app-filter-bar',
  imports: [],
  templateUrl: './filter-bar.html',
  styleUrl: './filter-bar.css',
})
export class FilterBar {
 @Input() value: PatientFilters = { facility: 'all', unit: 'all', search: '', tab: 'all'};
  @Input() facilities: string[] = [];
  @Input() units: string[] = [];
  @Input() opportunitiesCount = 0;

  @Output() filtersChange = new EventEmitter<PatientFilters>();

  update(patch: Partial<PatientFilters>) {
    this.filtersChange.emit({ ...this.value, ...patch });
  }
}