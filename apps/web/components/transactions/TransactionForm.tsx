"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { useTransactionStore } from "@/store/transactionStore";
import { useCategoryStore } from "@/store/categoryStore";
import { Transaction } from "@/types";
import { useEffect } from "react";

const transactionSchema = z.object({
  type: z.enum(["income", "expense"]),
  category: z.string().min(1, "Category is required"),
  amount: z.number().min(0, "Amount must be positive"),
  description: z.string().min(3, "Description must be at least 3 characters"),
  date: z.string(),
  paymentMethod: z.string().optional(),
  tags: z.string().optional(),
});

type TransactionFormData = z.infer<typeof transactionSchema>;

interface TransactionFormProps {
  onSuccess?: () => void;
  initialData?: Transaction;
  onCancel?: () => void;
  onClose?: () => void;
}

export function TransactionForm({
  onSuccess,
  initialData,
  onCancel,
  onClose,
}: TransactionFormProps) {
  const { addTransaction, updateTransaction } = useTransactionStore();
  const { categories } = useCategoryStore();

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<TransactionFormData>({
    resolver: zodResolver(transactionSchema),
    defaultValues: {
      type: initialData?.type || "expense",
      category: initialData?.category || "",
      amount: initialData?.amount,
      description: initialData?.description || "",
      date: initialData
        ? initialData.date.toISOString().split("T")[0]
        : new Date().toISOString().split("T")[0],
      paymentMethod: initialData?.paymentMethod || "",
    },
  });

  const transactionType = watch("type");
  const filteredCategories = categories.filter(
    (c) => c.type === transactionType || c.type === "both"
  );

  const onSubmit = async (data: TransactionFormData) => {
    const tags = data.tags ? data.tags.split(",").map((t) => t.trim()).filter(Boolean) : [];
    
    if (initialData) {
      updateTransaction(initialData.id, {
        type: data.type,
        category: data.category,
        amount: data.amount,
        description: data.description,
        date: new Date(data.date),
        paymentMethod: data.paymentMethod,
        tags: tags as any,
      });
    } else {
      addTransaction({
        type: data.type,
        category: data.category,
        amount: data.amount,
        description: data.description,
        date: new Date(data.date),
        paymentMethod: data.paymentMethod,
        tags: tags as any,
      } as Omit<Transaction, "id" | "createdAt" | "updatedAt">);
    }

    reset();
    onSuccess?.();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-md"
    >
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
        {initialData ? "Edit Transaction" : "Add New Transaction"}
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Type Selection */}
        <div className="grid grid-cols-2 gap-3">
          {(["expense", "income"] as const).map((type) => (
            <label
              key={type}
              className={`relative flex items-center p-4 rounded-lg border-2 cursor-pointer transition-all ${
                transactionType === type
                  ? type === "expense"
                    ? "border-red-500 bg-red-50 dark:bg-red-900/20"
                    : "border-green-500 bg-green-50 dark:bg-green-900/20"
                  : "border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600"
              }`}
            >
              <input
                type="radio"
                value={type}
                {...register("type")}
                className="sr-only"
              />
              <div className="text-left">
                <span className="text-2xl">
                  {type === "expense" ? "📤" : "📥"}
                </span>
                <p className="font-semibold text-slate-900 dark:text-white capitalize">
                  {type}
                </p>
              </div>
            </label>
          ))}
        </div>

        {/* Amount Input */}
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Amount (Rp) *
          </label>
          <input
            type="number"
            placeholder="0"
            {...register("amount", { valueAsNumber: true })}
            className="w-full px-4 py-3 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-white"
          />
          {errors.amount && (
            <p className="text-red-500 text-sm mt-1">{errors.amount.message}</p>
          )}
        </div>

        {/* Category Select */}
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Category *
          </label>
          <select
            {...register("category")}
            className="w-full px-4 py-3 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-white"
          >
            <option value="">Select category</option>
            {filteredCategories.map((cat) => (
              <option key={cat.id} value={cat.name}>
                {cat.icon} {cat.name}
              </option>
            ))}
          </select>
          {errors.category && (
            <p className="text-red-500 text-sm mt-1">
              {errors.category.message}
            </p>
          )}
        </div>

        {/* Description Input */}
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Description *
          </label>
          <input
            type="text"
            placeholder="What was this transaction for?"
            {...register("description")}
            className="w-full px-4 py-3 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-white"
          />
          {errors.description && (
            <p className="text-red-500 text-sm mt-1">
              {errors.description.message}
            </p>
          )}
        </div>

        {/* Date Input */}
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Date *
          </label>
          <input
            type="date"
            {...register("date")}
            className="w-full px-4 py-3 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-white"
          />
        </div>

        {/* Payment Method */}
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Payment Method
          </label>
          <select
            {...register("paymentMethod")}
            className="w-full px-4 py-3 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-white"
          >
            <option value="">Select method</option>
            <option value="cash">Cash</option>
            <option value="credit_card">Credit Card</option>
            <option value="debit_card">Debit Card</option>
            <option value="bank_transfer">Bank Transfer</option>
            <option value="digital_wallet">Digital Wallet</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Tags */}
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Tags (comma separated)
          </label>
          <input
            type="text"
            placeholder="work, urgent, travel"
            {...register("tags")}
            className="w-full px-4 py-3 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-white"
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-6 border-t border-slate-200 dark:border-slate-700">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              disabled={isSubmitting}
              className="flex-1 px-4 py-3 bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white rounded-lg font-medium hover:bg-slate-200 dark:hover:bg-slate-600 disabled:opacity-50 transition-colors"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 px-4 py-3 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white rounded-lg font-medium disabled:opacity-50 transition-all"
          >
            {isSubmitting
              ? "Saving..."
              : initialData
                ? "Update Transaction"
                : "Add Transaction"}
          </button>
        </div>
      </form>
    </motion.div>
  );
}
