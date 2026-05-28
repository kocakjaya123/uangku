import { create } from "zustand";
import {
  Transaction,
  TransactionFilter,
  TransactionStats,
} from "@/types";
import { mockTransactions } from "@/lib/mockData";

interface TransactionState {
  // State
  transactions: Transaction[];
  filteredTransactions: Transaction[];
  stats: TransactionStats | null;
  isLoading: boolean;
  error: string | null;

  // Filters
  filters: TransactionFilter;
  setFilters: (filters: TransactionFilter) => void;
  resetFilters: () => void;

  // CRUD Operations
  getTransactions: () => void;
  getTransactionById: (id: string) => Transaction | undefined;
  addTransaction: (transaction: Omit<Transaction, "id" | "createdAt" | "updatedAt">) => void;
  updateTransaction: (id: string, updates: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  deleteMultiple: (ids: string[]) => void;

  // Search & Filter
  searchTransactions: (query: string) => void;
  filterByCategory: (category: string) => void;
  filterByDateRange: (startDate: Date, endDate: Date) => void;
  filterByType: (type: "income" | "expense") => void;
  applyFilters: () => void;

  // Statistics
  calculateStats: () => void;
  getMonthlyStats: (month: number, year: number) => TransactionStats;

  // Import/Export
  importFromCSV: (csvData: string) => void;
}

const initialFilters: TransactionFilter = {};

export const useTransactionStore = create<TransactionState>((set, get) => ({
  // Initial State
  transactions: mockTransactions.map(t => ({
    ...t,
    date: new Date(t.date),
    createdAt: new Date(t.createdAt),
    updatedAt: new Date(t.updatedAt),
  })),
  filteredTransactions: [],
  stats: null,
  isLoading: false,
  error: null,
  filters: initialFilters,

  // Filters
  setFilters: (filters) =>
    set((state) => ({
      filters: { ...state.filters, ...filters },
    })),

  resetFilters: () =>
    set(() => ({
      filters: initialFilters,
    })),

  // CRUD: Get All
  getTransactions: () => {
    set({ isLoading: true });
    try {
      const state = get();
      set({
        filteredTransactions: state.transactions,
        isLoading: false,
      });
      state.calculateStats();
    } catch (error) {
      set({
        error: "Failed to fetch transactions",
        isLoading: false,
      });
    }
  },

  // CRUD: Get By ID
  getTransactionById: (id) => {
    const state = get();
    return state.transactions.find((t) => t.id === id);
  },

  // CRUD: Create
  addTransaction: (transactionData) => {
    const newTransaction: Transaction = {
      ...transactionData,
      id: `txn-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    set((state) => ({
      transactions: [newTransaction, ...state.transactions],
    }));

    get().calculateStats();
  },

  // CRUD: Update
  updateTransaction: (id, updates) => {
    set((state) => ({
      transactions: state.transactions.map((t) =>
        t.id === id
          ? {
              ...t,
              ...updates,
              updatedAt: new Date(),
            }
          : t
      ),
    }));

    get().calculateStats();
  },

  // CRUD: Delete Single
  deleteTransaction: (id) => {
    set((state) => ({
      transactions: state.transactions.filter((t) => t.id !== id),
    }));

    get().calculateStats();
  },

  // CRUD: Delete Multiple
  deleteMultiple: (ids) => {
    set((state) => ({
      transactions: state.transactions.filter((t) => !ids.includes(t.id)),
    }));

    get().calculateStats();
  },

  // Search
  searchTransactions: (query) => {
    const state = get();
    const lowerQuery = query.toLowerCase();

    const results = state.transactions.filter(
      (t) =>
        t.description.toLowerCase().includes(lowerQuery) ||
        t.category.toLowerCase().includes(lowerQuery)
    );

    set({ filteredTransactions: results });
  },

  // Filter by Category
  filterByCategory: (category) => {
    set((state) => ({
      filters: { ...state.filters, category },
    }));
    get().applyFilters();
  },

  // Filter by Date Range
  filterByDateRange: (startDate, endDate) => {
    set((state) => ({
      filters: { ...state.filters, startDate, endDate },
    }));
    get().applyFilters();
  },

  // Filter by Type
  filterByType: (type) => {
    set((state) => ({
      filters: { ...state.filters, type },
    }));
    get().applyFilters();
  },

  // Apply All Filters
  applyFilters: () => {
    const state = get();
    const { filters, transactions } = state;

    let filtered = transactions;

    if (filters.type) {
      filtered = filtered.filter((t) => t.type === filters.type);
    }

    if (filters.category) {
      filtered = filtered.filter((t) => t.category === filters.category);
    }

    if (filters.startDate && filters.endDate) {
      filtered = filtered.filter(
        (t) => t.date >= filters.startDate! && t.date <= filters.endDate!
      );
    }

    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      filtered = filtered.filter(
        (t) =>
          t.description.toLowerCase().includes(query) ||
          t.category.toLowerCase().includes(query)
      );
    }

    set({ filteredTransactions: filtered });
  },

  // Calculate Statistics
  calculateStats: () => {
    const state = get();
    const transactions = state.filteredTransactions.length > 0 
      ? state.filteredTransactions 
      : state.transactions;

    const totalIncome = transactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpense = transactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);

    const stats: TransactionStats = {
      totalIncome,
      totalExpense,
      netFlow: totalIncome - totalExpense,
      transactionCount: transactions.length,
    };

    set({ stats });
  },

  // Get Monthly Statistics
  getMonthlyStats: (month, year) => {
    const state = get();
    const monthTransactions = state.transactions.filter((t) => {
      const tDate = new Date(t.date);
      return tDate.getMonth() === month && tDate.getFullYear() === year;
    });

    const totalIncome = monthTransactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpense = monthTransactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      totalIncome,
      totalExpense,
      netFlow: totalIncome - totalExpense,
      transactionCount: monthTransactions.length,
    };
  },

  // Import from CSV
  importFromCSV: (csvData) => {
    try {
      const lines = csvData.split("\n");
      const headers = lines[0].split(",");

      const newTransactions = lines.slice(1).map((line) => {
        const values = line.split(",");
        const transaction: Omit<Transaction, "id" | "createdAt" | "updatedAt"> = {
          type: (values[0].trim() as "income" | "expense") || "expense",
          amount: parseFloat(values[1]) || 0,
          category: values[2]?.trim() || "Other",
          description: values[3]?.trim() || "",
          date: new Date(values[4]) || new Date(),
          paymentMethod: values[5]?.trim(),
        };
        return transaction;
      });

      set((state) => ({
        transactions: [
          ...newTransactions.map((t) => ({
            ...t,
            id: `txn-${Date.now()}-${Math.random()}`,
            createdAt: new Date(),
            updatedAt: new Date(),
          })),
          ...state.transactions,
        ],
      }));

      get().calculateStats();
    } catch (error) {
      set({ error: "Failed to import CSV" });
    }
  },
}));
