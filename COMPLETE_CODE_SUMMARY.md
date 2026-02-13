# Angular 21 CRUD Example - Complete Code Summary

## Installation Required

Before running the application, install the required dependencies:

```bash
npm install @ngrx/signals @ngrx/operators
```

---

## 1. Item Model (`src/app/models/item.model.ts`)

```typescript
export interface Item {
  id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  createdAt: string;
}

export type CreateItemDto = Omit<Item, 'id' | 'createdAt'>;
export type UpdateItemDto = Partial<CreateItemDto>;
```

**Key Features:**
- Strong typing for Item entity
- DTO types for create and update operations
- Omits auto-generated fields (id, createdAt) from CreateItemDto

---

## 2. Item Service (`src/app/services/item.service.ts`)

**Key Features:**
- Uses functional DI with `inject(HttpClient)`
- Mock API using items.json file
- LocalStorage persistence layer
- Simulated network delays with RxJS `delay`
- CRUD operations: getItems, getItemById, createItem, updateItem, deleteItem
- Auto-generates unique IDs using timestamp + random string

**Important Methods:**
- `getItems()`: Loads from localStorage first, falls back to JSON file
- `createItem()`: Generates ID and timestamp, saves to localStorage
- `updateItem()`: Finds and updates item immutably
- `deleteItem()`: Filters out deleted item
- Private helper methods for localStorage operations

---

## 3. SignalStore (`src/app/store/item.store.ts`)

**State Interface:**
```typescript
interface ItemsState {
  items: Item[];
  loading: boolean;
  error: string | null;
  selectedItemId: string | null;
}
```

**Key Features:**
- Uses `@ngrx/signals` signalStore
- `withState()`: Initial state definition
- `withComputed()`: Computed signals for derived state
  - `itemCount`: Total items
  - `totalValue`: Sum of price × quantity
  - `selectedItem`: Currently selected item for editing
  - `sortedItems`: Items sorted by creation date (newest first)
- `withMethods()`: Async operations using `rxMethod`
  - `loadItems()`: Fetches all items
  - `addItem()`: Creates new item
  - `updateItem()`: Updates existing item
  - `deleteItem()`: Removes item
  - `selectItem()`: Sets selected item ID
  - `clearError()`: Clears error state

**RxMethod Pattern:**
All async methods use `rxMethod` with `tapResponse` for consistent error handling:
1. Set loading to true
2. Call service method
3. On success: update state, set loading to false
4. On error: set error message, set loading to false

---

## 4. Item List Component (`src/app/components/item-list/`)

### TypeScript (`item-list.component.ts`)

**Key Features:**
- Standalone component
- Injects store using `inject(ItemStore)`
- Loads items on initialization
- Methods for edit, delete, and add navigation
- Confirmation dialog for delete

### HTML (`item-list.component.html`)

**Modern Angular Template Syntax:**
- `@if` for conditional rendering (loading, error, empty state)
- `@for` for item iteration with `track`
- Signal interpolation: `{{ store.itemCount() }}`
- Pipes: `currency`, `date`
- Event binding: `(click)="onDelete(item.id)"`

**UI Sections:**
1. Header with title and "Add New Item" button
2. Loading indicator
3. Error display with dismiss button
4. Stats cards showing count and total value
5. Empty state when no items
6. Responsive table with:
   - Name, Description, Price, Quantity, Total, Created date
   - Edit and Delete action buttons

### CSS (`item-list.component.css`)

**Styling Highlights:**
- Modern gradient backgrounds for stats cards
- Responsive grid layout
- Hover effects on table rows and buttons
- Professional color scheme
- Mobile-friendly media queries
- Clean typography with proper spacing

---

## 5. Item Form Component (`src/app/components/item-form/`)

### TypeScript (`item-form.component.ts`)

**Key Features:**
- Single component handles both Add and Edit modes
- Reactive Forms with FormBuilder
- Route params to determine mode (`/items/new` vs `/items/edit/:id`)
- Effect to populate form when item is selected
- Form validation with custom error messages
- Helper methods: `isFieldInvalid()`, `getFieldError()`

**Form Structure:**
```typescript
{
  name: ['', [Validators.required, Validators.minLength(3)]],
  description: ['', [Validators.required, Validators.minLength(10)]],
  price: [0, [Validators.required, Validators.min(0.01)]],
  quantity: [1, [Validators.required, Validators.min(1)]]
}
```

**Effect Pattern:**
```typescript
effect(() => {
  const selectedItem = this.store.selectedItem();
  if (selectedItem && this.isEditMode) {
    this.itemForm.patchValue(selectedItem);
  }
});
```

### HTML (`item-form.component.html`)

**Features:**
- Dynamic title based on mode
- Close button linking back to list
- Loading indicator during save
- Error display
- Form groups with labels and validation
- Grid layout for price/quantity fields
- Real-time validation feedback
- Disabled submit button when form invalid or loading

**Form Controls:**
- Text input for name
- Textarea for description
- Number inputs for price (step="0.01") and quantity
- Visual invalid state with red border
- Error messages below each field

### CSS (`item-form.component.css`)

**Styling Features:**
- Card-based design with gradient header
- Form field styling with focus states
- Invalid field highlighting in red
- Responsive two-column layout for price/quantity
- Mobile-first responsive design
- Button styles matching the application theme

---

## 6. Routing Configuration (`src/app/app.routes.ts`)

```typescript
import { Routes } from '@angular/router';
import { ItemListComponent } from './components/item-list/item-list.component';
import { ItemFormComponent } from './components/item-form/item-form.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'items',
    pathMatch: 'full'
  },
  {
    path: 'items',
    component: ItemListComponent
  },
  {
    path: 'items/new',
    component: ItemFormComponent
  },
  {
    path: 'items/edit/:id',
    component: ItemFormComponent
  }
];
```

**Routes:**
- `/` → redirects to `/items`
- `/items` → Item list view
- `/items/new` → Add new item form
- `/items/edit/:id` → Edit existing item form

---

## 7. Application Configuration (`src/app/app.config.ts`)

```typescript
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient()
  ]
};
```

**Providers:**
- Global error listeners for better debugging
- Router with functional configuration
- HttpClient for API calls

---

## 8. Main Bootstrap (`src/main.ts`)

```typescript
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
```

**Standard Angular 21 bootstrap** using standalone components.

---

## 9. App Component (`src/app/app.ts` & `app.html`)

### TypeScript
```typescript
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('rewaa-prep');
}
```

### HTML
```html
<router-outlet />
```

**Simple root component** that just renders routed components.

---

## 10. Mock Data (`public/items.json`)

```json
[
  {
    "id": "1",
    "name": "Laptop",
    "description": "High-performance laptop with 16GB RAM and 512GB SSD",
    "price": 1299.99,
    "quantity": 5,
    "createdAt": "2025-11-20T10:30:00.000Z"
  },
  {
    "id": "2",
    "name": "Wireless Mouse",
    "description": "Ergonomic wireless mouse with adjustable DPI",
    "price": 29.99,
    "quantity": 50,
    "createdAt": "2025-11-21T14:15:00.000Z"
  },
  // ... 3 more items
]
```

**Sample data** with 5 electronic items for initial load.

---

## Architecture Highlights

### Signal-Driven Architecture
```
UI ← Signals ← Store ← Service ← HTTP/LocalStorage
```

1. **Components** read from store signals
2. **Store** manages state and computed values
3. **Service** handles data persistence
4. **Signals** automatically update UI

### No Manual Subscriptions
```typescript
// ❌ Old way
this.items$ = this.store.items$;
this.items$.subscribe(items => this.items = items);

// ✅ New way with signals
items = this.store.items; // Signal
// Template: {{ items() }}
```

### Immutable State Updates
```typescript
// Add item
patchState(store, { 
  items: [...store.items(), newItem] 
});

// Update item
const items = store.items().map(item =>
  item.id === id ? updatedItem : item
);
patchState(store, { items });

// Delete item
const items = store.items().filter(item => item.id !== id);
patchState(store, { items });
```

### Computed Signals
```typescript
// Automatically recompute when items change
totalValue: computed(() => 
  items().reduce((sum, item) => 
    sum + (item.price * item.quantity), 0
  )
)

// Usage in template
{{ store.totalValue() | currency }}
```

---

## Running the Application

1. **Install @ngrx/signals:**
   ```bash
   npm install @ngrx/signals @ngrx/operators
   ```

2. **Start dev server:**
   ```bash
   npm start
   ```

3. **Open browser:**
   Navigate to `http://localhost:4200`

4. **Test the features:**
   - View items list with stats
   - Add a new item
   - Edit an existing item
   - Delete an item
   - Data persists in localStorage

---

## Key Learning Points

1. **Standalone Components**: No NgModules needed
2. **Signals Everywhere**: Reactive without subscriptions
3. **SignalStore**: Modern state management
4. **Functional DI**: Using `inject()` function
5. **Reactive Forms**: Type-safe form handling
6. **RxMethod**: Handling async operations in store
7. **Computed Signals**: Derived state automatically updates
8. **Effects**: React to signal changes
9. **Modern Template Syntax**: `@if`, `@for`, `@else`
10. **Immutable Updates**: Using spread operators

---

This example represents **production-ready Angular 21 code** following all current best practices!
