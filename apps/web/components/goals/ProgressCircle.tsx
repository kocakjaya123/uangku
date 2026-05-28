"use client";

import { GoalProgress } from "@/types";
import { motion } from "framer-motion";

interface ProgressCircleProps {
  progress: GoalProgress;
  size?: number;
}

export function ProgressCircle({ progress, size = 150 }: ProgressCircleProps) {
  const circumference = 2 * Math.PI * (size / 2 - 10);
  const offset = circumference - (progress.percentage / 100) * circumference;

  const getColor = () => {
    if (progress.percentage >= 100) return "text-green-600";
    if (progress.percentage >= 75) return "text-emerald-600";
    if (progress.percentage >= 50) return "text-blue-600";
    if (progress.percentage >= 25) return "text-yellow-600";
    return "text-slate-600";
  };

  return (
    <div className="relative inline-flex items-center justify-center">
      {/* SVG Circle */}
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background Circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={size / 2 - 10}
          fill="none"
          stroke="currentColor"
          strokeWidth="8"
          className="text-slate-200 dark:text-slate-700"
        />
        {/* Progress Circle */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={size / 2 - 10}
          fill="none"
          stroke="currentColor"
          strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className={`transition-all duration-500 ${getColor()}`}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
        />
      </svg>

      {/* Center Text */}
      <div className="absolute text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-2xl font-bold text-slate-900 dark:text-white"
        >
          {progress.percentage.toFixed(0)}%
        </motion.div>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
          of Rp {progress.targetAmount.toLocaleString()}
        </p>
      </div>
    </div>
  );
}
