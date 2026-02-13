import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { User } from '../../services/user';
import { IUser } from '../../models/user.interface';
import { CommonModule } from '@angular/common';
import { UserForm } from '../user-form/user-form';

@Component({
  selector: 'app-home',
  imports: [ CommonModule, UserForm ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {

  readonly userService = inject(User);
  protected readonly users: WritableSignal<IUser[]> = signal([]);
  protected readonly isModalOpen = signal(false);
  protected readonly selectedUser = signal<IUser | null>(null);

  ngOnInit(): void {
    this.userService.getUser().subscribe({
      next: (data) => {
        this.users.set(data);
        console.log(data);
      },
      error: (error) => {
        console.error('Error fetching users:', error);
      }
    });
  }

  addUser(): void {
    // Implement user addition logic here
  }

  editUser(user: IUser): void {
    this.selectedUser.set(user);
    this.isModalOpen.set(true);
  }

  closeModal(): void {
    this.isModalOpen.set(false);
    this.selectedUser.set(null);
  }

  handleSaveUser(user: IUser): void {
    this.userService.editUser(user).subscribe({
      next: (updatedUser) => {
        const currentUsers = this.users();
        const index = currentUsers.findIndex(u => u.id === updatedUser.id);
        if (index !== -1) {
          currentUsers[index] = updatedUser;
          this.users.set([...currentUsers]);
        }
        console.log('User updated successfully:', updatedUser);
      },
      error: (error) => {
        console.error('Error updating user:', error);
      }
    });
  }

  deleteUser(userId: number): void {
    // Implement user deletion logic here
    console.log(userId);
    
  }

}