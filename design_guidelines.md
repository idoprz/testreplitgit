# Budget Management App - Design Guidelines

## Design Approach

**Selected Approach:** Design System-Based (Utility-Focused Application)

**Justification:** This is a data-intensive productivity tool where clarity, efficiency, and usability are paramount. The app requires complex data visualization, multiple form inputs, and clear information hierarchy.

**Primary Inspiration:** Linear's clean interface + Notion's information density + Modern fintech dashboard patterns (Stripe, Plaid)

**Core Principles:**
- Data clarity over decoration
- Scannable information architecture
- Purposeful use of space for dense content
- Consistent, predictable interactions

## Typography System

**Font Stack:** Inter (primary), SF Mono (numbers/data)

**Hierarchy:**
- Page titles: text-3xl font-bold (tracking-tight)
- Section headers: text-xl font-semibold
- Card titles: text-lg font-medium
- Body text: text-base font-normal
- Data labels: text-sm font-medium (uppercase tracking-wide)
- Numbers/amounts: text-2xl font-semibold (tabular-nums for alignment)
- Metadata: text-xs

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, and 8
- Component padding: p-4 or p-6
- Section spacing: gap-6 or gap-8
- Tight groupings: gap-2 or gap-4

**Grid Structure:**
- Dashboard: 12-column grid (grid-cols-12)
- Cards: 2-column on tablet (md:grid-cols-2), 3-column on desktop (lg:grid-cols-3)
- Transaction list: Single column with full-width rows

**Container Max-widths:**
- App container: max-w-7xl mx-auto
- Forms: max-w-2xl
- Modals: max-w-lg

## Component Library

### Navigation
**Sidebar (Desktop):**
- Fixed left sidebar: w-64
- Navigation items with icon + label
- Active state with subtle background treatment
- Collapse to icon-only on tablet

**Top Bar (Mobile):**
- Hamburger menu triggering slide-out navigation
- App title centered
- Quick actions (Add Transaction) in header

### Dashboard Components

**Summary Cards (3-4 cards):**
- Grid layout: grid-cols-1 md:grid-cols-2 lg:grid-cols-4
- Card structure: Rounded corners (rounded-lg), shadow-sm, p-6
- Content: Label (text-sm), large number (text-3xl tabular-nums), trend indicator (small badge with arrow)

**Transaction List:**
- Table/list hybrid with alternating row treatment
- Columns: Date | Description | Category (badge) | Amount (right-aligned, tabular-nums)
- Filters: Category dropdown, date range picker, search input
- Pagination: 20 items per page

**Charts Section:**
- Spending by Category: Donut chart (Chart.js or Recharts)
- Monthly Trends: Line chart showing income vs expenses
- Chart container: p-6, min-h-[400px]

### Forms

**Add Transaction Modal:**
- Centered overlay with backdrop blur
- Form fields: Amount (large input, number type), Category (dropdown with icons), Description (text input), Date (date picker), Type toggle (Income/Expense)
- Button layout: Cancel (ghost) + Save (primary) right-aligned

**Budget Category Cards:**
- Progress bars showing spent/budget
- Percentage indicator
- Warning states when approaching/exceeding limit

### Data Visualization

**Category Badges:**
- Pill-shaped (rounded-full px-3 py-1)
- Icon + text
- Size: text-sm

**Amount Display:**
- Positive (income): Leading "+" sign
- Negative (expense): Leading "-" sign
- Tabular nums for alignment
- Consistent decimal places (2)

**Progress Indicators:**
- Height: h-2 or h-3
- Rounded: rounded-full
- Animated fill on load

### Interactive Elements

**Buttons:**
- Primary: Large touch target (px-6 py-3), rounded-lg, font-medium
- Secondary: Ghost style with border
- Icon buttons: Square (w-10 h-10), centered icon
- Floating Action Button (Mobile): Fixed bottom-right for "Add Transaction"

**Dropdowns/Selects:**
- Height: h-12
- Rounded: rounded-lg
- Clear focus states (ring-2)

**Date Pickers:**
- Calendar overlay
- Range selection support
- Quick presets (This Month, Last Month, This Year)

## Accessibility

- All form inputs with visible labels
- Focus indicators on all interactive elements (ring-2 ring-offset-2)
- Keyboard navigation support
- ARIA labels for icon-only buttons
- Color is never the only indicator (use icons + text)

## Responsive Behavior

**Mobile (< 768px):**
- Stack all cards single column
- Collapsible filters
- Simplified table to card-based transaction list
- Bottom navigation bar

**Tablet (768px - 1024px):**
- 2-column card grids
- Condensed sidebar (icon-only)

**Desktop (> 1024px):**
- Full sidebar with labels
- 3-4 column grids for summary cards
- Side-by-side chart layouts

## Images

No hero images needed for this dashboard application. Use icons throughout (Heroicons via CDN) for categories, navigation, and status indicators.