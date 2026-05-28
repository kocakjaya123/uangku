import { create } from "zustand";
import { Goal, GoalProgress, GoalSimulation } from "@/types";
import { mockGoals } from "@/lib/mockData";
import { differenceInMonths } from "date-fns";

interface GoalState {
  goals: Goal[];
  isLoading: boolean;
  error: string | null;

  getGoals: () => void;
  getGoalById: (id: string) => Goal | undefined;
  addGoal: (goal: Omit<Goal, "id" | "createdAt" | "updatedAt">) => void;
  updateGoal: (id: string, updates: Partial<Goal>) => void;
  deleteGoal: (id: string) => void;

  addMoneyToGoal: (id: string, amount: number) => void;
  removeMoneyFromGoal: (id: string, amount: number) => void;

  getGoalProgress: (id: string) => GoalProgress | undefined;
  getAllGoalProgress: () => GoalProgress[];

  simulateGoal: (id: string, monthlyContribution: number) => GoalSimulation | null;
  getCompletionDate: (id: string, monthlyContribution: number) => Date | null;
}

export const useGoalStore = create<GoalState>((set, get) => ({
  goals: mockGoals.map(g => ({
    ...g,
    targetDate: new Date(g.targetDate),
    createdAt: new Date(g.createdAt),
    updatedAt: new Date(g.updatedAt),
  })),
  isLoading: false,
  error: null,

  getGoals: () => {
    set({ isLoading: true });
    try {
      set({ isLoading: false });
    } catch (error) {
      set({
        error: "Failed to fetch goals",
        isLoading: false,
      });
    }
  },

  getGoalById: (id) => {
    const state = get();
    return state.goals.find((g) => g.id === id);
  },

  addGoal: (goalData) => {
    const newGoal: Goal = {
      ...goalData,
      id: `goal-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    set((state) => ({
      goals: [...state.goals, newGoal],
    }));
  },

  updateGoal: (id, updates) => {
    set((state) => ({
      goals: state.goals.map((g) =>
        g.id === id
          ? {
              ...g,
              ...updates,
              updatedAt: new Date(),
            }
          : g
      ),
    }));
  },

  deleteGoal: (id) => {
    set((state) => ({
      goals: state.goals.filter((g) => g.id !== id),
    }));
  },

  addMoneyToGoal: (id, amount) => {
    set((state) => ({
      goals: state.goals.map((g) =>
        g.id === id
          ? {
              ...g,
              currentAmount: Math.min(
                g.currentAmount + amount,
                g.targetAmount
              ),
              updatedAt: new Date(),
            }
          : g
      ),
    }));
  },

  removeMoneyFromGoal: (id, amount) => {
    set((state) => ({
      goals: state.goals.map((g) =>
        g.id === id
          ? {
              ...g,
              currentAmount: Math.max(g.currentAmount - amount, 0),
              updatedAt: new Date(),
            }
          : g
      ),
    }));
  },

  getGoalProgress: (id) => {
    const state = get();
    const goal = state.getGoalById(id);

    if (!goal) return undefined;

    const remaining = goal.targetAmount - goal.currentAmount;
    const monthsLeft = Math.max(
      0,
      differenceInMonths(goal.targetDate, new Date())
    );

    return {
      id: goal.id,
      name: goal.name,
      targetAmount: goal.targetAmount,
      currentAmount: goal.currentAmount,
      percentage: (goal.currentAmount / goal.targetAmount) * 100,
      remaining,
      monthsLeft,
      monthlyTarget: monthsLeft > 0 ? remaining / monthsLeft : 0,
    };
  },

  getAllGoalProgress: () => {
    const state = get();
    return state.goals
      .map((g) => state.getGoalProgress(g.id))
      .filter((p) => p !== undefined) as GoalProgress[];
  },

  simulateGoal: (id, monthlyContribution) => {
    const state = get();
    const goal = state.getGoalById(id);

    if (!goal || monthlyContribution <= 0) return null;

    const remaining = goal.targetAmount - goal.currentAmount;
    const monthsNeeded = Math.ceil(remaining / monthlyContribution);
    const completionDate = new Date();
    completionDate.setMonth(completionDate.getMonth() + monthsNeeded);

    return {
      monthlyContribution,
      monthsNeeded,
      completionDate,
      isAchievable: completionDate <= goal.targetDate,
    };
  },

  getCompletionDate: (id, monthlyContribution) => {
    const state = get();
    const goal = state.getGoalById(id);

    if (!goal || monthlyContribution <= 0) return null;

    const remaining = goal.targetAmount - goal.currentAmount;
    const monthsNeeded = Math.ceil(remaining / monthlyContribution);
    const completionDate = new Date();
    completionDate.setMonth(completionDate.getMonth() + monthsNeeded);

    return completionDate;
  },
}));
