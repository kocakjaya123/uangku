"use client";

import { useFinanceStore } from "@/store";
import { formatCurrency, formatDateShort } from "@/utils/format";
import { getCategoryIcon, getCategoryColor } from "@/utils/constants";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

export function RecentTransactions() {
  const { transactions } = useFinanceStore();
  const recent = transactions.slice(0, 5);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-md"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          Recent Transactions
        </h2>
        <button className="text-primary-600 dark:text-primary-400 font-medium hover:underline flex items-center gap-1">
          View All
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="space-y-3">
        {recent.map((transaction) => (
          <motion.div
            key={transaction.id}
            whileHover={{ x: 4 }}
            className="flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-lg transition-colors"
          >
            {/* Left Section - Icon & Description */}
            <div className="flex items-center gap-4 flex-1">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-xl"
                style={{
                  backgroundColor: getCategoryColor(transaction.category) + "20",
                }}
              >
                {getCategoryIcon(transaction.category)}
              </div>
              <div className="flex-1">
                <p className="font-medium text-slate-900 dark:text-white">
                  {transaction.category}
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {transaction.description}
                </p>
              </div>
            </div>

            {/* Right Section - Amount & Date */}
            <div className="text-right">
              <p
                className={`font-bold text-lg ${
                  transaction.type === "income"
                    ? "text-green-600 dark:text-green-400"
                    : "text-slate-900 dark:text-white"
                }`}
              >
                {transaction.type === "income" ? "+" : "-"}
                {formatCurrency(transaction.amount)}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {formatDateShort(transaction.date)}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
