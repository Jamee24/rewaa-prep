import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, delay, map, of, tap } from 'rxjs';
import { Item, CreateItemDto, UpdateItemDto } from '../models/item.model';

@Injectable({
  providedIn: 'root'
})
export class ItemService {
  private http = inject(HttpClient);
  private readonly STORAGE_KEY = 'items';
  private readonly API_URL = 'items.json';

  // Load items from localStorage or fallback to mock JSON
  getItems(): Observable<Item[]> {
    const cached = this.getFromLocalStorage();
    if (cached && cached.length > 0) {
      return of(cached).pipe(delay(200)); // Simulate network delay
    }
    
    return this.http.get<Item[]>(this.API_URL).pipe(
      tap(items => this.saveToLocalStorage(items))
    );
  }

  getItemById(id: string): Observable<Item | undefined> {
    return this.getItems().pipe(
      map(items => items.find(item => item.id === id))
    );
  }

  createItem(dto: CreateItemDto): Observable<Item> {
    const newItem: Item = {
      id: this.generateId(),
      ...dto,
      createdAt: new Date().toISOString()
    };

    const items = this.getFromLocalStorage();
    const updatedItems = [...items, newItem];
    this.saveToLocalStorage(updatedItems);

    return of(newItem).pipe(delay(200));
  }

  updateItem(id: string, dto: UpdateItemDto): Observable<Item> {
    const items = this.getFromLocalStorage();
    const index = items.findIndex(item => item.id === id);
    
    if (index === -1) {
      throw new Error(`Item with id ${id} not found`);
    }

    const updatedItem: Item = {
      ...items[index],
      ...dto
    };

    items[index] = updatedItem;
    this.saveToLocalStorage(items);

    return of(updatedItem).pipe(delay(200));
  }

  deleteItem(id: string): Observable<void> {
    const items = this.getFromLocalStorage();
    const filteredItems = items.filter(item => item.id !== id);
    this.saveToLocalStorage(filteredItems);

    return of(void 0).pipe(delay(200));
  }

  private getFromLocalStorage(): Item[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  private saveToLocalStorage(items: Item[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(items));
  }

  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}
