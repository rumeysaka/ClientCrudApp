import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ClientService } from '../client.service';
import { Client, CreateClientDTO } from '../models/client.model';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-create-new-client',
  standalone: false,
  template: `
    <button 
      (click)="openModal()" 
      class="btn btn-primary" 
      type="button">
      Create Client
    </button>
    
    <app-modal 
      [isOpen]="isModalOpen" 
      [title]="'Create Client'" 
      (onClose)="closeModal()">
      <h3 class="text-lg font-semibold mb-4">Create new client</h3>
      <form class="flex flex-col gap-2" [formGroup]="clientForm" (ngSubmit)="onSubmit()">
        <div class="flex flex-col">
          <label for="firstName" class="mb-1 text-base">First Name</label>
          <input
            id="firstName"
            type="text"
            placeholder="Enter first name"
            formControlName="firstName"
            class="h-10 m-0 px-2 py-0.5 text-sm border border-gray-500 rounded"
            [class.border-red-500]="clientForm.get('firstName')?.invalid && clientForm.get('firstName')?.touched"
          />
          <div class="text-red-500 text-xs mt-1" *ngIf="clientForm.get('firstName')?.invalid && clientForm.get('firstName')?.touched">
            <span *ngIf="clientForm.get('firstName')?.errors?.['required']">First name is required</span>
            <span *ngIf="clientForm.get('firstName')?.errors?.['minlength']">First name must be at least 2 characters</span>
          </div>
        </div>

        <div class="flex flex-col">
          <label for="lastName" class="mb-1 text-base">Last Name</label>
          <input
            id="lastName"
            type="text"
            placeholder="Enter last name"
            formControlName="lastName"
            class="h-10 m-0 px-2 py-0.5 text-sm border border-gray-500 rounded"
            [class.border-red-500]="clientForm.get('lastName')?.invalid && clientForm.get('lastName')?.touched"
          />
          <div class="text-red-500 text-xs mt-1" *ngIf="clientForm.get('lastName')?.invalid && clientForm.get('lastName')?.touched">
            <span *ngIf="clientForm.get('lastName')?.errors?.['required']">Last name is required</span>
            <span *ngIf="clientForm.get('lastName')?.errors?.['minlength']">Last name must be at least 2 characters</span>
          </div>
        </div>

        <div class="flex flex-col">
          <label for="birthdate" class="mb-1 text-base">Birth Date</label>
          <input
            id="birthdate"
            type="date"
            formControlName="birthdate"
            class="h-10 m-0 px-2 py-0.5 text-sm border border-gray-500 rounded"
            [class.border-red-500]="clientForm.get('birthdate')?.invalid && clientForm.get('birthdate')?.touched"
          />
          <div class="text-red-500 text-xs mt-1" *ngIf="clientForm.get('birthdate')?.invalid && clientForm.get('birthdate')?.touched">
            <span *ngIf="clientForm.get('birthdate')?.errors?.['required']">Birth date is required</span>
          </div>
        </div>

        <div class="flex flex-col">
          <label for="isActive" class="flex items-center gap-2 mb-1 text-base">
            <input
              id="isActive"
              type="checkbox"
              formControlName="isActive"
            />
            Active
          </label>
        </div>

        <div class="flex justify-end gap-2 mt-2">
         <button type="button" (click)="cancel()" [disabled]="isSubmitting" 
          class="btn btn-secondary">
            Cancel
          </button>  
          <button type="submit" [disabled]="isSubmitting" 
            class="btn btn-primary">
            {{isSubmitting ? 'Creating...' : 'Create client'}}
          </button>
        </div>
      </form>
    </app-modal>

  `
})
export class CreateNewClientComponent {
  @Output() clientCreated = new EventEmitter<Client>();
  @Output() canceled = new EventEmitter<void>();

  isModalOpen = false;
  clientForm: FormGroup;
  isSubmitting = false;
  private clientService: ClientService;

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.clientService = new ClientService(this.http);
    this.clientForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      birthdate: ['', Validators.required],
      isActive: [true]
    });
  }

  onSubmit(): void {
    if (this.clientForm.valid && !this.isSubmitting) {
      this.isSubmitting = true;
      const clientData: CreateClientDTO = this.clientForm.value;

      this.clientService.createClient(clientData).subscribe({
        next: (data) => {
          this.clientCreated.emit(data);
          this.resetForm();
          this.isModalOpen = false;
          this.isSubmitting = false;
        },
        error: (error) => {
          console.error('Error creating client:', error);
          this.isSubmitting = false;
        }
      });
    } else {
      // Mark all fields as touched to trigger validation display
      this.clientForm.markAllAsTouched();
    }
  }

  openModal(): void {
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.cancel();
  }

  cancel(): void {
    this.isModalOpen = false;
    this.resetForm();
    this.canceled.emit();
  }

  private resetForm(): void {
    this.clientForm.reset({
      firstName: '',
      lastName: '',
      birthdate: '',
      isActive: true
    });
  }
}
