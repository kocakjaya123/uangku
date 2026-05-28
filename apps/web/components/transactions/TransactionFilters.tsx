"use client";

import { useTransactionStore } from "@/store/transactionStore";
import { useCategoryStore } from "@/store/categoryStore";
import { motion } from "framer-motion";
import { Filter, X } from "lucide-react";
import { useState } from "react";

interface TransactionFiltersProps {
  onClose?: () => void;
}

export function TransactionFilters({ onClose }: TransactionFiltersProps) {
  const { filters, setFilters, resetFilters, applyFilters } =
    useTransactionStore();
  const { categories } = useCategoryStore();

  const [isExpanded, setIsExpanded] = useState(false);

  const handleFilterChange = (key: string, value: any) => {
    setFilters({
      ...filters,
      [key]: value,
    });
  };

  const handleApply = () => {
    applyFilters();
    onClose?.();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-md"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Filter size={20} className="text-primary-600" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Filters
          </h3>
        </div>
        <button
          onClick={resetFilters}
          className="text-sm text-primary-600 dark:text-primary-400 hover:underline"
        >
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Type Filter */}
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Type
          </label>
          <select
            value={filters.type || ""}
            onChange={(e) =>
              handleFilterChange(
                "type",
                e.target.value || undefined
              )
            }
            className="w-full px-4 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-white"
          >
            <option value="">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>

        {/* Category Filter */}
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Category
          </label>
          <select
            value={filters.category || ""}
            onChange={(e) =>
              handleFilterChange(
                "category",
                e.target.value || undefined
              )
            }
            className="w-full px-4 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-white"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.name}>
                {cat.icon} {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* Start Date */}
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Start Date
          </label>
          <input
            type="date"
            value={
              filters.startDate
                ? filters.startDate.toISOString().split("T")[0]
                : ""
            }
            onChange={(e) =>
              handleFilterChange(
                "startDate",
                e.target.value ? new Date(e.target.value) : undefined
              )
            }
            className="w-full px-4 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-white"
          />
        </div>

        {/* End Date */}
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            End Date
          </label>
          <input
            type="date"
            value={
              filters.endDate
                ? filters.endDate.toISOString().split("T")[0]
                : ""
            }
            onChange={(e) =>
              handleFilterChange(
                "endDate",
                e.target.value ? new Date(e.target.value) : undefined
              )
            }
            className="w-full px-4 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-white"
          />
        </div>

        {/* Min Amount */}
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Min Amount
          </label>
          <input
            type="number"
            placeholder="0"
            value={filters.minAmount || ""}
            onChange={(e) =>
              handleFilterChange(
                "minAmount",
                e.target.value ? parseFloat(e.target.value) : undefined
              )
            }
            className="w-full px-4 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-white"
          />
        </div>

        {/* Max Amount */}
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Max Amount
          </label>
          <input
            type="number"
            placeholder="0"
            value={filters.maxAmount || ""}
            onChange={(e) =>
              handleFilterChange(
                "maxAmount",
                e.target.value ? parseFloat(e.target.value) : undefined
              )
            }
            className="w-full px-4 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-white"
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
        {onClose && (
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white rounded-lg font-medium hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
          >
            Cancel
          </button>
        )}
        <button
          onClick={handleApply}
          className="flex-1 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-colors"
        >
          Apply Filters
        </button>
      </div>
    </motion.div>
  );
}
