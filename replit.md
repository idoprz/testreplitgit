# Budget Management App

A modern, full-featured budget management application for tracking income, expenses, and managing budgets with beautiful visualizations.

## Overview

This is a web-based budget management tool that helps users track their finances, visualize spending patterns, and manage budget limits across different categories. Built with React, Express, and TypeScript.

## Features

### Core Functionality
- **Dashboard**: Overview with summary cards showing total income, expenses, balance, and budget utilization
- **Transaction Management**: Full CRUD operations for income and expense transactions
- **Budget Tracking**: Set monthly/yearly budget limits by category with visual progress indicators
- **Data Visualization**: 
  - Spending by category (pie chart)
  - Income vs expenses trends (line chart)
- **Filtering & Search**: Filter transactions by type, category, and search by description
- **Dark Mode**: Full theme support with light/dark mode toggle
- **Responsive Design**: Works beautifully on mobile, tablet, and desktop

### Technical Features
- Type-safe with TypeScript throughout
- Form validation using Zod schemas
- Real-time data updates with React Query
- Beautiful UI components from shadcn/ui
- In-memory storage with seed data for demo
- RESTful API design
- Comprehensive test coverage

## Project Structure

```
├── client/                  # Frontend React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   │   ├── ui/        # shadcn UI primitives
│   │   │   ├── app-sidebar.tsx
│   │   │   ├── add-transaction-dialog.tsx
│   │   │   ├── add-budget-dialog.tsx
│   │   │   ├── spending-chart.tsx
│   │   │   ├── trends-chart.tsx
│   │   │   ├── recent-transactions.tsx
│   │   │   ├── theme-provider.tsx
│   │   │   └── theme-toggle.tsx
│   │   ├── pages/         # Page components
│   │   │   ├── dashboard.tsx
│   │   │   ├── transactions.tsx
│   │   │   └── budgets.tsx
│   │   ├── lib/           # Utilities and configs
│   │   ├── hooks/         # Custom React hooks
│   │   ├── App.tsx        # Main app component with routing
│   │   ├── index.css      # Global styles and theme
│   │   └── main.tsx       # Entry point
│   └── index.html
├── server/                 # Backend Express server
│   ├── storage.ts         # In-memory data storage
│   ├── routes.ts          # API route definitions
│   └── app.ts            # Express app setup
├── shared/                # Shared types and schemas
│   └── schema.ts         # Drizzle schemas and Zod validation
└── design_guidelines.md  # Design system documentation
```

## Data Model

### Transactions
- `id`: Unique identifier
- `type`: "income" or "expense"
- `amount`: Decimal amount
- `category`: Category name
- `description`: Transaction description
- `date`: Transaction date

### Budgets
- `id`: Unique identifier
- `category`: Category name
- `limit`: Budget limit amount
- `period`: "monthly" or "yearly"

### Predefined Categories
**Expense Categories:**
- Food & Dining
- Transportation
- Shopping
- Entertainment
- Bills & Utilities
- Healthcare
- Education
- Other Expenses

**Income Categories:**
- Salary
- Freelance
- Investments
- Gifts
- Other Income

## API Endpoints

### Transactions
- `GET /api/transactions` - Get all transactions
- `GET /api/transactions/:id` - Get transaction by ID
- `POST /api/transactions` - Create new transaction
- `PUT /api/transactions/:id` - Update transaction
- `DELETE /api/transactions/:id` - Delete transaction

### Budgets
- `GET /api/budgets` - Get all budgets with spending data
- `GET /api/budgets/:id` - Get budget by ID
- `POST /api/budgets` - Create new budget
- `PUT /api/budgets/:id` - Update budget
- `DELETE /api/budgets/:id` - Delete budget

### Statistics
- `GET /api/summary` - Get summary statistics (income, expenses, balance, budget utilization)
- `GET /api/spending-by-category` - Get spending breakdown by category
- `GET /api/monthly-trends` - Get 6 months of income/expense trends

## Design System

The app follows a clean, modern design inspired by Linear, Notion, and fintech dashboards:

- **Typography**: Inter font family with clear hierarchy
- **Colors**: Green primary theme with semantic colors for income/expense
- **Spacing**: Consistent 4px, 8px, 16px, 24px scale
- **Components**: shadcn/ui component library
- **Layout**: Sidebar navigation with responsive design
- **Charts**: Recharts for data visualization

See `design_guidelines.md` for complete design specifications.

## Technology Stack

**Frontend:**
- React 18 with TypeScript
- Vite for build tooling
- Wouter for routing
- TanStack Query for data fetching
- React Hook Form + Zod for forms
- Recharts for charts
- shadcn/ui + Tailwind CSS for UI
- date-fns for date formatting

**Backend:**
- Express.js with TypeScript
- Drizzle ORM (schema definition)
- Zod for validation
- In-memory storage (MemStorage)

## Running the Project

The project runs automatically via the "Start application" workflow which executes `npm run dev`. This starts:
- Express server on port 5000 (backend)
- Vite dev server (frontend)

Both servers run concurrently and the app is accessible at the Replit webview URL.

## Development Workflow

1. **Schema First**: All data models defined in `shared/schema.ts`
2. **Type Safety**: TypeScript ensures consistency between frontend and backend
3. **Validation**: Zod schemas validate all API inputs
4. **Testing**: E2E tests verify core user journeys
5. **Hot Reload**: Vite provides instant updates during development

## Seed Data

The application includes sample data for demonstration:
- 6 sample transactions (mix of income and expenses from November 2024)
- 3 sample budgets (Food & Dining: $1000, Transportation: $300, Entertainment: $250)

## Recent Changes

### November 25, 2024
- Initial MVP implementation
- Complete frontend with all pages and components
- Full backend API with CRUD operations
- Data visualization with charts
- Theme toggle with dark mode support
- E2E test coverage (18 test steps passing)
- Fixed chart color rendering (converted from CSS variables to hex values)
- Added comprehensive data-testid attributes for testing

## User Preferences

- Clean, modern, data-focused design
- Responsive layout for all devices
- Beautiful empty states and loading indicators
- Smooth transitions and interactions

## Next Steps (Future Enhancements)

1. **Persistence**: Add PostgreSQL database for data persistence
2. **Recurring Transactions**: Support for monthly bills and subscriptions
3. **Reports**: Budget vs actual spending comparison reports
4. **Export**: CSV/PDF export functionality
5. **Alerts**: Budget warnings when approaching limits
6. **Multi-currency**: Support for different currencies
7. **Categories**: Custom category creation
8. **Date Ranges**: Flexible date range filtering

## Notes

- The app uses in-memory storage which resets on server restart
- Budget utilization is calculated based on current month expenses
- All monetary values use 2 decimal places
- Dates use ISO format for consistency
