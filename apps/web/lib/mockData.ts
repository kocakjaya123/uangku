import {
  Transaction,
  Budget,
  Goal,
  Category,
  BudgetStatus,
  CategoryStats,
} from "@/types";

// ============================================================================
// CATEGORIES DATA
// ============================================================================
export const mockCategories: Category[] = [
  {
    id: "cat-1",
    name: "Food & Dining",
    type: "expense",
    icon: "🍽️",
    color: "#f59e0b",
    description: "Restaurant, groceries, food delivery",
    isDefault: true,
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
  {
    id: "cat-2",
    name: "Transport",
    type: "expense",
    icon: "🚗",
    color: "#3b82f6",
    description: "Gas, public transport, parking",
    isDefault: true,
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
  {
    id: "cat-3",
    name: "Entertainment",
    type: "expense",
    icon: "🎬",
    color: "#ec4899",
    description: "Movies, games, subscription",
    isDefault: true,
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
  {
    id: "cat-4",
    name: "Utilities",
    type: "expense",
    icon: "💡",
    color: "#8b5cf6",
    description: "Electricity, water, internet",
    isDefault: true,
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
  {
    id: "cat-5",
    name: "Shopping",
    type: "expense",
    icon: "🛍️",
    color: "#06b6d4",
    description: "Clothes, accessories, items",
    isDefault: true,
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
  {
    id: "cat-6",
    name: "Health",
    type: "expense",
    icon: "⚕️",
    color: "#ef4444",
    description: "Medical, pharmacy, gym",
    isDefault: true,
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
  {
    id: "cat-7",
    name: "Education",
    type: "expense",
    icon: "📚",
    color: "#6366f1",
    description: "Courses, books, training",
    isDefault: true,
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
  {
    id: "cat-8",
    name: "Salary",
    type: "income",
    icon: "💰",
    color: "#10b981",
    description: "Monthly salary",
    isDefault: true,
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
  {
    id: "cat-9",
    name: "Bonus",
    type: "income",
    icon: "🎁",
    color: "#14b8a6",
    description: "Bonus and incentives",
    isDefault: true,
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
  {
    id: "cat-10",
    name: "Investment",
    type: "income",
    icon: "📈",
    color: "#f97316",
    description: "Investment returns",
    isDefault: true,
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
  {
    id: "cat-11",
    name: "Other",
    type: "both",
    icon: "📌",
    color: "#6b7280",
    description: "Other expenses/income",
    isDefault: true,
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
];

// ============================================================================
// TRANSACTIONS DATA
// ============================================================================
export const mockTransactions: Transaction[] = [
  {
    id: "txn-1",
    type: "expense",
    amount: 125000,
    category: "Food & Dining",
    description: "Lunch at Starbucks",
    date: new Date(2024, 4, 27),
    paymentMethod: "credit_card",
    createdAt: new Date(2024, 4, 27),
    updatedAt: new Date(2024, 4, 27),
  },
  {
    id: "txn-2",
    type: "income",
    amount: 3000000,
    category: "Salary",
    description: "Monthly Salary",
    date: new Date(2024, 4, 1),
    paymentMethod: "bank_transfer",
    createdAt: new Date(2024, 4, 1),
    updatedAt: new Date(2024, 4, 1),
  },
  {
    id: "txn-3",
    type: "expense",
    amount: 50000,
    category: "Transport",
    description: "Grab ride",
    date: new Date(2024, 4, 26),
    paymentMethod: "digital_wallet",
    createdAt: new Date(2024, 4, 26),
    updatedAt: new Date(2024, 4, 26),
  },
  {
    id: "txn-4",
    type: "expense",
    amount: 299000,
    category: "Entertainment",
    description: "Movie tickets",
    date: new Date(2024, 4, 25),
    paymentMethod: "debit_card",
    createdAt: new Date(2024, 4, 25),
    updatedAt: new Date(2024, 4, 25),
  },
  {
    id: "txn-5",
    type: "expense",
    amount: 450000,
    category: "Utilities",
    description: "Electricity & Water",
    date: new Date(2024, 4, 20),
    paymentMethod: "bank_transfer",
    createdAt: new Date(2024, 4, 20),
    updatedAt: new Date(2024, 4, 20),
  },
  {
    id: "txn-6",
    type: "expense",
    amount: 350000,
    category: "Shopping",
    description: "New shoes",
    date: new Date(2024, 4, 23),
    paymentMethod: "credit_card",
    createdAt: new Date(2024, 4, 23),
    updatedAt: new Date(2024, 4, 23),
  },
  {
    id: "txn-7",
    type: "expense",
    amount: 75000,
    category: "Health",
    description: "Gym membership",
    date: new Date(2024, 4, 15),
    paymentMethod: "debit_card",
    createdAt: new Date(2024, 4, 15),
    updatedAt: new Date(2024, 4, 15),
  },
  {
    id: "txn-8",
    type: "income",
    amount: 500000,
    category: "Bonus",
    description: "Project completion bonus",
    date: new Date(2024, 4, 10),
    paymentMethod: "bank_transfer",
    createdAt: new Date(2024, 4, 10),
    updatedAt: new Date(2024, 4, 10),
  },
];

// ============================================================================
// BUDGETS DATA
// ============================================================================
export const mockBudgets: Budget[] = [
  {
    id: "budget-1",
    categoryId: "cat-1",
    categoryName: "Food & Dining",
    budgetAmount: 2000000,
    period: "monthly",
    currentSpent: 1750000,
    startDate: new Date(2024, 4, 1),
    endDate: new Date(2024, 4, 30),
    createdAt: new Date(2024, 4, 1),
    updatedAt: new Date(2024, 4, 27),
  },
  {
    id: "budget-2",
    categoryId: "cat-2",
    categoryName: "Transport",
    budgetAmount: 500000,
    period: "monthly",
    currentSpent: 320000,
    startDate: new Date(2024, 4, 1),
    endDate: new Date(2024, 4, 30),
    createdAt: new Date(2024, 4, 1),
    updatedAt: new Date(2024, 4, 27),
  },
  {
    id: "budget-3",
    categoryId: "cat-3",
    categoryName: "Entertainment",
    budgetAmount: 600000,
    period: "monthly",
    currentSpent: 450000,
    startDate: new Date(2024, 4, 1),
    endDate: new Date(2024, 4, 30),
    createdAt: new Date(2024, 4, 1),
    updatedAt: new Date(2024, 4, 27),
  },
  {
    id: "budget-4",
    categoryId: "cat-4",
    categoryName: "Utilities",
    budgetAmount: 800000,
    period: "monthly",
    currentSpent: 450000,
    startDate: new Date(2024, 4, 1),
    endDate: new Date(2024, 4, 30),
    createdAt: new Date(2024, 4, 1),
    updatedAt: new Date(2024, 4, 27),
  },
];

// ============================================================================
// GOALS DATA
// ============================================================================
export const mockGoals: Goal[] = [
  {
    id: "goal-1",
    name: "Vacation Fund",
    description: "Trip to Bali",
    targetAmount: 10000000,
    currentAmount: 6500000,
    targetDate: new Date(2024, 11, 31),
    category: "Travel",
    priority: "high",
    emoji: "✈️",
    createdAt: new Date(2024, 1, 15),
    updatedAt: new Date(2024, 4, 27),
  },
  {
    id: "goal-2",
    name: "New Laptop",
    description: "MacBook Pro 16 inch",
    targetAmount: 20000000,
    currentAmount: 8200000,
    targetDate: new Date(2024, 8, 30),
    category: "Technology",
    priority: "medium",
    emoji: "💻",
    createdAt: new Date(2024, 2, 1),
    updatedAt: new Date(2024, 4, 27),
  },
  {
    id: "goal-3",
    name: "Emergency Fund",
    description: "6 months living expenses",
    targetAmount: 50000000,
    currentAmount: 28500000,
    targetDate: new Date(2025, 0, 1),
    category: "Security",
    priority: "high",
    emoji: "🛡️",
    createdAt: new Date(2023, 6, 1),
    updatedAt: new Date(2024, 4, 27),
  },
  {
    id: "goal-4",
    name: "Investment Account",
    description: "Start investing in stocks",
    targetAmount: 5000000,
    currentAmount: 2500000,
    targetDate: new Date(2024, 7, 31),
    category: "Investment",
    priority: "medium",
    emoji: "📈",
    createdAt: new Date(2024, 3, 10),
    updatedAt: new Date(2024, 4, 27),
  },
];

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================
export function getTransactionsByDate(
  transactions: Transaction[],
  startDate: Date,
  endDate: Date
): Transaction[] {
  return transactions.filter(
    (t) => t.date >= startDate && t.date <= endDate
  );
}

export function calculateCategoryStats(
  transactions: Transaction[]
): CategoryStats[] {
  const stats: { [key: string]: CategoryStats } = {};
  const total = transactions.reduce((sum, t) => sum + t.amount, 0);

  transactions.forEach((t) => {
    if (!stats[t.category]) {
      stats[t.category] = {
        categoryId: "",
        categoryName: t.category,
        totalAmount: 0,
        transactionCount: 0,
        percentage: 0,
      };
    }
    stats[t.category].totalAmount += t.amount;
    stats[t.category].transactionCount += 1;
  });

  Object.values(stats).forEach((stat) => {
    stat.percentage = total > 0 ? (stat.totalAmount / total) * 100 : 0;
  });

  return Object.values(stats);
}

export function calculateBudgetStatus(budgets: Budget[]): BudgetStatus[] {
  return budgets.map((budget) => ({
    id: budget.id,
    categoryName: budget.categoryName,
    budget: budget.budgetAmount,
    spent: budget.currentSpent,
    remaining: budget.budgetAmount - budget.currentSpent,
    percentage: (budget.currentSpent / budget.budgetAmount) * 100,
    status:
      budget.currentSpent > budget.budgetAmount
        ? "overspent"
        : budget.currentSpent > budget.budgetAmount * 0.8
          ? "warning"
          : "on-track",
  }));
}

export function getCategoryIcon(categoryName: string): string {
  const category = mockCategories.find((c) => c.name === categoryName);
  return category?.icon || "📌";
}

export function getCategoryColor(categoryName: string): string {
  const category = mockCategories.find((c) => c.name === categoryName);
  return category?.color || "#6b7280";
}
