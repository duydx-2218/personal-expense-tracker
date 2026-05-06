# Expense Tracker (React + TypeScript + Vite + Tailwind)

Production-ready personal expense tracker with:

- Dashboard totals (income, expense, balance)
- Day/Week/Month breakdown
- Add/Edit/Delete transactions in modal
- Category creation/deletion with icon
- Search and advanced filters (type, category, date range)
- CSV export (filtered transactions)
- `localStorage` persistence

## Run

1. Install dependencies
2. Start development server

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Architecture

Clean separation by responsibility:

- `components`: reusable UI and feature components
- `hooks`: state and business logic
- `services`: persistence and CSV export
- `utils`: formatting, date, ID generation, seed defaults
- `pages`: composition/root screen
- `types`: domain models and contracts

## File Structure and Purpose

```text
src/
  App.tsx                                  # App entry component
  main.tsx                                 # React root mount
  index.css                                # Tailwind base styles
  components/
    ui/
      Button.tsx                           # Reusable button variants
      Card.tsx                             # Reusable section/card container
      Modal.tsx                            # Reusable modal shell
    dashboard/
      SummaryCards.tsx                     # Income/Expense/Balance cards
      TimeframeTabs.tsx                    # Day/Week/Month selector
    forms/
      TransactionModal.tsx                 # Add/Edit transaction form modal
    transactions/
      TransactionFilters.tsx               # Search + filter panel
      TransactionTable.tsx                 # Transactions table + actions
    categories/
      CategoryManager.tsx                  # Category create/delete UI
  hooks/
    useExpenseTracker.ts                   # Core app state + business logic
  pages/
    ExpenseTrackerPage.tsx                 # Main page composition
  services/
    localStorageService.ts                 # storage read/write abstraction
    csvExportService.ts                    # CSV export service
  types/
    models.ts                              # Domain types/interfaces
  utils/
    date.ts                                # Date range/timeframe helpers
    defaultData.ts                         # Seed categories + constants
    format.ts                              # Currency/date formatting
    id.ts                                  # ID generation helper
```

## Notes

- System categories are protected from deletion.
- Deleting custom categories reassigns old transactions to `Uncategorized`.
- CSV export always follows active filters.

## Author 
DuyDX

## Screenshots

![Main](./public/main.png)

![Add](./public/add.png)
