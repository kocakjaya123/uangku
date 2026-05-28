"use client";

import { useState, useEffect } from "react";
import { useGoalStore } from "@/store";
import { motion } from "framer-motion";
import { Plus, Target } from "lucide-react";
import { toast } from "sonner";
import { GoalForm } from "@/components/goals";
import { GoalCard } from "@/components/goals";

export default function GoalsPage() {
  const [showForm, setShowForm] = useState(false);
  const { goals, getGoals, getAllGoalProgress } = useGoalStore();

  useEffect(() => {
    getGoals();
  }, []);

  const goalsProgress = getAllGoalProgress();
  const completedGoals = goalsProgress.filter((g) => g.percentage >= 100).length;
  const totalTarget = goals.reduce((sum, g) => sum + g.targetAmount, 0);
  const totalCurrent = goals.reduce((sum, g) => sum + g.currentAmount, 0);
  const overallProgress = totalTarget > 0 ? (totalCurrent / totalTarget) * 100 : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
          Financial Goals
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          Track your savings goals
        </p>
      </motion.div>

      {/* Summary Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
      >
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">
            Total Goals
          </p>
          <p className="text-3xl font-bold text-blue-600">{goals.length}</p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">
            Completed
          </p>
          <p className="text-3xl font-bold text-green-600">{completedGoals}</p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">
            Total Target
          </p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">
            Rp {totalTarget.toLocaleString()}
          </p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
          <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">
            Overall Progress
          </p>
          <p className="text-3xl font-bold text-emerald-600">
            {overallProgress.toFixed(1)}%
          </p>
        </div>
      </motion.div>

      {/* Action Buttons */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setShowForm(!showForm)}
        className="mb-8 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg
          font-medium flex items-center gap-2 transition"
      >
        <Plus size={20} />
        Create New Goal
      </motion.button>

      {/* Form Modal */}
      {showForm && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-8 bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg"
        >
          <GoalForm onClose={() => setShowForm(false)} />
        </motion.div>
      )}

      {/* Goals Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {goals.length > 0 ? (
          goals.map((goal, index) => (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <GoalCard goal={goal} />
            </motion.div>
          ))
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="col-span-full bg-white dark:bg-slate-800 rounded-xl p-12 text-center"
          >
            <Target size={48} className="mx-auto mb-4 text-slate-400" />
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              No goals yet
            </p>
            <button
              onClick={() => setShowForm(true)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg"
            >
              Create your first goal
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
