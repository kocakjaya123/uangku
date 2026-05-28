"use client";

import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const CashFlowData = [
  { month: "Nov", income: 4000000, expense: 2400000 },
  { month: "Des", income: 3000000, expense: 1398000 },
  { month: "Jan", income: 2000000, expense: 9800000 },
  { month: "Feb", income: 2780000, expense: 3908000 },
  { month: "Mar", income: 1890000, expense: 4800000 },
  { month: "Apr", income: 2390000, expense: 3800000 },
];

export function CashFlowChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-md mb-6"
    >
      <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
        Cash Flow Forecast
      </h2>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
        Income vs Expense for the next 6 months
      </p>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={CashFlowData}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(0,0,0,0.1)"
              className="dark:stroke-slate-700"
            />
            <XAxis
              dataKey="month"
              stroke="rgba(0,0,0,0.5)"
              className="dark:stroke-slate-400"
            />
            <YAxis
              stroke="rgba(0,0,0,0.5)"
              className="dark:stroke-slate-400"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1e293b",
                border: "1px solid #475569",
                borderRadius: "8px",
              }}
              labelStyle={{ color: "#f1f5f9" }}
            />
            <Legend />
            <Bar dataKey="income" fill="#16a34a" radius={[8, 8, 0, 0]} />
            <Bar dataKey="expense" fill="#dc2626" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
