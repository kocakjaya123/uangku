# Uangku CRUD System - Code Examples & Implementation Guide

## 📋 Quick Start

### 1. Install Dependencies
```bash
cd apps/web
npm install
# Sonner sudah ditambahkan ke package.json
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Access Aplikasi
- Transactions: http://localhost:3000/transactions
- Budgets: http://localhost:3000/budgets
- Goals: http://localhost:3000/goals
- Categories: http://localhost:3000/categories

---

## 📝 Core Implementation Examples

### TransactionForm.tsx (Enhanced Version)

```typescript
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTransactionStore } from "@/store";
import { useCategoryStore } from "@/store";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { X, Send } from "lucide-react";

const TransactionSchema = z.object({
  type: z.enum(["income", "expense"]),
  amount: z.number().min(0, "Amount must be greater than 0"),
  category: z.string().min(1, "Category is required"),
  description: z.string().min(1, "Description is required").max(255),
  date: z.date(),
  paymentMethod: z.string().optional(),
  tags: z.string().optional(),
});

type TransactionFormData = z.infer<typeof TransactionSchema>;

export function TransactionForm({ onClose, transaction, isEdit = false }) {
  const [selectedType, setSelectedType] = useState(transaction?.type || "expense");
  const { addTransaction, updateTransaction } = useTransactionStore();
  const { categories } = useCategoryStore();

  const { register, handleSubmit, formState: { errors }, reset } = 
    useForm<TransactionFormData>({
      resolver: zodResolver(TransactionSchema),
      defaultValues: transaction || {
        type: "expense",
        amount: 0,
        category: "",
        description: "",
        date: new Date(),
      },
    });

  const filteredCategories = categories.filter(
    (c) => c.type === selectedType || c.type === "both"
  );

  const onSubmit = (data: TransactionFormData) => {
    try {
      const transactionData = {
        ...data,
        tags: data.tags ? data.tags.split(",").map((t) => t.trim()) : [],
      };

      if (isEdit && transaction?.id) {
        updateTransaction(transaction.id, transactionData);
        toast.success("Transaction updated successfully");
      } else {
        addTransaction(transactionData);
        toast.success("Transaction added successfully");
      }

      reset();
      onClose?.();
    } catch (error) {
      toast.error("Failed to save transaction");
    }
  };

  // Render form dengan Framer Motion animations
  // ... form JSX dengan responsive design dan dark mode
}
```

### TransactionStore.ts (Zustand Implementation)

```typescript
import { create } from "zustand";
import { Transaction, TransactionFilter, TransactionStats } from "@/types";
import { mockTransactions } from "@/lib/mockData";

interface TransactionState {
  // State
  transactions: Transaction[];
  filteredTransactions: Transaction[];
  stats: TransactionStats | null;
  isLoading: boolean;
  error: string | null;
  filters: TransactionFilter;

  // CRUD Operations
  getTransactions: () => void;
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

export const useTransactionStore = create<TransactionState>((set, get) => ({
  // Initial State dari mockTransactions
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
  filters: {},

  // CREATE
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

  // UPDATE
  updateTransaction: (id, updates) => {
    set((state) => ({
      transactions: state.transactions.map((t) =>
        t.id === id ? { ...t, ...updates, updatedAt: new Date() } : t
      ),
    }));
    get().calculateStats();
  },

  // DELETE
  deleteTransaction: (id) => {
    set((state) => ({
      transactions: state.transactions.filter((t) => t.id !== id),
    }));
    get().calculateStats();
  },

  // BULK DELETE
  deleteMultiple: (ids) => {
    set((state) => ({
      transactions: state.transactions.filter((t) => !ids.includes(t.id)),
    }));
    get().calculateStats();
  },

  // SEARCH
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

  // FILTER & APPLY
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

    set({ filteredTransactions: filtered });
  },

  // STATISTICS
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

    set({
      stats: {
        totalIncome,
        totalExpense,
        netFlow: totalIncome - totalExpense,
        transactionCount: transactions.length,
      },
    });
  },

  // CSV IMPORT
  importFromCSV: (csvData) => {
    try {
      const lines = csvData.split("\n");
      const newTransactions = lines.slice(1).map((line) => {
        const values = line.split(",");
        return {
          type: (values[0].trim() as "income" | "expense") || "expense",
          amount: parseFloat(values[1]) || 0,
          category: values[2]?.trim() || "Other",
          description: values[3]?.trim() || "",
          date: new Date(values[4]) || new Date(),
          paymentMethod: values[5]?.trim(),
        };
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
```

### Goal What-If Simulator (goalStore.ts)

```typescript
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
```

---

## 🎨 Key Design Patterns

### 1. Form Handling (React Hook Form + Zod)
```typescript
const { register, handleSubmit, formState: { errors } } = 
  useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: initialData,
  });
```

### 2. State Management (Zustand)
```typescript
// Access store
const { transactions, addTransaction } = useTransactionStore();

// Computed values
const stats = useTransactionStore((state) => state.calculateStats());
```

### 3. Toast Notifications (Sonner)
```typescript
import { toast } from "sonner";

toast.success("Transaction added successfully");
toast.error("Failed to save transaction");
toast.loading("Importing...");
```

### 4. Animations (Framer Motion)
```typescript
<motion.button
  whileHover={{ scale: 1.02 }}
  whileTap={{ scale: 0.98 }}
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
>
  Click me
</motion.button>
```

---

## 🚀 Integration with Supabase (Future)

Struktur saat ini sudah siap untuk migration ke Supabase:

```typescript
// Replace mockData dengan Supabase client
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(url, key);

// Update store functions
addTransaction: async (transactionData) => {
  const { data, error } = await supabase
    .from("transactions")
    .insert([transactionData])
    .select();
  
  if (error) throw error;
  set((state) => ({
    transactions: [data[0], ...state.transactions],
  }));
},
```

---

## 📱 Mobile Responsive Tips

Semua components menggunakan Tailwind's responsive classes:
```typescript
// Grid yang responsive
className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"

// Padding responsive
className="p-4 sm:p-6 lg:p-8"

// Font size responsive
className="text-sm sm:text-base lg:text-lg"
```

---

## 🌓 Dark Mode Support

Menggunakan Tailwind's dark mode prefix:
```typescript
className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
```

---

## 📊 Performance Tips

1. **Memoization**: Gunakan `useMemo` untuk computed values
2. **Filtering**: Filter pada store level, bukan UI level
3. **Pagination**: Implement untuk large datasets (future)
4. **Lazy Loading**: Import components dynamically jika perlu

---

## ✅ Testing Checklist

- [ ] Create transaction ✓
- [ ] Edit transaction ✓
- [ ] Delete transaction ✓
- [ ] Search transactions ✓
- [ ] Filter by category/date/type ✓
- [ ] Export to CSV ✓
- [ ] Create budget ✓
- [ ] Budget status calculation ✓
- [ ] Create goal ✓
- [ ] Goal simulator ✓
- [ ] Add money to goal ✓
- [ ] Create category ✓
- [ ] Dark mode toggle ✓
- [ ] Mobile responsive ✓
- [ ] Toast notifications ✓

---

## 🔗 Important Files Reference

| File | Purpose |
|------|---------|
| `types/index.ts` | All TypeScript interfaces |
| `store/index.ts` | Store exports |
| `lib/mockData.ts` | Sample data & helper functions |
| `components/transactions/TransactionForm.tsx` | Transaction form with validation |
| `components/budgets/BudgetCard.tsx` | Budget status visualization |
| `components/goals/ProgressCircle.tsx` | Circular progress component |
| `app/(dashboard)/transactions/page.tsx` | Main transactions page |

