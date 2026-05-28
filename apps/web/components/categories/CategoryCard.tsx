"use client";

import { Category } from "@/types";
import { motion } from "framer-motion";
import { Edit2, Trash2 } from "lucide-react";
import { useCategoryStore } from "@/store";
import { toast } from "sonner";
import { useState } from "react";
import { CategoryForm } from "./CategoryForm";

interface CategoryCardProps {
  category: Category;
}

export function CategoryCard({ category }: CategoryCardProps) {
  const [showEdit, setShowEdit] = useState(false);
  const { deleteCategory } = useCategoryStore();

  const handleDelete = () => {
    if (category.isDefault) {
      toast.error("Cannot delete default categories");
      return;
    }

    if (confirm("Are you sure you want to delete this category?")) {
      deleteCategory(category.id);
      toast.success("Category deleted");
    }
  };

  if (showEdit) {
    return (
      <CategoryForm
        category={category}
        isEdit
        onClose={() => setShowEdit(false)}
      />
    );
  }

  return (
    <motion.div
      whileHover={{ translateY: -4 }}
      className="rounded-xl p-6 shadow-sm hover:shadow-md transition"
      style={{ backgroundColor: `${category.color}20`, borderLeft: `4px solid ${category.color}` }}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <span className="text-4xl">{category.icon}</span>
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
              {category.name}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {category.type === "both" ? "Income & Expense" : category.type}
            </p>
          </div>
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
            disabled={category.isDefault}
            className={`p-2 rounded-lg transition ${
              category.isDefault
                ? "opacity-50 cursor-not-allowed"
                : "hover:bg-slate-100 dark:hover:bg-slate-700"
            }`}
          >
            <Trash2
              size={18}
              className={category.isDefault ? "text-slate-400" : "text-red-600"}
            />
          </button>
        </div>
      </div>

      {category.description && (
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
          {category.description}
        </p>
      )}

      {category.isDefault && (
        <div className="inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-medium rounded-full">
          Default Category
        </div>
      )}
    </motion.div>
  );
}
