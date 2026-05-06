# Expense Tracker – Implementation Document

## 1) Project Summary
A full **React + TypeScript** Expense Tracker built with **Vite** and **Tailwind CSS**, using **localStorage** for persistence.

It supports:
- Dashboard totals with timeframe breakdown (Day / Week / Month)
- Transaction CRUD (Add/Edit/Delete via modal)
- Category management (Create/Delete, icon + name)
- Search and filtering
- CSV export of currently filtered transactions

---

## 2) Core Data Model

### Transaction
- `type`: `income | expense`
- `amount`: number
- `title`: string
- `categoryId`: string
- `date`: `YYYY-MM-DD`
- `id`, `createdAt`

### Category
- `id`: string
- `name`: string
- `icon`: string (emoji supported)
- `isSystem?`: boolean

Types are defined in [src/types/models.ts](src/types/models.ts).

---

## 3) Feature Coverage

### 3.1 Dashboard
- Total Income
- Total Expense
- Balance
- Timeframe switching by Day / Week / Month

Files:
- [src/components/dashboard/SummaryCards.tsx](src/components/dashboard/SummaryCards.tsx)
- [src/components/dashboard/TimeframeTabs.tsx](src/components/dashboard/TimeframeTabs.tsx)
- [src/hooks/useExpenseTracker.ts](src/hooks/useExpenseTracker.ts)

### 3.2 Transactions Management
- Add transaction (modal)
- Edit transaction (same modal prefilled)
- Delete transaction
- Assign category (with icon shown)
- Select date

Files:
- [src/components/forms/TransactionModal.tsx](src/components/forms/TransactionModal.tsx)
- [src/components/transactions/TransactionTable.tsx](src/components/transactions/TransactionTable.tsx)
- [src/pages/ExpenseTrackerPage.tsx](src/pages/ExpenseTrackerPage.tsx)
- [src/hooks/useExpenseTracker.ts](src/hooks/useExpenseTracker.ts)

### 3.3 Category Management
- Create category with `icon + name`
- Delete category (custom only)
- Reassign deleted category usages to `Uncategorized`
- **Default icon fallback when icon is empty**: `🏷️`

Files:
- [src/components/categories/CategoryManager.tsx](src/components/categories/CategoryManager.tsx)
- [src/hooks/useExpenseTracker.ts](src/hooks/useExpenseTracker.ts)
- [src/utils/defaultData.ts](src/utils/defaultData.ts)

### 3.4 Search & Filter
- Search by title
- Filter by type (`income/expense/all`)
- Filter by category
- Filter by date range (start/end)

Files:
- [src/components/transactions/TransactionFilters.tsx](src/components/transactions/TransactionFilters.tsx)
- [src/hooks/useExpenseTracker.ts](src/hooks/useExpenseTracker.ts)

### 3.5 Export
- Export currently filtered transactions to CSV

Files:
- [src/services/csvExportService.ts](src/services/csvExportService.ts)
- [src/hooks/useExpenseTracker.ts](src/hooks/useExpenseTracker.ts)

---

## 4) Technical Stack
- Vite
- React 19
- TypeScript
- Tailwind CSS
- localStorage persistence

Entry files:
- [src/main.tsx](src/main.tsx)
- [src/App.tsx](src/App.tsx)
- [src/pages/ExpenseTrackerPage.tsx](src/pages/ExpenseTrackerPage.tsx)

---

## 5) Architecture (Clean & Scalable)

```
src/
  components/
    categories/
    dashboard/
    forms/
    transactions/
    ui/
  hooks/
  pages/
  services/
  types/
  utils/
```

### Responsibility Separation
- `components`: Presentational and reusable UI building blocks
- `hooks`: App/business state orchestration
- `services`: External interaction logic (storage, CSV)
- `utils`: Pure helper functions (date, format, IDs, defaults)
- `pages`: Screen-level composition
- `types`: Domain contracts and type safety

---

## 6) Full File List + Purpose

- [src/App.tsx](src/App.tsx): App shell rendering main page.
- [src/main.tsx](src/main.tsx): React DOM bootstrap.
- [src/index.css](src/index.css): Tailwind base and global styles.
- [src/pages/ExpenseTrackerPage.tsx](src/pages/ExpenseTrackerPage.tsx): Top-level screen composition.
- [src/hooks/useExpenseTracker.ts](src/hooks/useExpenseTracker.ts): Centralized state and business logic.
- [src/types/models.ts](src/types/models.ts): Strongly typed domain models.
- [src/services/localStorageService.ts](src/services/localStorageService.ts): Persistence helpers.
- [src/services/csvExportService.ts](src/services/csvExportService.ts): CSV generation and download.
- [src/utils/date.ts](src/utils/date.ts): Date calculations and timeframe ranges.
- [src/utils/format.ts](src/utils/format.ts): Currency/date display formatting.
- [src/utils/id.ts](src/utils/id.ts): ID generation helper.
- [src/utils/defaultData.ts](src/utils/defaultData.ts): Seed categories and constants.
- [src/components/ui/Button.tsx](src/components/ui/Button.tsx): Reusable button variants.
- [src/components/ui/Card.tsx](src/components/ui/Card.tsx): Reusable section wrapper.
- [src/components/ui/Modal.tsx](src/components/ui/Modal.tsx): Reusable modal.
- [src/components/dashboard/TimeframeTabs.tsx](src/components/dashboard/TimeframeTabs.tsx): Timeframe switch control.
- [src/components/dashboard/SummaryCards.tsx](src/components/dashboard/SummaryCards.tsx): Dashboard metrics cards.
- [src/components/forms/TransactionModal.tsx](src/components/forms/TransactionModal.tsx): Add/Edit transaction UI.
- [src/components/transactions/TransactionFilters.tsx](src/components/transactions/TransactionFilters.tsx): Search/filter controls.
- [src/components/transactions/TransactionTable.tsx](src/components/transactions/TransactionTable.tsx): Transaction table and row actions.
- [src/components/categories/CategoryManager.tsx](src/components/categories/CategoryManager.tsx): Category creation/deletion UI.

---

## 7) Storage Keys
Defined in [src/services/localStorageService.ts](src/services/localStorageService.ts):
- `expense-tracker.transactions.v1`
- `expense-tracker.categories.v1`

---

## 8) Code Quality Notes
- Strong TypeScript typing across data contracts and component props
- Reusable UI primitives (`Button`, `Card`, `Modal`)
- Business logic isolated in `useExpenseTracker`
- Minimal duplication and clear separation of concerns
- Production build verified

---

## 9) Run & Build

```bash
npm install
npm run dev
npm run build
```

---

## 10) Current Behavior Highlights
- Category icon defaults to `🏷️` if empty on create.
- System categories are not deletable.
- Deleting a custom category remaps transactions to `Uncategorized`.
- CSV export follows active filters.
