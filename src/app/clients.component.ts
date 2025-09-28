import { HttpClient } from "@angular/common/http";
import { Component } from "@angular/core";
import { ClientService } from "./client.service";
import { Client, PaginatedClientResponse } from "./models/client.model";

@Component({
  selector: "app-clients",
  template: `
    <div
      class="flex justify-center flex-col m-4 border border-gray-300 rounded p-4"
    >
      <h3 class="text-lg font-medium mb-2">Filter clients</h3>
      <div class="flex flex-row justify-between items-center">
        <app-client-filters
          (filtersChanged)="onFiltersChanged($event)"
        ></app-client-filters>
        <app-create-new-client
          (clientCreated)="onClientCreated($event)"
        ></app-create-new-client>
      </div>
    </div>

    <div class="flex flex-col m-4 border border-gray-300 rounded p-4">
      <table class="w-full table-fixed">
        <thead class="border-b">
          <tr>
            <th class="p-2 text-left">Name</th>
            <th class="p-2 text-left">Surname</th>
            <th class="p-2 text-left">Birthdate</th>
            <th class="p-2 text-left">Status</th>
            <th class="p-2 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr
            *ngFor="let client of clients"
            class="border-b border-gray-200 hover:bg-gray-100 transition-colors"
          >
            <td class="p-2">{{ client.firstName }}</td>
            <td class="p-2">{{ client.lastName }}</td>
            <td class="p-2">{{ client.birthdate | date }}</td>
            <td class="p-2">
              <span
                [class]="client.isActive ? 'text-green-500' : 'text-red-500'"
              >
                {{ client.isActive ? "Active" : "Inactive" }}
              </span>
            </td>
            <td class="p-2 flex gap-2">
              <app-update-client
                [client]="client"
                (onCancel)="cancelEdit()"
                (clientUpdated)="onClientUpdated($event)"
              ></app-update-client>
              <button
                class="border rounded-2xl btn-size-sm border-red-700 text-red-700"
                (click)="removeClient(client)"
              >
                Delete
              </button>
            </td>
          </tr>
        </tbody>
      </table>

      <!-- Pagination -->
      <div class="flex justify-between items-center mt-4 p-4 border-gray-200">
        <div class="text-sm text-gray-700">
          Showing {{ (currentPage - 1) * itemsPerPage + 1 }} to
          {{ Math.min(currentPage * itemsPerPage, totalItems) }} of
          {{ totalItems }} entries
        </div>

        <div class="flex items-center gap-2">
          <button
            class="px-3 py-1 border border-gray-300 rounded hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            [disabled]="currentPage === 1"
            (click)="previousPage()"
          >
            Previous
          </button>

          <div class="flex gap-1">
            <button
              *ngFor="let page of getVisiblePages()"
              class="px-3 py-1 border rounded hover:bg-gray-100 hover:text-blue-500"
              [class.bg-blue-500]="page === currentPage"
              [class.text-white]="page === currentPage"
              [class.border-blue-500]="page === currentPage"
              (click)="goToPage(page)"
            >
              {{ page }}
            </button>
          </div>

          <button
            class="px-3 py-1 border border-gray-300 rounded hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            [disabled]="currentPage === totalPages"
            (click)="nextPage()"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  `,
  standalone: false,
})
export class ClientsComponent {
  allClients: Client[] = [];
  clientService;
  editingClientId: number | null = null;
  editClient: Client | null = null;
  searchCriteria = { term: "", status: "all" };

  // Pagination properties
  currentPage: number = 1;
  totalPages: number = 0;
  totalItems: number = 0;
  itemsPerPage: number = 10;
  Math = Math; // Make Math available in template

  get clients() {
    if (!this.searchCriteria.term.trim()) {
      return this.allClients;
    }

    const searchTerm = this.searchCriteria.term.toLowerCase().trim();
    return this.allClients.filter((client: Client) => {
      const fullName = `${client.firstName} ${client.lastName}`.toLowerCase();
      const firstName = client.firstName.toLowerCase();
      const lastName = client.lastName.toLowerCase();

      return (
        fullName.includes(searchTerm) ||
        firstName.includes(searchTerm) ||
        lastName.includes(searchTerm)
      );
    });
  }

  constructor(private http: HttpClient) {
    this.clientService = new ClientService(this.http);
    this.loadClients();
  }

  onClientCreated(newClient: Client) {
    this.loadClients(); // Reload data to get updated pagination info
  }

  onClientUpdated(updatedClient: Client) {
    this.loadClients(); // Reload data to get updated pagination info
    this.editingClientId = null;
    this.editClient = null;
  }

  removeClient(client: Client) {
    this.clientService.removeClient(client.id).subscribe(() => {
      // If we're on the last page and removing the last item, go to previous page
      if (this.allClients.length === 1 && this.currentPage > 1) {
        this.currentPage--;
      }
      this.loadClients(); // Reload data to get updated pagination info
    });
  }

  startEdit(client: Client) {
    this.editClient = { ...client }; // Create a copy to avoid direct modification
  }

  cancelEdit() {
    this.editClient = null;
  }

  onFiltersChanged(filters: { searchTerm: string; statusFilter: string }) {
    const previousStatus = this.searchCriteria.status;
    this.searchCriteria.term = filters.searchTerm;
    this.searchCriteria.status = filters.statusFilter;

    if (previousStatus !== filters.statusFilter) {
      this.currentPage = 1; // Reset to first page when filter changes
      this.loadClients();
    }
  }

  loadClients() {
    this.clientService
      .getClients(
        this.searchCriteria.status,
        this.currentPage,
        this.itemsPerPage
      )
      .subscribe((response: PaginatedClientResponse) => {
        this.allClients = response.data;
        this.totalPages = response.pages;
        this.totalItems = response.items;
      });
  }

  // Pagination methods
  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.loadClients();
    }
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.loadClients();
    }
  }

  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadClients();
    }
  }

  getVisiblePages(): number[] {
    const pages: number[] = [];
    const startPage = Math.max(1, this.currentPage - 2);
    const endPage = Math.min(this.totalPages, this.currentPage + 2);

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    return pages;
  }
}
