import { Component, input, output, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IUser } from '../../models/user.interface';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './user-form.html',
  styleUrl: './user-form.css',
})
export class UserForm implements OnInit {
  user = input<IUser | null>(null);
  isOpen = input<boolean>(false);
  closeModal = output<void>();
  saveUser = output<IUser>();

  userForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.userForm = this.fb.group({
      id: [null],
      name: ['', Validators.required],
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    console.log(this.user());
    
    if (this.user()) {
      this.userForm.patchValue(this.user()!);
    }
  }

  onSubmit(): void {
    if (this.userForm.valid) {
      this.saveUser.emit(this.userForm.value);
      this.onClose();
    }
  }

  onClose(): void {
    this.closeModal.emit();
    this.userForm.reset();
  }
}
