"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useGoalStore } from "@/store";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { X, Save } from "lucide-react";

const GoalSchema = z.object({
  name: z.string().min(1, "Goal name is required"),
  description: z.string().optional(),
  targetAmount: z.number().min(0, "Target must be greater than 0"),
  category: z.string().min(1, "Category is required"),
  targetDate: z.date(),
  priority: z.enum(["low", "medium", "high"]),
  emoji: z.string().optional(),
});

type GoalFormData = z.infer<typeof GoalSchema>;

interface GoalFormProps {
  onClose?: () => void;
  goal?: any;
  isEdit?: boolean;
}

const goalCategories = [
  "Travel",
  "Technology",
  "Education",
  "Vehicle",
  "House",
  "Investment",
  "Emergency Fund",
  "Other",
];

const emojiOptions = [
  "✈️", "💻", "📚", "🚗", "🏠", "📈", "🛡️",
  "🎓", "💍", "🎮", "📱", "⌚", "💰", "🎁",
];

export function GoalForm({
  onClose,
  goal,
  isEdit = false,
}: GoalFormProps) {
  const { addGoal, updateGoal } = useGoalStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm<GoalFormData>({
    resolver: zodResolver(GoalSchema),
    defaultValues: goal || {
      name: "",
      description: "",
      targetAmount: 0,
      category: "",
      targetDate: new Date(),
      priority: "medium",
      emoji: "🎯",
    },
  });

  const selectedEmoji = watch("emoji");

  const onSubmit = (data: GoalFormData) => {
    try {
      const goalData = {
        name: data.name,
        description: data.description,
        targetAmount: data.targetAmount,
        currentAmount: goal?.currentAmount || 0,
        category: data.category,
        targetDate: data.targetDate,
        priority: data.priority,
        emoji: data.emoji || "🎯",
      };

      if (isEdit && goal?.id) {
        updateGoal(goal.id, goalData);
        toast.success("Goal updated successfully");
      } else {
        addGoal(goalData);
        toast.success("Goal created successfully");
      }

      reset();
      onClose?.();
    } catch (error) {
      toast.error("Failed to save goal");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white dark:bg-slate-900 rounded-xl p-6 space-y-5"
    >
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
          {isEdit ? "Edit Goal" : "Create Goal"}
        </h2>
        {onClose && (
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition"
          >
            <X size={20} />
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Goal Name */}
        <div>
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">
            Goal Name
          </label>
          <input
            type="text"
            {...register("name")}
            className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg
              bg-white dark:bg-slate-800 text-slate-900 dark:text-white
              focus:outline-none focus:ring-2 focus:ring-emerald-500"
            placeholder="e.g., Vacation Fund"
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        {/* Emoji Selection */}
        <div>
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">
            Select Emoji
          </label>
          <div className="grid grid-cols-7 gap-2">
            {emojiOptions.map((emoji) => (
              <button
                key={emoji}
                type="button"
                onClick={() => {
                  register("emoji").onChange?.({
                    target: { value: emoji },
                  } as any);
                }}
                className={`p-2 text-2xl rounded-lg transition ${
                  selectedEmoji === emoji
                    ? "bg-emerald-600 scale-110"
                    : "bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700"
                }`}
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">
            Description (Optional)
          </label>
          <textarea
            {...register("description")}
            className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg
              bg-white dark:bg-slate-800 text-slate-900 dark:text-white
              focus:outline-none focus:ring-2 focus:ring-emerald-500"
            placeholder="What's this goal for?"
            rows={3}
          />
        </div>

        {/* Target Amount */}
        <div>
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">
            Target Amount (Rp)
          </label>
          <input
            type="number"
            step="0.01"
            {...register("targetAmount", { valueAsNumber: true })}
            className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg
              bg-white dark:bg-slate-800 text-slate-900 dark:text-white
              focus:outline-none focus:ring-2 focus:ring-emerald-500"
            placeholder="0.00"
          />
          {errors.targetAmount && (
            <p className="text-red-500 text-sm mt-1">{errors.targetAmount.message}</p>
          )}
        </div>

        {/* Category */}
        <div>
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">
            Category
          </label>
          <select
            {...register("category")}
            className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg
              bg-white dark:bg-slate-800 text-slate-900 dark:text-white
              focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="">Select a category</option>
            {goalCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {errors.category && (
            <p className="text-red-500 text-sm mt-1">{errors.category.message}</p>
          )}
        </div>

        {/* Target Date */}
        <div>
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">
            Target Date
          </label>
          <input
            type="date"
            {...register("targetDate", {
              valueAsDate: true,
            })}
            className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg
              bg-white dark:bg-slate-800 text-slate-900 dark:text-white
              focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        {/* Priority */}
        <div>
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">
            Priority
          </label>
          <div className="grid grid-cols-3 gap-2">
            {["low", "medium", "high"].map((priority) => (
              <button
                key={priority}
                type="button"
                onClick={() => {
                  register("priority").onChange?.({
                    target: { value: priority },
                  } as any);
                }}
                className={`py-2 px-3 rounded-lg font-medium transition ${
                  watch("priority") === priority
                    ? priority === "high"
                      ? "bg-red-500 text-white"
                      : priority === "medium"
                        ? "bg-yellow-500 text-white"
                        : "bg-green-500 text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                }`}
              >
                {priority.charAt(0).toUpperCase() + priority.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-lg
            font-medium flex items-center justify-center gap-2 transition"
        >
          <Save size={18} />
          {isEdit ? "Update Goal" : "Create Goal"}
        </motion.button>
      </form>
    </motion.div>
  );
}
