import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ClientService } from '../client.service';
import { Client, UpdateClientDTO } from '../models/client.model';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-update-client',
  standalone: false,
  template: `
    <button 
      (click)="openModal()" 
      class="btn btn-secondary btn-size-sm" 
      type="button">
      Update Client
    </button>
    
    <app-modal 
      [isOpen]="isModalOpen" 
      [title]="'Update Client'" 
      (onClose)="closeModal()">
      <form [formGroup]="clientForm" (ngSubmit)="onSubmit()" class="space-y-4">
        <input type="hidden" formControlName="id" />
        
        <div>
          <input
            type="text"
            placeholder="First name"
            formControlName="firstName"
            class="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            [class.border-red-500]="clientForm.get('firstName')?.invalid && clientForm.get('firstName')?.touched"
          />
          <div *ngIf="clientForm.get('firstName')?.invalid && clientForm.get('firstName')?.touched" class="text-red-500 text-sm mt-1">
            First name is required (minimum 2 characters)
          </div>
        </div>
        
        <div>
          <input
            type="text"
            placeholder="Last name"
            formControlName="lastName"
            class="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            [class.border-red-500]="clientForm.get('lastName')?.invalid && clientForm.get('lastName')?.touched"
          />
          <div *ngIf="clientForm.get('lastName')?.invalid && clientForm.get('lastName')?.touched" class="text-red-500 text-sm mt-1">
            Last name is required (minimum 2 characters)
          </div>
        </div>
        
        <div>
          <input
            type="date"
            placeholder="Birthdate"
            formControlName="birthdate"
            class="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            [class.border-red-500]="clientForm.get('birthdate')?.invalid && clientForm.get('birthdate')?.touched"
          />
          <div *ngIf="clientForm.get('birthdate')?.invalid && clientForm.get('birthdate')?.touched" class="text-red-500 text-sm mt-1">
            Birthdate is required
          </div>
        </div>
        
        <div class="flex items-center">
          <input
            type="checkbox"
            formControlName="isActive"
            id="isActive"
            class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label for="isActive" class="ml-2 block text-sm text-gray-900">
            Active
          </label>
        </div>
        
        <div class="flex justify-end space-x-2 pt-4">
          <button 
            type="button"
            (click)="closeModal()" 
            class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
            Cancel
          </button>
          <button 
            type="submit" 
            [disabled]="isSubmitting || clientForm.invalid"
            class="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed">
            {{isSubmitting ? 'Updating...' : 'Update Client'}}
          </button>
        </div>
      </form>
    </app-modal>
  `,
  styles: ``
})
export class UpdateClientComponent implements OnInit {
  @Output() clientUpdated = new EventEmitter<Client>();
  @Output() onCancel = new EventEmitter<void>();
  @Input() client: Client | null = null;

  clientForm: FormGroup;
  isSubmitting = false;
  isModalOpen = false;
  private clientService: ClientService;

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.clientService = new ClientService(this.http);
    this.clientForm = this.fb.group({
      id: [''],
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      birthdate: ['', Validators.required],
      isActive: [true]
    });
  }

  onSubmit(): void {
    if (this.clientForm.valid && !this.isSubmitting) {
      this.isSubmitting = true;
      const clientData: UpdateClientDTO = this.clientForm.value;
      
      this.clientService.updateClient(clientData).subscribe({
        next: (data) => {
          this.clientUpdated.emit(data);
          this.isSubmitting = false;
          this.closeModal();
        },
        error: (error) => {
          console.error('Error updating client:', error);
          this.isSubmitting = false;
        }
      });
    }
  }

  cancel(): void {
    this.onCancel.emit();
  }

  openModal(): void {
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.cancel();
  }

  ngOnInit(): void {
    if (this.client) {
      this.clientForm.patchValue({
        id: this.client.id,
        firstName: this.client.firstName,
        lastName: this.client.lastName,
        birthdate: this.client.birthdate.toISOString().split('T')[0],
        isActive: this.client.isActive
      });
    }
  }
}
