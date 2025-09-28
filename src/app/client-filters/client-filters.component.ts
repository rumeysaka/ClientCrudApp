import { Component, EventEmitter, Output, OnDestroy } from '@angular/core';

type StatusFilter =  'all' | 'active' | 'inactive';

@Component({
  selector: 'app-client-filters',
  standalone: false,
  template: `
      <div class="flex items-center justify-between">
        <div class="relative flex-1 max-w-sm">
          <svg class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
          <input
            type="text"
            placeholder="Search clients..."
            [value]="searchTerm"
            (input)="setSearchTerm($any($event.target).value)"
            class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div class="flex gap-2 ml-4">
          <button
            [class]="statusFilter === 'all' ? 'btn btn-primary': 'btn btn-secondary'"
            (click)="setStatusFilter('all')"
          >
            All
          </button>
          <button
            [class]="statusFilter === 'active' ? 'btn btn-primary': 'btn btn-secondary'"
            (click)="setStatusFilter('active')"
          >
            Active
          </button>
          <button
            [class]="statusFilter === 'inactive' ? 'btn btn-primary': 'btn btn-secondary'"
            (click)="setStatusFilter('inactive')"
          >
            Inactive
          </button>
        </div>
      </div>
  `,
  styles: ``
})
export class ClientSearchComponent implements OnDestroy {
  @Output() filtersChanged = new EventEmitter<{searchTerm: string, statusFilter: string}>();
  
  searchTerm: string = '';
  statusFilter: StatusFilter = 'all';
  private searchTimeout: ReturnType<typeof setTimeout> | null = null;

  setSearchTerm(value: string) {
    this.searchTerm = value;
    
    // Clear the previous timeout
    if (this.searchTimeout) {
      clearTimeout(this.searchTimeout);
    }
    
    // Set a new timeout to debounce the search
    this.searchTimeout = setTimeout(() => {
      this.emitFilters();
    }, 300); // Wait 300ms after user stops typing
  }

  setStatusFilter(status: StatusFilter) {
    this.statusFilter = status;
    this.emitFilters(); // Immediate filter for button clicks
  }

  private emitFilters() {
    this.filtersChanged.emit({
      searchTerm: this.searchTerm,
      statusFilter: this.statusFilter
    });
  }

  ngOnDestroy() {
    // Clean up timeout when component is destroyed
    if (this.searchTimeout) {
      clearTimeout(this.searchTimeout);
    }
  }
}
