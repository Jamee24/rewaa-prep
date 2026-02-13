# Angular 21 CRUD Example with @ngrx/signals

A complete, production-ready CRUD application demonstrating modern Angular 21 best practices.

## Features

- ✅ **Angular 21** with standalone components
- ✅ **@ngrx/signals** for reactive state management
- ✅ **Signals** everywhere for reactive UI updates
- ✅ **Reactive Forms** for form handling
- ✅ **Functional DI** using `inject()`
- ✅ **HttpClient** with mock JSON data
- ✅ **LocalStorage** persistence
- ✅ **TypeScript** strict mode
- ✅ **Clean Architecture** with organized folder structure

## Project Structure

```
src/app/
├── models/
│   └── item.model.ts           # Item interface and DTOs
├── services/
│   └── item.service.ts         # CRUD operations with HttpClient
├── store/
│   └── item.store.ts           # SignalStore with state management
├── components/
│   ├── item-list/
│   │   ├── item-list.component.ts
│   │   ├── item-list.component.html
│   │   └── item-list.component.css
│   └── item-form/
│       ├── item-form.component.ts
│       ├── item-form.component.html
│       └── item-form.component.css
├── app.routes.ts               # Routing configuration
├── app.config.ts               # Application providers
└── main.ts                     # Bootstrap
public/
└── items.json                  # Mock data
```

## Prerequisites

- Node.js 18+ and npm
- Angular CLI 21+

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Install @ngrx/signals and related packages:**
   ```bash
   npm install @ngrx/signals @ngrx/operators
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open your browser:**
   Navigate to `http://localhost:4200`

## Key Implementation Details

### 1. Item Model (`models/item.model.ts`)
- TypeScript interfaces for type safety
- DTOs for create and update operations
- Strong typing throughout the application

### 2. Item Service (`services/item.service.ts`)
- HttpClient for API calls
- Mock data from `items.json`
- LocalStorage persistence
- Observable-based async operations
- Simulated network delays

### 3. SignalStore (`store/item.store.ts`)
- Centralized state management using `@ngrx/signals`
- Immutable state updates
- Computed signals for derived state:
  - `itemCount`: Total number of items
  - `totalValue`: Sum of all item values
  - `selectedItem`: Currently selected item
  - `sortedItems`: Items sorted by creation date
- RxMethods for async operations:
  - `loadItems()`: Fetch all items
  - `addItem()`: Create new item
  - `updateItem()`: Update existing item
  - `deleteItem()`: Remove item

### 4. Item List Component (`components/item-list/`)
- Display items in a responsive table
- Real-time stats (count, total value)
- Delete confirmation
- Automatic UI updates via signals
- No manual subscriptions needed
- Modern Angular template syntax with `@if` and `@for`

### 5. Item Form Component (`components/item-form/`)
- Reactive Forms with validation
- Add and Edit modes in single component
- Real-time validation feedback
- Effect for populating form in edit mode
- Type-safe form handling

### 6. Routing (`app.routes.ts`)
- Functional router configuration
- Routes:
  - `/` → redirects to `/items`
  - `/items` → list view
  - `/items/new` → add new item
  - `/items/edit/:id` → edit existing item

## Usage

### Viewing Items
Navigate to the home page to see all items in a table with statistics.

### Adding an Item
1. Click "Add New Item" button
2. Fill in the form (all fields required)
3. Click "Create Item"
4. Item is saved to localStorage and displayed immediately

### Editing an Item
1. Click "Edit" button on any item
2. Update the fields
3. Click "Update Item"
4. Changes are saved and reflected immediately

### Deleting an Item
1. Click "Delete" button on any item
2. Confirm the action
3. Item is removed from localStorage

## State Management Flow

```
Component → Store Method (rxMethod) → Service → HTTP/LocalStorage
                                          ↓
Component ← Store Signal ← State Update ←
```

### Example Flow:
1. User clicks "Add Item"
2. Form component calls `store.addItem(formData)`
3. Store triggers service: `itemService.createItem()`
4. Service saves to localStorage
5. Store updates state immutably
6. All components with `store.items()` update automatically

## Signals Usage

### Reading Signals
```typescript
// In component template
{{ store.itemCount() }}
{{ store.totalValue() | currency }}

// In component class
const count = this.store.itemCount();
```

### Computed Signals
```typescript
// Automatically recomputes when dependencies change
totalValue: computed(() => 
  items().reduce((sum, item) => sum + (item.price * item.quantity), 0)
)
```

### Effects
```typescript
// React to signal changes
effect(() => {
  const selectedItem = this.store.selectedItem();
  if (selectedItem) {
    this.form.patchValue(selectedItem);
  }
});
```

## Form Validation

All fields have validation:
- **Name**: Required, min 3 characters
- **Description**: Required, min 10 characters
- **Price**: Required, min 0.01
- **Quantity**: Required, min 1

Error messages display automatically when fields are touched and invalid.

## LocalStorage Persistence

Data persists across browser sessions using localStorage:
- Key: `items`
- Format: JSON array of Item objects
- Automatic sync between tabs (if implemented)

## Styling

- Modern, responsive design
- CSS Grid and Flexbox layouts
- Gradient accents
- Hover effects and transitions
- Mobile-friendly responsive breakpoints

## Best Practices Demonstrated

1. **Standalone Components**: No NgModules needed
2. **Functional APIs**: `inject()`, `provideRouter()`, `provideHttpClient()`
3. **Signals**: Reactive UI without manual subscriptions
4. **Immutability**: State updates use spread operators
5. **Type Safety**: Strong TypeScript typing throughout
6. **Separation of Concerns**: Clear service/store/component boundaries
7. **DRY Principle**: Reusable form component for add/edit
8. **Error Handling**: Proper error states in store
9. **Loading States**: Loading indicators during async operations
10. **Computed Values**: Derived state using computed signals

## Testing Notes

To add tests:
```bash
npm test
```

Components use signals and functional DI, making them easy to test:
- Mock store in component tests
- Mock HttpClient in service tests
- Test signal reactivity

## Production Build

```bash
npm run build
```

Build artifacts are stored in `dist/` directory.

## Browser Support

Modern browsers with ES2022 support:
- Chrome 90+
- Firefox 88+
- Safari 15+
- Edge 90+

## License

MIT

## Additional Resources

- [Angular Documentation](https://angular.dev)
- [NgRx Signals Documentation](https://ngrx.io/guide/signals)
- [Angular Signals Guide](https://angular.dev/guide/signals)
