"use client";

import { motion } from "framer-motion";
import { Target, Plus } from "lucide-react";
import { formatCurrency } from "@/utils/format";

const activeGoals = [
  {
    id: 1,
    name: "Vacation Fund",
    target: 10000000,
    current: 6500000,
    icon: "✈️",
  },
  {
    id: 2,
    name: "New Laptop",
    target: 20000000,
    current: 8200000,
    icon: "💻",
  },
  {
    id: 3,
    name: "Emergency Fund",
    target: 50000000,
    current: 28500000,
    icon: "🛡️",
  },
];

export function ActiveGoals() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-md"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          Active Goals
        </h2>
        <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors text-primary-600 dark:text-primary-400">
          <Plus size={20} />
        </button>
      </div>

      <div className="space-y-4">
        {activeGoals.map((goal) => {
          const progress = (goal.current / goal.target) * 100;

          return (
            <motion.div
              key={goal.id}
              whileHover={{ scale: 1.02 }}
              className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl transition-colors"
            >
              <div className="flex items-start gap-4 mb-3">
                <span className="text-3xl">{goal.icon}</span>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900 dark:text-white">
                    {goal.name}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {formatCurrency(goal.current)} / {formatCurrency(goal.target)}
                  </p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2 bg-slate-200 dark:bg-slate-600 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 1, delay: 0.2 }}
                  className="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full"
                />
              </div>

              {/* Progress Text */}
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                {progress.toFixed(1)}% completed
              </p>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
