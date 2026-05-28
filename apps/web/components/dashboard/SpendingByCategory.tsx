"use client";

import { motion } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

const spendingData = [
  { name: "Food & Dining", value: 850000, color: "#f59e0b" },
  { name: "Transport", value: 420000, color: "#3b82f6" },
  { name: "Entertainment", value: 380000, color: "#ec4899" },
  { name: "Utilities", value: 450000, color: "#8b5cf6" },
  { name: "Shopping", value: 280000, color: "#06b6d4" },
  { name: "Other", value: 220000, color: "#6b7280" },
];

export function SpendingByCategory() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-md"
    >
      <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
        Spending by Category
      </h2>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={spendingData}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
              animationBegin={0}
              animationDuration={800}
            >
              {spendingData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value: any) => `₽${value.toLocaleString("id-ID")}`}
              contentStyle={{
                backgroundColor: "#1e293b",
                border: "1px solid #475569",
                borderRadius: "8px",
                color: "#f1f5f9",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="grid grid-cols-2 gap-3 mt-6">
        {spendingData.map((item) => (
          <div key={item.name} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-sm text-slate-600 dark:text-slate-300">
              {item.name}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
