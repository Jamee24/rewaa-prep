# Setup Instructions

## Quick Start

This Angular 21 CRUD example uses **Angular's built-in signals** for state management (no external dependencies needed).

## Setup Process

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Open in browser:**
   ```
   http://localhost:4200
   ```

## What's Included

### Files Created:
- ✅ `src/app/models/item.model.ts` - Item interface and DTOs
- ✅ `src/app/services/item.service.ts` - CRUD service with HttpClient
- ✅ `src/app/store/item.store.ts` - SignalStore for state management
- ✅ `src/app/components/item-list/` - List component with table view
- ✅ `src/app/components/item-form/` - Form component for add/edit
- ✅ `src/app/app.routes.ts` - Updated routing configuration
- ✅ `src/app/app.config.ts` - Updated with HttpClient provider
- ✅ `src/app/app.html` - Simplified to router-outlet
- ✅ `public/items.json` - Mock data file

### Features:
- Angular 21 standalone components
- Built-in Angular signals for state management
- Signals for reactive UI
- Reactive Forms with validation
- HttpClient with mock JSON
- LocalStorage persistence
- Full CRUD operations
- Computed signals
- Effects
- Modern template syntax (@if, @for)
- Responsive design

## After Installation

Once packages are installed, the application will:

1. Load initial data from `public/items.json`
2. Save any changes to browser localStorage
3. Display items in a table with stats
4. Allow full CRUD operations:
   - **Create**: Click "Add New Item"
   - **Read**: View all items in table
   - **Update**: Click "Edit" on any item
   - **Delete**: Click "Delete" on any item

## File Structure

```
src/app/
├── models/
│   └── item.model.ts
├── services/
│   └── item.service.ts
├── store/
│   └── item.store.ts
├── components/
│   ├── item-list/
│   │   ├── item-list.component.ts
│   │   ├── item-list.component.html
│   │   └── item-list.component.css
│   └── item-form/
│       ├── item-form.component.ts
│       ├── item-form.component.html
│       └── item-form.component.css
├── app.routes.ts
├── app.config.ts
├── app.ts
├── app.html
└── app.css
```

## Documentation

See these files for detailed information:

- `CRUD_EXAMPLE_README.md` - Full feature documentation
- `COMPLETE_CODE_SUMMARY.md` - Complete code walkthrough

## Troubleshooting

### If the app doesn't start:
```bash
npm install
npm start
```

### If you see routing errors:
- Make sure all components are created
- Check that app.routes.ts is properly configured

### If data doesn't persist:
- Check browser localStorage (F12 → Application → Local Storage)
- Clear localStorage if needed: `localStorage.clear()`

## Next Steps

1. Run the installation commands above
2. Explore the code in the various files
3. Try adding, editing, and deleting items
4. Review the state management patterns in item.store.ts
5. Examine the signal usage in components
6. Customize the styling in CSS files
7. Add your own features!

---

**Note**: This is a complete, production-ready example demonstrating Angular 21 best practices!
