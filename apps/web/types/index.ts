// ============================================================================
// TRANSACTION TYPES
// ============================================================================
export interface Transaction {
  id: string;
  type: "income" | "expense";
  amount: number;
  category: string;
  description: string;
  date: Date;
  tags?: string[];
  paymentMethod?: string;
  receiptImage?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface TransactionFilter {
  type?: "income" | "expense";
  category?: string;
  startDate?: Date;
  endDate?: Date;
  minAmount?: number;
  maxAmount?: number;
  searchQuery?: string;
}

export interface TransactionStats {
  totalIncome: number;
  totalExpense: number;
  netFlow: number;
  transactionCount: number;
}

// ============================================================================
// BUDGET TYPES
// ============================================================================
export interface Budget {
  id: string;
  categoryId: string;
  categoryName: string;
  budgetAmount: number;
  period: "weekly" | "monthly" | "yearly";
  currentSpent: number;
  startDate: Date;
  endDate: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface BudgetStatus {
  id: string;
  categoryName: string;
  budget: number;
  spent: number;
  remaining: number;
  percentage: number;
  status: "on-track" | "warning" | "overspent";
}

// ============================================================================
// GOAL TYPES
// ============================================================================
export interface Goal {
  id: string;
  name: string;
  description?: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: Date;
  category: string;
  priority: "low" | "medium" | "high";
  emoji?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface GoalProgress {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  percentage: number;
  remaining: number;
  monthsLeft: number;
  monthlyTarget: number;
}

export interface GoalSimulation {
  monthlyContribution: number;
  monthsNeeded: number;
  completionDate: Date;
  isAchievable: boolean;
}

// ============================================================================
// CATEGORY TYPES
// ============================================================================
export interface Category {
  id: string;
  name: string;
  type: "income" | "expense" | "both";
  icon: string;
  color: string;
  description?: string;
  isDefault: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CategoryStats {
  categoryId: string;
  categoryName: string;
  totalAmount: number;
  transactionCount: number;
  percentage: number;
}

// ============================================================================
// GENERAL TYPES
// ============================================================================
export interface Balance {
  total: number;
  income: number;
  expense: number;
  currency: string;
}

export interface AIInsight {
  id: string;
  title: string;
  description: string;
  type: "warning" | "tip" | "achievement" | "prediction";
  date: Date;
}

export interface CashFlowData {
  month: string;
  income: number;
  expense: number;
  net: number;
}

export interface SpendingByCategory {
  category: string;
  amount: number;
  percentage: number;
  color: string;
}

export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export type TransactionCategory =
  | "Food & Dining"
  | "Transport"
  | "Entertainment"
  | "Utilities"
  | "Shopping"
  | "Health"
  | "Education"
  | "Other"
  | "Salary"
  | "Bonus"
  | "Investment";
