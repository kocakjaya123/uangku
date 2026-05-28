"use client";

import { useState, useEffect } from "react";
import { useBudgetStore } from "@/store";
import { motion } from "framer-motion";
import { Plus, TrendingDown, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { BudgetForm } from "@/components/budgets";
import { BudgetCard } from "@/components/budgets";

export default function BudgetsPage() {
  const [showForm, setShowForm] = useState(false);
  const { budgets, budgetStatus, getBudgets, calculateStatus } = useBudgetStore();

  useEffect(() => {
    getBudgets();
  }, []);

  const onTrackBudgets = budgetStatus.filter((b) => b.status === "on-track").length;
  const warningBudgets = budgetStatus.filter((b) => b.status === "warning").length;
  const overspentBudgets = budgetStatus.filter((b) => b.status === "overspent").length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
          Budgets
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          Set and manage your budget limits
        </p>
      </motion.div>

      {/* Summary Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8"
      >
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border-l-4 border-green-500">
          <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">
            On Track
          </p>
          <p className="text-3xl font-bold text-green-600">{onTrackBudgets}</p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border-l-4 border-yellow-500">
          <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">
            Warning
          </p>
          <p className="text-3xl font-bold text-yellow-600">{warningBudgets}</p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border-l-4 border-red-500">
          <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">
            Overspent
          </p>
          <p className="text-3xl font-bold text-red-600">{overspentBudgets}</p>
        </div>
      </motion.div>

      {/* Action Buttons */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setShowForm(!showForm)}
        className="mb-8 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg
          font-medium flex items-center gap-2 transition"
      >
        <Plus size={20} />
        Create New Budget
      </motion.button>

      {/* Form Modal */}
      {showForm && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-8 bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg"
        >
          <BudgetForm onClose={() => setShowForm(false)} />
        </motion.div>
      )}

      {/* Budgets Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {budgetStatus.length > 0 ? (
          budgetStatus.map((budget, index) => (
            <motion.div
              key={budget.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <BudgetCard budget={budget} />
            </motion.div>
          ))
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="col-span-full bg-white dark:bg-slate-800 rounded-xl p-12 text-center"
          >
            <TrendingDown size={48} className="mx-auto mb-4 text-slate-400" />
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              No budgets yet
            </p>
            <button
              onClick={() => setShowForm(true)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg"
            >
              Create your first budget
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
