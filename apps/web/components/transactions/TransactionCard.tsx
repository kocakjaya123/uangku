"use client";

import { useTransactionStore } from "@/store/transactionStore";
import { formatCurrency, formatDateShort } from "@/utils/format";
import { getCategoryIcon, getCategoryColor } from "@/lib/mockData";
import { motion } from "framer-motion";
import { Transaction } from "@/types";

interface TransactionCardProps {
  transaction: Transaction;
  onEdit?: (transaction: Transaction) => void;
  onDelete?: (transaction: Transaction) => void;
}

export function TransactionCard({
  transaction,
  onEdit,
  onDelete,
}: TransactionCardProps) {
  const isIncome = transaction.type === "income";
  const categoryIcon = getCategoryIcon(transaction.category);
  const categoryColor = getCategoryColor(transaction.category);

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="bg-white dark:bg-slate-800 rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow"
    >
      <div className="flex items-center justify-between gap-4">
        {/* Category Icon & Info */}
        <div className="flex items-center gap-4 flex-1 min-w-0">
          <div
            className="w-12 h-12 rounded-lg flex items-center justify-center text-xl flex-shrink-0"
            style={{ backgroundColor: `${categoryColor}20` }}
          >
            {categoryIcon}
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-slate-900 dark:text-white truncate">
              {transaction.category}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 truncate">
              {transaction.description}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">
              {formatDateShort(transaction.date)}
            </p>
          </div>
        </div>

        {/* Amount & Actions */}
        <div className="flex flex-col items-end gap-3">
          <p
            className={`text-lg font-bold ${
              isIncome
                ? "text-green-600 dark:text-green-400"
                : "text-slate-900 dark:text-white"
            }`}
          >
            {isIncome ? "+" : "-"}
            {formatCurrency(transaction.amount)}
          </p>

          <div className="flex gap-2">
            {onEdit && (
              <button
                onClick={() => onEdit(transaction)}
                className="px-3 py-1 text-xs font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded transition-colors"
              >
                Edit
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => onDelete(transaction)}
                className="px-3 py-1 text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 rounded transition-colors"
              >
                Delete
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Tags */}
      {transaction.tags && transaction.tags.length > 0 && (
        <div className="flex gap-2 mt-3 flex-wrap">
          {transaction.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 text-xs bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}
    </motion.div>
  );
}
