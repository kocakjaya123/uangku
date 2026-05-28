"use client";

import { useFinanceStore } from "@/store";
import { formatCurrency } from "@/utils/format";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";
import { LineChart, Line, ResponsiveContainer } from "recharts";

export function StatCards() {
  const { balance } = useFinanceStore();

  const sparkData = [
    { value: 20 },
    { value: 35 },
    { value: 25 },
    { value: 40 },
    { value: 30 },
    { value: 45 },
  ];

  const StatCard = ({
    title,
    amount,
    type,
    percentage,
  }: {
    title: string;
    amount: number;
    type: "income" | "expense";
    percentage: number;
  }) => (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1">
            {title}
          </p>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
            {formatCurrency(amount)}
          </h3>
        </div>
        <div
          className={`p-3 rounded-lg ${
            type === "income"
              ? "bg-green-100 dark:bg-green-900"
              : "bg-red-100 dark:bg-red-900"
          }`}
        >
          {type === "income" ? (
            <TrendingUp
              size={24}
              className="text-green-600 dark:text-green-400"
            />
          ) : (
            <TrendingDown
              size={24}
              className="text-red-600 dark:text-red-400"
            />
          )}
        </div>
      </div>

      {/* Sparkline */}
      <div className="h-12 -mx-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={sparkData}>
            <Line
              type="monotone"
              dataKey="value"
              stroke={type === "income" ? "#10b981" : "#ef4444"}
              strokeWidth={2}
              dot={false}
              isAnimationActive={true}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Percentage */}
      <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
        <p
          className={`text-sm font-medium ${
            type === "income"
              ? "text-green-600 dark:text-green-400"
              : "text-red-600 dark:text-red-400"
          }`}
        >
          {type === "income" ? "↑" : "↓"} {percentage}% from last month
        </p>
      </div>
    </motion.div>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
      <StatCard title="Total Income" amount={balance.income} type="income" percentage={12} />
      <StatCard title="Total Expense" amount={balance.expense} type="expense" percentage={8} />
    </div>
  );
}
