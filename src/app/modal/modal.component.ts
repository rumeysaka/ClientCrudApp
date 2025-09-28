import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-modal',
  standalone: false,
  template: `
    <div *ngIf="isOpen" class="fixed inset-0 z-50 overflow-y-auto overflow-x-hidden flex justify-center items-center">
      <!-- Background overlay -->
      <div class="fixed inset-0 bg-gray-900/60" (click)="closeModal()"></div>
      
      <div class="relative bg-white rounded-lg shadow-xl max-w-lg w-full mx-4 max-h-full overflow-y-auto">
        <div class="flex items-center justify-between p-4 border-b">
          <h3 class="text-xl font-semibold text-gray-900">
            {{ title }}
          </h3>
          <button 
            type="button" 
            class="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ml-auto inline-flex justify-center items-center"
            (click)="closeModal()">
            <svg class="w-3 h-3" fill="none" viewBox="0 0 14 14">
              <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"/>
            </svg>
            <span class="sr-only">Close modal</span>
          </button>
        </div>
        
        <div class="p-4">
          <ng-content></ng-content>
        </div>
      </div>
    </div>
  `,
  styles: ``
})
export class ModalComponent {
  @Input() isOpen: boolean = false;
  @Input() title: string = 'Modal';
  @Output() onClose = new EventEmitter<void>();

  closeModal(): void {
    this.onClose.emit();
  }
}
