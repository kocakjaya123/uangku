"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCategoryStore } from "@/store";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { X, Save } from "lucide-react";

const CategorySchema = z.object({
  name: z.string().min(1, "Category name is required"),
  type: z.enum(["income", "expense", "both"]),
  icon: z.string().min(1, "Icon is required"),
  color: z.string().min(1, "Color is required"),
  description: z.string().optional(),
});

type CategoryFormData = z.infer<typeof CategorySchema>;

interface CategoryFormProps {
  onClose?: () => void;
  category?: any;
  isEdit?: boolean;
}

const commonIcons = [
  "🍽️", "🚗", "🎬", "💡", "🛍️", "⚕️", "📚", "💰",
  "🎁", "📈", "📌", "🏠", "✈️", "💻", "📱", "⌚",
];

const colors = [
  "#f59e0b", "#3b82f6", "#ec4899", "#8b5cf6", "#06b6d4",
  "#ef4444", "#6366f1", "#10b981", "#14b8a6", "#f97316",
  "#6b7280", "#14b8a6", "#f59e0b", "#3b82f6", "#ec4899",
];

export function CategoryForm({
  onClose,
  category,
  isEdit = false,
}: CategoryFormProps) {
  const { addCategory, updateCategory } = useCategoryStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm<CategoryFormData>({
    resolver: zodResolver(CategorySchema),
    defaultValues: category || {
      name: "",
      type: "expense",
      icon: "📌",
      color: "#3b82f6",
      description: "",
    },
  });

  const selectedIcon = watch("icon");
  const selectedColor = watch("color");

  const onSubmit = (data: CategoryFormData) => {
    try {
      if (isEdit && category?.id) {
        updateCategory(category.id, data);
        toast.success("Category updated successfully");
      } else {
        addCategory(data);
        toast.success("Category created successfully");
      }

      reset();
      onClose?.();
    } catch (error) {
      toast.error("Failed to save category");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white dark:bg-slate-900 rounded-xl p-6 space-y-5 max-h-[80vh] overflow-y-auto"
    >
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
          {isEdit ? "Edit Category" : "Create Category"}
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
        {/* Category Name */}
        <div>
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">
            Category Name
          </label>
          <input
            type="text"
            {...register("name")}
            className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg
              bg-white dark:bg-slate-800 text-slate-900 dark:text-white
              focus:outline-none focus:ring-2 focus:ring-emerald-500"
            placeholder="e.g., Groceries"
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        {/* Type */}
        <div>
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">
            Type
          </label>
          <div className="grid grid-cols-3 gap-2">
            {["income", "expense", "both"].map((type) => (
              <label
                key={type}
                className={`px-4 py-2 rounded-lg font-medium cursor-pointer transition ${
                  watch("type") === type
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                }`}
              >
                <input
                  type="radio"
                  value={type}
                  {...register("type")}
                  className="sr-only"
                />
                {type === "income" ? "Income" : type === "expense" ? "Expense" : "Both"}
              </label>
            ))}
          </div>
        </div>

        {/* Icon Selection */}
        <div>
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">
            Select Icon
          </label>
          <div className="grid grid-cols-8 gap-2">
            {commonIcons.map((icon) => (
              <button
                key={icon}
                type="button"
                onClick={() => {
                  register("icon").onChange?.({
                    target: { value: icon },
                  } as any);
                }}
                className={`p-2 text-2xl rounded-lg transition ${
                  selectedIcon === icon
                    ? "bg-emerald-600 scale-110"
                    : "bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700"
                }`}
              >
                {icon}
              </button>
            ))}
          </div>
        </div>

        {/* Color Selection */}
        <div>
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">
            Select Color
          </label>
          <div className="grid grid-cols-5 gap-3">
            {colors.map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => {
                  register("color").onChange?.({
                    target: { value: color },
                  } as any);
                }}
                className={`h-10 rounded-lg transition ${
                  selectedColor === color ? "ring-2 ring-offset-2 ring-slate-900" : ""
                }`}
                style={{ backgroundColor: color }}
              />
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
            placeholder="What's this category for?"
            rows={3}
          />
        </div>

        {/* Preview */}
        <div className="bg-slate-100 dark:bg-slate-800 rounded-lg p-4 text-center">
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">Preview</p>
          <div
            className="inline-block px-4 py-2 rounded-lg text-white"
            style={{ backgroundColor: selectedColor }}
          >
            <span className="text-2xl mr-2">{selectedIcon}</span>
            <span className="font-medium">{watch("name") || "Category Name"}</span>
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
          {isEdit ? "Update Category" : "Create Category"}
        </motion.button>
      </form>
    </motion.div>
  );
}
