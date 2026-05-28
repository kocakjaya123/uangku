# Uangku - Personal Finance Management App

Aplikasi manajemen keuangan pribadi yang modern, premium, clean, dan calming dengan design yang elegan.

## 🚀 Features

- **Dashboard Premium**: Tampilan balance yang elegan dengan income/expense tracking
- **Cash Flow Forecast**: Prediksi cash flow untuk 6 bulan ke depan
- **AI Insights**: Rekomendasi keuangan berbasis AI
- **Transaction Management**: Kelola transaksi dengan kategori dan deskripsi
- **Budget Tracking**: Pantau budget per kategori
- **Goals & Savings**: Kelola financial goals dengan progress tracking
- **Dark Mode**: Support dark mode untuk kenyamanan mata
- **Responsive Design**: Mobile-friendly interface

## 🛠️ Tech Stack

- **Frontend**: Next.js 15 (App Router) + TypeScript
- **Styling**: Tailwind CSS + Dark Mode
- **UI Components**: shadcn/ui + Radix UI
- **State Management**: Zustand
- **Charts**: Recharts
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod
- **Date**: date-fns

## 📁 Project Structure

```
uangku/
├── apps/
│   └── web/                    ← Next.js app utama
│       ├── app/                ← App router pages
│       ├── components/         ← Reusable components
│       │   ├── layout/        ← Layout components
│       │   ├── dashboard/     ← Dashboard components
│       │   ├── transactions/  ← Transaction components
│       │   ├── budget/        ← Budget components
│       │   ├── goals/         ← Goals components
│       │   ├── ai-insights/   ← AI Insights components
│       │   ├── ui/            ← shadcn/ui components
│       │   └── common/        ← Common reusable components
│       ├── lib/               ← Utility functions
│       ├── hooks/             ← Custom React hooks
│       ├── store/             ← Zustand stores
│       ├── types/             ← TypeScript types
│       └── utils/             ← Utility functions & constants
├── packages/
│   ├── ui/                     ← Shared UI components
│   └── utils/                  ← Shared utilities
├── turbo.json                  ← Turborepo config
└── package.json                ← Root package.json
```

## 🎨 Design System

**Colors:**
- Primary: Emerald-600 (#16a34a)
- Accent: Amber-500 (#f59e0b)
- Support: Full dark mode

**Typography:**
- Comfortable and readable
- Proper hierarchy
- Accessible contrast ratios

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd uangku

# Install dependencies
npm install
# or
yarn install

# Create environment file
cp apps/web/.env.example apps/web/.env.local
```

### Development

```bash
# Run development server
npm run dev

# Open browser at http://localhost:3000
```

### Build

```bash
# Build for production
npm run build

# Start production server
npm start
```

## 📦 Available Scripts

### Root Level

```bash
npm run dev        # Start all dev servers
npm run build      # Build all packages
npm run test       # Run tests
npm run lint       # Run linters
npm run clean      # Clean all builds
```

### Apps/Web Level

```bash
cd apps/web
npm run dev        # Start Next.js dev server
npm run build      # Build Next.js app
npm run start      # Start production server
npm run lint       # Run ESLint
npm run type-check # Run TypeScript type check
```

## 🎯 Component Structure

### Layout Components
- **Sidebar**: Fixed sidebar dengan navigation menu
- **TopNav**: Top navigation dengan balance, search, dan user profile

### Dashboard Components
- **BalanceCard**: Main balance card yang menampilkan total, income, expense
- **StatCards**: Income & Expense cards dengan sparkline
- **CashFlowChart**: Bar chart untuk prediksi cash flow 6 bulan
- **AIInsightCard**: AI recommendations dan insights
- **RecentTransactions**: List transaksi terbaru
- **SpendingByCategory**: Pie chart spending per kategori
- **ActiveGoals**: Active financial goals dengan progress

### Transaction Components
- **AddTransactionModal**: Modal form untuk add transaction
- **TransactionCard**: Card untuk display single transaction
- **TransactionList**: List of transactions dengan filtering

## 🔄 State Management (Zustand)

Store: `store/finance.ts`

**State:**
- `balance`: Current balance info
- `transactions`: All transactions
- `budgets`: Budget data
- `goals`: Financial goals
- `isSidebarOpen`: UI state
- `isAddTransactionOpen`: Modal state

**Actions:**
- `addTransaction()`, `removeTransaction()`, `updateTransaction()`
- `addBudget()`, `removeBudget()`, `updateBudget()`
- `addGoal()`, `removeGoal()`, `updateGoal()`
- UI state setters

## 📝 Data Structures

### Transaction

```typescript
interface Transaction {
  id: string;
  type: "income" | "expense";
  amount: number;
  category: string;
  description: string;
  date: Date;
  tags?: string[];
}
```

### Budget

```typescript
interface Budget {
  id: string;
  category: string;
  limit: number;
  spent: number;
  month: number;
  year: number;
}
```

### Goal

```typescript
interface Goal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: Date;
  category: string;
  priority: "low" | "medium" | "high";
}
```

## 🎨 Styling & Dark Mode

- **Framework**: Tailwind CSS
- **Dark Mode**: Class-based (`dark:` prefix)
- **Custom Colors**: Primary (Emerald), Accent (Amber)
- **Animations**: Framer Motion untuk smooth transitions
- **Responsive**: Mobile-first approach

## 🚧 Future Enhancements

- [ ] Backend API integration
- [ ] User authentication
- [ ] Data persistence (database)
- [ ] Export reports (PDF, CSV)
- [ ] Monthly/Yearly reports
- [ ] Budget alerts & notifications
- [ ] Recurring transactions
- [ ] Multi-currency support
- [ ] Mobile app (React Native)

## 📄 License

MIT License

## 👤 Author

Created with ❤️ for personal finance management
