"use client";

import { BudgetStatus } from "@/types";
import { motion } from "framer-motion";
import { AlertCircle, Trash2, Edit2 } from "lucide-react";
import { useBudgetStore } from "@/store";
import { toast } from "sonner";
import { useState } from "react";
import { BudgetForm } from "./BudgetForm";

interface BudgetCardProps {
  budget: BudgetStatus;
}

export function BudgetCard({ budget }: BudgetCardProps) {
  const [showEdit, setShowEdit] = useState(false);
  const { deleteBudget, getBudgetById } = useBudgetStore();
  const fullBudget = getBudgetById(budget.id);

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this budget?")) {
      deleteBudget(budget.id);
      toast.success("Budget deleted");
    }
  };

  const statusColor =
    budget.status === "overspent"
      ? "bg-red-500"
      : budget.status === "warning"
        ? "bg-yellow-500"
        : "bg-green-500";

  const statusText =
    budget.status === "overspent"
      ? "Overspent"
      : budget.status === "warning"
        ? "Warning"
        : "On Track";

  return (
    <>
      {showEdit && fullBudget ? (
        <BudgetForm
          budget={fullBudget}
          isEdit
          onClose={() => setShowEdit(false)}
        />
      ) : (
        <motion.div
          whileHover={{ translateY: -4 }}
          className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm hover:shadow-md transition"
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                {budget.categoryName}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Budget: Rp {budget.budget.toLocaleString()}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setShowEdit(true)}
                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition"
              >
                <Edit2 size={18} className="text-blue-600" />
              </button>
              <button
                onClick={handleDelete}
                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition"
              >
                <Trash2 size={18} className="text-red-600" />
              </button>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-4">
            <div className="bg-slate-100 dark:bg-slate-700 rounded-full h-3 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(budget.percentage, 100)}%` }}
                transition={{ duration: 0.5 }}
                className={`h-full ${statusColor}`}
              />
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            <div>
              <p className="text-xs text-slate-600 dark:text-slate-400">Spent</p>
              <p className="font-semibold text-slate-900 dark:text-white">
                Rp {budget.spent.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Remaining
              </p>
              <p
                className={`font-semibold ${
                  budget.remaining < 0
                    ? "text-red-600"
                    : "text-green-600"
                }`}
              >
                Rp {budget.remaining.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Progress
              </p>
              <p className="font-semibold text-slate-900 dark:text-white">
                {budget.percentage.toFixed(1)}%
              </p>
            </div>
          </div>

          {/* Status Badge */}
          <div className={`flex items-center gap-2 py-2 px-3 rounded-lg ${
            budget.status === "overspent"
              ? "bg-red-100 dark:bg-red-900/20"
              : budget.status === "warning"
                ? "bg-yellow-100 dark:bg-yellow-900/20"
                : "bg-green-100 dark:bg-green-900/20"
          }`}>
            <AlertCircle size={16} className={
              budget.status === "overspent"
                ? "text-red-600"
                : budget.status === "warning"
                  ? "text-yellow-600"
                  : "text-green-600"
            } />
            <span className={`text-sm font-medium ${
              budget.status === "overspent"
                ? "text-red-600"
                : budget.status === "warning"
                  ? "text-yellow-600"
                  : "text-green-600"
            }`}>
              {statusText}
            </span>
          </div>
        </motion.div>
      )}
    </>
  );
}
