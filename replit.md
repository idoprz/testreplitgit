# Budget Management Application

## Overview

A modern budget management web application for tracking income, expenses, and financial goals. Built with React, Express, and designed with a clean, data-focused interface inspired by Linear and modern fintech dashboards. The application enables users to manage transactions, set budget limits, and visualize spending patterns through interactive charts and dashboards.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR and optimized builds
- Wouter for lightweight client-side routing (replacing React Router)

**UI Component System:**
- Shadcn/ui component library using Radix UI primitives
- "New York" style variant with utility-focused design
- Tailwind CSS for styling with custom design tokens
- Custom theme system supporting light/dark modes via CSS variables

**State Management:**
- TanStack Query (React Query) for server state management and caching
- React Hook Form with Zod for form validation
- Local component state via React hooks

**Data Visualization:**
- Recharts library for charts and graphs
- Pie charts for category spending distribution
- Line charts for income vs. expense trends over time

**Design System:**
- Typography: Inter font family for UI, SF Mono for numerical data
- Spacing based on Tailwind's 2/4/6/8 unit system
- 12-column grid layout for responsive design
- Color system using HSL values with CSS custom properties
- Consistent border radius (lg: 9px, md: 6px, sm: 3px)

### Backend Architecture

**Server Framework:**
- Express.js with TypeScript for the REST API
- Development and production build configurations separated
- Custom middleware for JSON parsing and request logging

**API Design:**
- RESTful endpoints for transactions and budgets
- CRUD operations: GET, POST, PUT, DELETE
- Validation using Zod schemas shared between client and server
- Calculated endpoints for aggregated data (summary, spending by category, monthly trends)

**Data Storage:**
- In-memory storage implementation (MemStorage class) for development/demo
- Interface-based storage abstraction (IStorage) allowing for database swapping
- Drizzle ORM configured for PostgreSQL (ready for production database)
- Schema definitions in shared folder for type safety across stack

**Session Management:**
- Express sessions with connect-pg-simple for PostgreSQL session store
- Cookie-based session handling prepared in configuration

### Data Models

**Transactions:**
- Type (income/expense)
- Amount (decimal with 2 decimal places)
- Category (string)
- Description (text)
- Date (timestamp)
- UUID primary key

**Budgets:**
- Category (unique string)
- Limit (decimal amount)
- Period (monthly/yearly)
- UUID primary key

**Predefined Categories:**
- Expense categories: Food & Dining, Transportation, Shopping, Entertainment, Bills & Utilities, Healthcare, Travel, Education, Personal, Other
- Income categories: Salary, Freelance, Investments, Gifts, Other
- Each category includes icon name and chart color mapping

### Key Features

**Dashboard:**
- Summary cards showing total income, expenses, balance, and budget utilization
- Spending by category pie chart
- Income vs. expenses trend line chart
- Recent transactions list with quick access

**Transactions Management:**
- Full CRUD operations for transactions
- Search and filter by category/type
- Transaction type toggle (income/expense)
- Date picker for transaction dates
- Category selection from predefined lists

**Budget Management:**
- Set spending limits per category
- Visual progress indicators showing budget utilization
- Warning states for approaching/exceeded budgets
- Monthly and yearly budget periods

## External Dependencies

**Database:**
- PostgreSQL configured via Drizzle ORM
- Connection via Neon serverless driver (@neondatabase/serverless)
- Environment variable DATABASE_URL for connection string
- Drizzle Kit for schema migrations

**UI Component Libraries:**
- Radix UI primitives for accessible, unstyled components
- Embla Carousel for carousel functionality
- Lucide React for icon system
- cmdk for command palette/search

**Utility Libraries:**
- date-fns for date formatting and manipulation
- clsx and tailwind-merge for className management
- class-variance-authority for component variant styling
- nanoid for unique ID generation

**Development Tools:**
- Replit-specific plugins for development (cartographer, dev-banner, runtime-error-modal)
- ESBuild for production server bundling
- TypeScript for type checking
- PostCSS with Autoprefixer for CSS processing

**Validation:**
- Zod for runtime type validation and schema parsing
- drizzle-zod for generating Zod schemas from Drizzle tables
- @hookform/resolvers for React Hook Form integration

**Fonts:**
- Inter (Google Fonts) for primary typography
- System fonts as fallbacks