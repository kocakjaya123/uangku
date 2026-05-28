import { create } from "zustand";
import { Transaction, Budget, Goal, Balance } from "@/types";

interface FinanceStore {
  // Balance State
  balance: Balance;
  setBalance: (balance: Balance) => void;

  // Transactions
  transactions: Transaction[];
  addTransaction: (transaction: Transaction) => void;
  removeTransaction: (id: string) => void;
  updateTransaction: (id: string, transaction: Partial<Transaction>) => void;
  getTransactionsByCategory: (category: string) => Transaction[];
  getRecentTransactions: (limit: number) => Transaction[];

  // Budgets
  budgets: Budget[];
  addBudget: (budget: Budget) => void;
  removeBudget: (id: string) => void;
  updateBudget: (id: string, budget: Partial<Budget>) => void;

  // Goals
  goals: Goal[];
  addGoal: (goal: Goal) => void;
  removeGoal: (id: string) => void;
  updateGoal: (id: string, goal: Partial<Goal>) => void;

  // UI State
  isSidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  isAddTransactionOpen: boolean;
  setAddTransactionOpen: (open: boolean) => void;
}

// Default initial state
const initialBalance: Balance = {
  total: 5420000,
  income: 8500000,
  expense: 3080000,
  currency: "IDR",
};

const initialTransactions: Transaction[] = [
  {
    id: "1",
    type: "expense",
    amount: 125000,
    category: "Food & Dining",
    description: "Lunch at Starbucks",
    date: new Date(2024, 4, 27),
    createdAt: new Date(2024, 4, 27),
    updatedAt: new Date(2024, 4, 27),
  },
  {
    id: "2",
    type: "income",
    amount: 3000000,
    category: "Salary",
    description: "Monthly Salary",
    date: new Date(2024, 4, 1),
    createdAt: new Date(2024, 4, 1),
    updatedAt: new Date(2024, 4, 1),
  },
  {
    id: "3",
    type: "expense",
    amount: 50000,
    category: "Transport",
    description: "Grab ride",
    date: new Date(2024, 4, 26),
    createdAt: new Date(2024, 4, 26),
    updatedAt: new Date(2024, 4, 26),
  },
  {
    id: "4",
    type: "expense",
    amount: 299000,
    category: "Entertainment",
    description: "Movie tickets",
    date: new Date(2024, 4, 25),
    createdAt: new Date(2024, 4, 25),
    updatedAt: new Date(2024, 4, 25),
  },
  {
    id: "5",
    type: "expense",
    amount: 450000,
    category: "Utilities",
    description: "Electricity & Water",
    date: new Date(2024, 4, 20),
    createdAt: new Date(2024, 4, 20),
    updatedAt: new Date(2024, 4, 20),
  },
];

export const useFinanceStore = create<FinanceStore>((set, get) => ({
  // Balance
  balance: initialBalance,
  setBalance: (balance) => set({ balance }),

  // Transactions
  transactions: initialTransactions,
  addTransaction: (transaction) =>
    set((state) => ({
      transactions: [transaction, ...state.transactions],
    })),
  removeTransaction: (id) =>
    set((state) => ({
      transactions: state.transactions.filter((t) => t.id !== id),
    })),
  updateTransaction: (id, updates) =>
    set((state) => ({
      transactions: state.transactions.map((t) =>
        t.id === id ? { ...t, ...updates } : t
      ),
    })),
  getTransactionsByCategory: (category) => {
    const state = get();
    return state.transactions.filter((t) => t.category === category);
  },
  getRecentTransactions: (limit) => {
    const state = get();
    return state.transactions.slice(0, limit);
  },

  // Budgets
  budgets: [],
  addBudget: (budget) =>
    set((state) => ({
      budgets: [...state.budgets, budget],
    })),
  removeBudget: (id) =>
    set((state) => ({
      budgets: state.budgets.filter((b) => b.id !== id),
    })),
  updateBudget: (id, updates) =>
    set((state) => ({
      budgets: state.budgets.map((b) =>
        b.id === id ? { ...b, ...updates } : b
      ),
    })),

  // Goals
  goals: [],
  addGoal: (goal) =>
    set((state) => ({
      goals: [...state.goals, goal],
    })),
  removeGoal: (id) =>
    set((state) => ({
      goals: state.goals.filter((g) => g.id !== id),
    })),
  updateGoal: (id, updates) =>
    set((state) => ({
      goals: state.goals.map((g) =>
        g.id === id ? { ...g, ...updates } : g
      ),
    })),

  // UI State
  isSidebarOpen: true,
  setSidebarOpen: (open) => set({ isSidebarOpen: open }),
  isAddTransactionOpen: false,
  setAddTransactionOpen: (open) => set({ isAddTransactionOpen: open }),
}));
