import { Component, OnInit, inject, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ItemStore } from '../../store/item.store';

@Component({
  selector: 'app-item-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './item-form.component.html',
  styleUrl: './item-form.component.css'
})
export class ItemFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  readonly store = inject(ItemStore);

  itemForm!: FormGroup;
  isEditMode = false;
  itemId: string | null = null;

  constructor() {
    // React to selected item changes
    effect(() => {
      const selectedItem = this.store.selectedItem();
      if (selectedItem && this.isEditMode) {
        this.itemForm.patchValue({
          name: selectedItem.name,
          description: selectedItem.description,
          price: selectedItem.price,
          quantity: selectedItem.quantity
        });
      }
    });
  }

  ngOnInit(): void {
    this.initializeForm();
    this.checkRouteParams();
  }

  private initializeForm(): void {
    this.itemForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      price: [0, [Validators.required, Validators.min(0.01)]],
      quantity: [1, [Validators.required, Validators.min(1)]]
    });
  }

  private checkRouteParams(): void {
    this.itemId = this.route.snapshot.paramMap.get('id');
    this.isEditMode = !!this.itemId;

    if (this.isEditMode && this.itemId) {
      this.store.selectItem(this.itemId);
    }
  }

  onSubmit(): void {
    if (this.itemForm.invalid) {
      this.itemForm.markAllAsTouched();
      return;
    }

    const formValue = this.itemForm.value;

    if (this.isEditMode && this.itemId) {
      this.store.updateItem(this.itemId, formValue);
    } else {
      this.store.addItem(formValue);
    }

    // Navigate back after a short delay to allow the store to update
    setTimeout(() => {
      this.router.navigate(['/items']);
    }, 300);
  }

  onCancel(): void {
    this.store.selectItem(null);
    this.router.navigate(['/items']);
  }

  // Helper methods for template
  isFieldInvalid(fieldName: string): boolean {
    const field = this.itemForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  getFieldError(fieldName: string): string {
    const field = this.itemForm.get(fieldName);
    if (!field || !field.errors) return '';

    if (field.errors['required']) return `${fieldName} is required`;
    if (field.errors['minlength']) {
      return `${fieldName} must be at least ${field.errors['minlength'].requiredLength} characters`;
    }
    if (field.errors['min']) {
      return `${fieldName} must be at least ${field.errors['min'].min}`;
    }

    return '';
  }
}
