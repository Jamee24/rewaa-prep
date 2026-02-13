import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { ItemStore } from '../../store/item.store';

@Component({
  selector: 'app-item-list',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, DatePipe],
  templateUrl: './item-list.component.html',
  styleUrl: './item-list.component.css'
})
export class ItemListComponent implements OnInit {
  readonly store = inject(ItemStore);
  private readonly router = inject(Router);

  ngOnInit(): void {
    this.store.loadItems();
  }

  onEdit(id: string): void {
    this.router.navigate(['/items', 'edit', id]);
  }

  onDelete(id: string): void {
    if (confirm('Are you sure you want to delete this item?')) {
      this.store.deleteItem(id);
    }
  }

  onAdd(): void {
    this.router.navigate(['/items', 'new']);
  }
}
