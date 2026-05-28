import { create } from "zustand";
import { Budget, BudgetStatus } from "@/types";
import { mockBudgets, calculateBudgetStatus } from "@/lib/mockData";

interface BudgetState {
  budgets: Budget[];
  budgetStatus: BudgetStatus[];
  isLoading: boolean;
  error: string | null;

  getBudgets: () => void;
  getBudgetById: (id: string) => Budget | undefined;
  addBudget: (budget: Omit<Budget, "id" | "createdAt" | "updatedAt">) => void;
  updateBudget: (id: string, updates: Partial<Budget>) => void;
  deleteBudget: (id: string) => void;
  calculateStatus: () => void;
  getBudgetStatus: (id: string) => BudgetStatus | undefined;
  resetBudget: (id: string) => void;
  addSpentAmount: (id: string, amount: number) => void;
}

export const useBudgetStore = create<BudgetState>((set, get) => ({
  budgets: mockBudgets.map(b => ({
    ...b,
    startDate: new Date(b.startDate),
    endDate: new Date(b.endDate),
    createdAt: new Date(b.createdAt),
    updatedAt: new Date(b.updatedAt),
  })),
  budgetStatus: [],
  isLoading: false,
  error: null,

  getBudgets: () => {
    set({ isLoading: true });
    try {
      const state = get();
      state.calculateStatus();
      set({ isLoading: false });
    } catch (error) {
      set({
        error: "Failed to fetch budgets",
        isLoading: false,
      });
    }
  },

  getBudgetById: (id) => {
    const state = get();
    return state.budgets.find((b) => b.id === id);
  },

  addBudget: (budgetData) => {
    const newBudget: Budget = {
      ...budgetData,
      id: `budget-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    set((state) => ({
      budgets: [newBudget, ...state.budgets],
    }));

    get().calculateStatus();
  },

  updateBudget: (id, updates) => {
    set((state) => ({
      budgets: state.budgets.map((b) =>
        b.id === id
          ? {
              ...b,
              ...updates,
              updatedAt: new Date(),
            }
          : b
      ),
    }));

    get().calculateStatus();
  },

  deleteBudget: (id) => {
    set((state) => ({
      budgets: state.budgets.filter((b) => b.id !== id),
    }));

    get().calculateStatus();
  },

  calculateStatus: () => {
    const state = get();
    const statuses = calculateBudgetStatus(state.budgets);
    set({ budgetStatus: statuses });
  },

  getBudgetStatus: (id) => {
    const state = get();
    return state.budgetStatus.find((bs) => bs.id === id);
  },

  resetBudget: (id) => {
    set((state) => ({
      budgets: state.budgets.map((b) =>
        b.id === id
          ? {
              ...b,
              currentSpent: 0,
              updatedAt: new Date(),
            }
          : b
      ),
    }));

    get().calculateStatus();
  },

  addSpentAmount: (id, amount) => {
    set((state) => ({
      budgets: state.budgets.map((b) =>
        b.id === id
          ? {
              ...b,
              currentSpent: b.currentSpent + amount,
              updatedAt: new Date(),
            }
          : b
      ),
    }));

    get().calculateStatus();
  },
}));
