"use client";

import { motion } from "framer-motion";
import { Lightbulb, Zap, Award, AlertCircle } from "lucide-react";

const insights = [
  {
    id: 1,
    type: "tip",
    title: "Budget Optimization",
    description:
      "You spent 12% more on Food & Dining this month. Consider setting a limit.",
    icon: Lightbulb,
  },
  {
    id: 2,
    type: "achievement",
    title: "Great Saving!",
    description: "You saved ₽1.5M more than last month. Keep it up! 🎉",
    icon: Award,
  },
  {
    id: 3,
    type: "prediction",
    title: "Upcoming Expense",
    description:
      "Your utility bill will be due in 5 days. Budget estimate: ₽500K",
    icon: Zap,
  },
  {
    id: 4,
    type: "warning",
    title: "Overspending Alert",
    description: "Entertainment budget is 85% consumed. Only ₽500K left.",
    icon: AlertCircle,
  },
];

export function AIInsightCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-md mb-6"
    >
      <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
        AI Insights Today
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {insights.map((insight) => {
          const Icon = insight.icon;
          const bgColor =
            insight.type === "warning"
              ? "bg-red-50 dark:bg-red-900/20"
              : insight.type === "achievement"
                ? "bg-green-50 dark:bg-green-900/20"
                : insight.type === "prediction"
                  ? "bg-blue-50 dark:bg-blue-900/20"
                  : "bg-yellow-50 dark:bg-yellow-900/20";

          const iconColor =
            insight.type === "warning"
              ? "text-red-600 dark:text-red-400"
              : insight.type === "achievement"
                ? "text-green-600 dark:text-green-400"
                : insight.type === "prediction"
                  ? "text-blue-600 dark:text-blue-400"
                  : "text-yellow-600 dark:text-yellow-400";

          return (
            <motion.div
              key={insight.id}
              whileHover={{ scale: 1.02 }}
              className={`${bgColor} rounded-xl p-4 transition-colors`}
            >
              <div className="flex gap-3">
                <div className={`flex-shrink-0 ${iconColor}`}>
                  <Icon size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-1">
                    {insight.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    {insight.description}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
