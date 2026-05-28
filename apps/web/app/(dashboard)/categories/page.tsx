"use client";

import { useState, useEffect } from "react";
import { useCategoryStore } from "@/store";
import { motion } from "framer-motion";
import { Plus, Tags } from "lucide-react";
import { toast } from "sonner";
import { CategoryForm } from "@/components/categories";
import { CategoryCard } from "@/components/categories";

export default function CategoriesPage() {
  const [showForm, setShowForm] = useState(false);
  const [filterType, setFilterType] = useState<"income" | "expense" | "both">("both");
  const { categories, getCategories } = useCategoryStore();

  useEffect(() => {
    getCategories();
  }, []);

  const filteredCategories =
    filterType === "both"
      ? categories
      : categories.filter((c) => c.type === filterType || c.type === "both");

  const expenseCount = categories.filter(
    (c) => c.type === "expense" || c.type === "both"
  ).length;
  const incomeCount = categories.filter(
    (c) => c.type === "income" || c.type === "both"
  ).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
          Categories
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          Manage your transaction categories
        </p>
      </motion.div>

      {/* Summary Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8"
      >
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">
            Total Categories
          </p>
          <p className="text-3xl font-bold text-blue-600">{categories.length}</p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">
            Expense Categories
          </p>
          <p className="text-3xl font-bold text-red-600">{expenseCount}</p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">
            Income Categories
          </p>
          <p className="text-3xl font-bold text-green-600">{incomeCount}</p>
        </div>
      </motion.div>

      {/* Filters and Actions */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowForm(!showForm)}
          className="flex-1 sm:flex-none bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg
            font-medium flex items-center justify-center gap-2 transition"
        >
          <Plus size={20} />
          Add Category
        </motion.button>

        <div className="flex gap-2">
          {(["income", "expense", "both"] as const).map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                filterType === type
                  ? "bg-emerald-600 text-white"
                  : "bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
              }`}
            >
              {type === "income" ? "Income" : type === "expense" ? "Expense" : "All"}
            </button>
          ))}
        </div>
      </div>

      {/* Form Modal */}
      {showForm && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-8 bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg"
        >
          <CategoryForm onClose={() => setShowForm(false)} />
        </motion.div>
      )}

      {/* Categories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCategories.length > 0 ? (
          filteredCategories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <CategoryCard category={category} />
            </motion.div>
          ))
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="col-span-full bg-white dark:bg-slate-800 rounded-xl p-12 text-center"
          >
            <Tags size={48} className="mx-auto mb-4 text-slate-400" />
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              No categories found
            </p>
            <button
              onClick={() => setShowForm(true)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg"
            >
              Create a new category
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
