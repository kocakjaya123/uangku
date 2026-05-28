"use client";

import { Goal } from "@/types";
import { motion } from "framer-motion";
import { Edit2, Trash2, Plus, TrendingUp } from "lucide-react";
import { useGoalStore } from "@/store";
import { toast } from "sonner";
import { useState } from "react";
import { GoalForm } from "./GoalForm";
import { ProgressCircle } from "./ProgressCircle";
import { formatDistanceToNow } from "date-fns";

interface GoalCardProps {
  goal: Goal;
}

export function GoalCard({ goal }: GoalCardProps) {
  const [showEdit, setShowEdit] = useState(false);
  const [showSimulator, setShowSimulator] = useState(false);
  const [monthlyAmount, setMonthlyAmount] = useState(0);
  const {
    deleteGoal,
    getGoalProgress,
    addMoneyToGoal,
    simulateGoal,
  } = useGoalStore();

  const progress = getGoalProgress(goal.id);
  const simulation = showSimulator ? simulateGoal(goal.id, monthlyAmount) : null;

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this goal?")) {
      deleteGoal(goal.id);
      toast.success("Goal deleted");
    }
  };

  const handleAddMoney = () => {
    const amount = prompt("How much do you want to add?", "100000");
    if (amount) {
      addMoneyToGoal(goal.id, parseFloat(amount));
      toast.success("Added to goal!");
    }
  };

  if (showEdit) {
    return (
      <GoalForm
        goal={goal}
        isEdit
        onClose={() => setShowEdit(false)}
      />
    );
  }

  return (
    <motion.div
      whileHover={{ translateY: -4 }}
      className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm hover:shadow-md transition"
    >
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-3xl">{goal.emoji || "🎯"}</span>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
              {goal.name}
            </h3>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {goal.category} • {goal.priority}
          </p>
          {goal.description && (
            <p className="text-sm text-slate-500 dark:text-slate-500 mt-2">
              {goal.description}
            </p>
          )}
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowEdit(true)}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition"
          >
            <Edit2 size={18} className="text-blue-600" />
          </button>
          <button
            onClick={handleDelete}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition"
          >
            <Trash2 size={18} className="text-red-600" />
          </button>
        </div>
      </div>

      {/* Progress Circle */}
      {progress && (
        <div className="flex justify-center mb-6">
          <ProgressCircle progress={progress} />
        </div>
      )}

      {/* Amount Info */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-slate-100 dark:bg-slate-700 rounded-lg p-3">
          <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">
            Current
          </p>
          <p className="font-bold text-slate-900 dark:text-white">
            Rp {goal.currentAmount.toLocaleString()}
          </p>
        </div>
        <div className="bg-slate-100 dark:bg-slate-700 rounded-lg p-3">
          <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">
            Target
          </p>
          <p className="font-bold text-slate-900 dark:text-white">
            Rp {goal.targetAmount.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Timeline */}
      <div className="mb-6 text-sm">
        <p className="text-slate-600 dark:text-slate-400">
          Target: {formatDistanceToNow(goal.targetDate, { addSuffix: true })}
        </p>
        {progress && progress.monthsLeft > 0 && (
          <p className="text-slate-600 dark:text-slate-400">
            ~Rp {progress.monthlyTarget.toLocaleString()} per month
          </p>
        )}
      </div>

      {/* Buttons */}
      <div className="space-y-2">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAddMoney}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded-lg
            font-medium flex items-center justify-center gap-2 transition"
        >
          <Plus size={18} />
          Add Money
        </motion.button>

        <button
          onClick={() => setShowSimulator(!showSimulator)}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg
            font-medium flex items-center justify-center gap-2 transition"
        >
          <TrendingUp size={18} />
          What-If Simulator
        </button>
      </div>

      {/* Simulator */}
      {showSimulator && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800"
        >
          <p className="text-sm font-medium text-slate-900 dark:text-white mb-3">
            Monthly Contribution Calculator
          </p>
          <input
            type="number"
            value={monthlyAmount}
            onChange={(e) => setMonthlyAmount(parseFloat(e.target.value))}
            placeholder="Enter monthly amount"
            className="w-full px-3 py-2 border border-blue-300 dark:border-blue-700 rounded-lg
              bg-white dark:bg-slate-800 text-slate-900 dark:text-white mb-3
              focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {simulation && (
            <div className="text-sm">
              <p className="text-slate-700 dark:text-slate-300 mb-2">
                {simulation.isAchievable ? (
                  <span className="text-green-600 font-medium">✓ Achievable!</span>
                ) : (
                  <span className="text-orange-600 font-medium">⚠ Tight timeline</span>
                )}
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                Timeline: {simulation.monthsNeeded} months
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                Target: {new Date(simulation.completionDate).toLocaleDateString()}
              </p>
            </div>
          )}
        </motion.div>
      )}
    </motion.div>
  );
}
