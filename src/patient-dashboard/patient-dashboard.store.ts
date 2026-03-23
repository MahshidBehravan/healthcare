import { Injectable, computed, effect, signal } from '@angular/core';
import { Patient } from './models/patient.model';
import { MOCK_PATIENTS } from './mock/patient.mock';
import { PatientFilters } from './components/filter-bar/filter-bar';

@Injectable()
export class PatientDashboardStore {
  readonly facilities = ['All', 'Devonshire', 'OakVill'];
  readonly units = ['All', 'Unit A', 'Unit B', 'Unit C'];
  readonly pageSize = 5;

  readonly filters = signal<PatientFilters>({
    facility: this.facilities[0],
    unit: this.units[0],
    search: '',
    tab: 'all',
  });

  readonly page = signal(1);
  readonly patients = signal<Patient[]>(MOCK_PATIENTS);

  readonly filteredPatients = computed(() => {
    const f = this.filters();
    const q = f.search.trim().toLowerCase();

    return this.patients().filter((p) => {
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q) ||
        p.provinceTags.some((t) => t.toLowerCase().includes(q));

      const matchesFacility =
        !f.facility ||
        f.facility === this.facilities[0] ||
        p.facility?.toLowerCase() === f.facility.toLowerCase();

      const matchesTab =
        f.tab === 'all' ? true :
        f.tab === 'opportunities' ? p.opportunity !== 'none' :
        true;

      const matchesUnit =
        !f.unit ||
        f.unit === this.units[0] ||
        p.unit?.toLowerCase() === f.unit.toLowerCase();

      return matchesSearch && matchesTab && matchesFacility && matchesUnit;
    });
  });

  readonly opportunitiesCount = computed(
    () => this.patients().filter((p) => p.opportunity !== 'none').length,
  );

  readonly pages = computed(() => {
    const total = this.filteredPatients().length;
    const pageCount = Math.max(1, Math.ceil(total / this.pageSize));
    return Array.from({ length: pageCount }, (_, i) => i + 1);
  });

  readonly pagedPatients = computed(() => {
    const current = Math.min(this.page(), this.pages()[this.pages().length - 1]);
    const start = (current - 1) * this.pageSize;
    return this.filteredPatients().slice(start, start + this.pageSize);
  });

  constructor() {
    effect(() => {
      this.filters();
      this.page.set(1);
    }, { allowSignalWrites: true });
  }

  updateFilters(patch: Partial<PatientFilters>) {
    this.filters.update((current) => ({ ...current, ...patch }));
  }

  setPage(page: number) {
    const last = this.pages()[this.pages().length - 1];
    this.page.set(Math.max(1, Math.min(page, last)));
  }

  prevPage() {
    this.setPage(this.page() - 1);
  }

  nextPage() {
    this.setPage(this.page() + 1);
  }
}
