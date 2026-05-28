import { create } from "zustand";
import { Category } from "@/types";
import { mockCategories } from "@/lib/mockData";

interface CategoryState {
  categories: Category[];
  isLoading: boolean;
  error: string | null;

  getCategories: () => void;
  getCategoriesBy: (type: "income" | "expense" | "both") => Category[];
  getCategoryById: (id: string) => Category | undefined;
  getCategoryByName: (name: string) => Category | undefined;

  addCategory: (category: Omit<Category, "id" | "createdAt" | "updatedAt" | "isDefault">) => void;
  updateCategory: (id: string, updates: Partial<Category>) => void;
  deleteCategory: (id: string) => void;

  searchCategories: (query: string) => Category[];
}

export const useCategoryStore = create<CategoryState>((set, get) => ({
  categories: mockCategories.map(c => ({
    ...c,
    createdAt: new Date(c.createdAt),
    updatedAt: new Date(c.updatedAt),
  })),
  isLoading: false,
  error: null,

  getCategories: () => {
    set({ isLoading: true });
    try {
      set({ isLoading: false });
    } catch (error) {
      set({
        error: "Failed to fetch categories",
        isLoading: false,
      });
    }
  },

  getCategoriesBy: (type) => {
    const state = get();
    return state.categories.filter(
      (c) => c.type === type || c.type === "both"
    );
  },

  getCategoryById: (id) => {
    const state = get();
    return state.categories.find((c) => c.id === id);
  },

  getCategoryByName: (name) => {
    const state = get();
    return state.categories.find((c) => c.name === name);
  },

  addCategory: (categoryData) => {
    const newCategory: Category = {
      ...categoryData,
      id: `cat-${Date.now()}`,
      isDefault: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    set((state) => ({
      categories: [...state.categories, newCategory],
    }));
  },

  updateCategory: (id, updates) => {
    set((state) => ({
      categories: state.categories.map((c) =>
        c.id === id
          ? {
              ...c,
              ...updates,
              updatedAt: new Date(),
            }
          : c
      ),
    }));
  },

  deleteCategory: (id) => {
    const state = get();
    const category = state.getCategoryById(id);
    
    // Don't delete default categories
    if (category?.isDefault) {
      set({
        error: "Cannot delete default categories",
      });
      return;
    }

    set((state) => ({
      categories: state.categories.filter((c) => c.id !== id),
    }));
  },

  searchCategories: (query) => {
    const state = get();
    const lowerQuery = query.toLowerCase();

    return state.categories.filter(
      (c) =>
        c.name.toLowerCase().includes(lowerQuery) ||
        c.description?.toLowerCase().includes(lowerQuery)
    );
  },
}));
