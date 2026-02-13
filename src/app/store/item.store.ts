import { Injectable, inject, signal, computed } from '@angular/core';
import { Item, CreateItemDto, UpdateItemDto } from '../models/item.model';
import { ItemService } from '../services/item.service';

interface ItemsState {
  items: Item[];
  loading: boolean;
  error: string | null;
  selectedItemId: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class ItemStore {
  private itemService = inject(ItemService);
  
  // State signals
  private state = signal<ItemsState>({
    items: [],
    loading: false,
    error: null,
    selectedItemId: null
  });

  // Selectors
  readonly items = computed(() => this.state().items);
  readonly loading = computed(() => this.state().loading);
  readonly error = computed(() => this.state().error);
  readonly itemCount = computed(() => this.state().items.length);
  readonly totalValue = computed(() => 
    this.state().items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  );
  readonly selectedItem = computed(() => 
    this.state().items.find(item => item.id === this.state().selectedItemId)
  );
  readonly sortedItems = computed(() => 
    [...this.state().items].sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
  );

  // Actions
  loadItems(): void {
    this.updateState({ loading: true, error: null });
    this.itemService.getItems().subscribe({
      next: (items) => this.updateState({ items, loading: false }),
      error: (error: Error) => this.updateState({ error: error.message, loading: false })
    });
  }

  addItem(dto: CreateItemDto): void {
    this.updateState({ loading: true, error: null });
    this.itemService.createItem(dto).subscribe({
      next: (newItem) => {
        const items = [...this.state().items, newItem];
        this.updateState({ items, loading: false });
      },
      error: (error: Error) => this.updateState({ error: error.message, loading: false })
    });
  }

  updateItem(id: string, dto: UpdateItemDto): void {
    this.updateState({ loading: true, error: null });
    this.itemService.updateItem(id, dto).subscribe({
      next: (updatedItem) => {
        const items = this.state().items.map(item =>
          item.id === id ? updatedItem : item
        );
        this.updateState({ items, loading: false });
      },
      error: (error: Error) => this.updateState({ error: error.message, loading: false })
    });
  }

  deleteItem(id: string): void {
    this.updateState({ loading: true, error: null });
    this.itemService.deleteItem(id).subscribe({
      next: () => {
        const items = this.state().items.filter(item => item.id !== id);
        this.updateState({ items, loading: false });
      },
      error: (error: Error) => this.updateState({ error: error.message, loading: false })
    });
  }

  selectItem(id: string | null): void {
    this.updateState({ selectedItemId: id });
  }

  clearError(): void {
    this.updateState({ error: null });
  }

  private updateState(partial: Partial<ItemsState>): void {
    this.state.update(state => ({ ...state, ...partial }));
  }
}
