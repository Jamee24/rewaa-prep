import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IUser } from '../models/user.interface';

@Injectable({
  providedIn: 'root',
})
export class User {
  
  readonly http = inject(HttpClient);
  
  getUser(): Observable<IUser[]> {
    return this.http.get<IUser[]>('https://jsonplaceholder.typicode.com/users');
  }

  addUser(user: IUser): Observable<IUser> {
    return this.http.post<IUser>('https://jsonplaceholder.typicode.com/users', user);
  }

  editUser(user: IUser): Observable<IUser> {
    return this.http.put<IUser>(`https://jsonplaceholder.typicode.com/users/${user.id}`, user);
  }

  deleteUser(userId: number): Observable<void> {
    return this.http.delete<void>(`https://jsonplaceholder.typicode.com/users/${userId}`);
  }

}