"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useBudgetStore } from "@/store";
import { useCategoryStore } from "@/store";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { X, Save } from "lucide-react";

const BudgetSchema = z.object({
  categoryId: z.string().min(1, "Category is required"),
  budgetAmount: z.number().min(0, "Budget must be greater than 0"),
  period: z.enum(["weekly", "monthly", "yearly"]),
  startDate: z.date(),
  endDate: z.date(),
});

type BudgetFormData = z.infer<typeof BudgetSchema>;

interface BudgetFormProps {
  onClose?: () => void;
  budget?: any;
  isEdit?: boolean;
}

export function BudgetForm({
  onClose,
  budget,
  isEdit = false,
}: BudgetFormProps) {
  const { addBudget, updateBudget } = useBudgetStore();
  const { categories } = useCategoryStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<BudgetFormData>({
    resolver: zodResolver(BudgetSchema),
    defaultValues: budget || {
      categoryId: "",
      budgetAmount: 0,
      period: "monthly",
      startDate: new Date(),
      endDate: new Date(),
    },
  });

  const onSubmit = (data: BudgetFormData) => {
    try {
      const selectedCategory = categories.find((c) => c.id === data.categoryId);

      const budgetData = {
        categoryId: data.categoryId,
        categoryName: selectedCategory?.name || "",
        budgetAmount: data.budgetAmount,
        period: data.period,
        startDate: data.startDate,
        endDate: data.endDate,
        currentSpent: budget?.currentSpent || 0,
      };

      if (isEdit && budget?.id) {
        updateBudget(budget.id, budgetData);
        toast.success("Budget updated successfully");
      } else {
        addBudget(budgetData);
        toast.success("Budget created successfully");
      }

      reset();
      onClose?.();
    } catch (error) {
      toast.error("Failed to save budget");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white dark:bg-slate-900 rounded-xl p-6 space-y-5"
    >
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
          {isEdit ? "Edit Budget" : "Create Budget"}
        </h2>
        {onClose && (
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition"
          >
            <X size={20} />
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Category */}
        <div>
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">
            Category
          </label>
          <select
            {...register("categoryId")}
            className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg
              bg-white dark:bg-slate-800 text-slate-900 dark:text-white
              focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="">Select a category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.icon} {cat.name}
              </option>
            ))}
          </select>
          {errors.categoryId && (
            <p className="text-red-500 text-sm mt-1">{errors.categoryId.message}</p>
          )}
        </div>

        {/* Budget Amount */}
        <div>
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">
            Budget Amount (Rp)
          </label>
          <input
            type="number"
            step="0.01"
            {...register("budgetAmount", { valueAsNumber: true })}
            className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg
              bg-white dark:bg-slate-800 text-slate-900 dark:text-white
              focus:outline-none focus:ring-2 focus:ring-emerald-500"
            placeholder="0.00"
          />
          {errors.budgetAmount && (
            <p className="text-red-500 text-sm mt-1">{errors.budgetAmount.message}</p>
          )}
        </div>

        {/* Period */}
        <div>
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">
            Period
          </label>
          <select
            {...register("period")}
            className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg
              bg-white dark:bg-slate-800 text-slate-900 dark:text-white
              focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
            <option value="yearly">Yearly</option>
          </select>
        </div>

        {/* Start Date */}
        <div>
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">
            Start Date
          </label>
          <input
            type="date"
            {...register("startDate", {
              valueAsDate: true,
            })}
            className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg
              bg-white dark:bg-slate-800 text-slate-900 dark:text-white
              focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        {/* End Date */}
        <div>
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">
            End Date
          </label>
          <input
            type="date"
            {...register("endDate", {
              valueAsDate: true,
            })}
            className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg
              bg-white dark:bg-slate-800 text-slate-900 dark:text-white
              focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        {/* Submit Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-lg
            font-medium flex items-center justify-center gap-2 transition"
        >
          <Save size={18} />
          {isEdit ? "Update Budget" : "Create Budget"}
        </motion.button>
      </form>
    </motion.div>
  );
}
