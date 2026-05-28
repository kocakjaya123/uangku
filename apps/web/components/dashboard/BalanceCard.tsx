"use client";

import { useFinanceStore } from "@/store";
import { formatCurrency } from "@/utils/format";
import { motion } from "framer-motion";
import { Eye, EyeOff, TrendingUp, TrendingDown } from "lucide-react";
import { useState } from "react";

export function BalanceCard() {
  const { balance } = useFinanceStore();
  const [showBalance, setShowBalance] = useState(true);

  const incomePercent = Math.round(
    (balance.income / (balance.income + balance.expense)) * 100
  );
  const expensePercent = 100 - incomePercent;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-br from-primary-600 to-primary-700 dark:from-primary-700 dark:to-primary-800 rounded-3xl p-8 text-white shadow-xl mb-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-12">
        <div>
          <p className="text-primary-100 text-sm font-medium mb-2">
            Total Balance
          </p>
          <div className="flex items-baseline gap-3">
            <h1 className="text-4xl md:text-5xl font-bold">
              {showBalance ? formatCurrency(balance.total) : "●●●●●●●●"}
            </h1>
            <button
              onClick={() => setShowBalance(!showBalance)}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              {showBalance ? <Eye size={20} /> : <EyeOff size={20} />}
            </button>
          </div>
        </div>
        <div className="text-right">
          <p className="text-primary-100 text-sm">Account Status</p>
          <p className="text-lg font-semibold">Active ✓</p>
        </div>
      </div>

      {/* Income/Expense Bar */}
      <div className="mb-8">
        <div className="flex justify-between mb-3">
          <div>
            <p className="text-primary-100 text-xs font-medium">Income</p>
            <p className="text-2xl font-bold">{formatCurrency(balance.income)}</p>
          </div>
          <div className="text-right">
            <p className="text-primary-100 text-xs font-medium">Expense</p>
            <p className="text-2xl font-bold">{formatCurrency(balance.expense)}</p>
          </div>
        </div>
        <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
          <div
            className="h-full bg-white rounded-full"
            style={{ width: `${incomePercent}%` }}
          />
        </div>
      </div>

      {/* Card Details */}
      <div className="border-t border-white/20 pt-6 flex justify-between items-center">
        <div>
          <p className="text-primary-100 text-xs mb-1">Card Number</p>
          <p className="font-mono text-lg font-semibold">•••• •••• •••• 4829</p>
        </div>
        <div className="text-right">
          <p className="text-primary-100 text-xs mb-1">Valid Thru</p>
          <p className="font-mono text-lg font-semibold">12/26</p>
        </div>
      </div>
    </motion.div>
  );
}
