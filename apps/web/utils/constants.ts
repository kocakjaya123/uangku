export const TRANSACTION_CATEGORIES = [
  { name: "Food & Dining", color: "#f59e0b", icon: "🍽️" },
  { name: "Transport", color: "#3b82f6", icon: "🚗" },
  { name: "Entertainment", color: "#ec4899", icon: "🎬" },
  { name: "Utilities", color: "#8b5cf6", icon: "💡" },
  { name: "Shopping", color: "#06b6d4", icon: "🛍️" },
  { name: "Health", color: "#ef4444", icon: "⚕️" },
  { name: "Education", color: "#6366f1", icon: "📚" },
  { name: "Salary", color: "#10b981", icon: "💰" },
  { name: "Bonus", color: "#14b8a6", icon: "🎁" },
  { name: "Investment", color: "#f97316", icon: "📈" },
  { name: "Other", color: "#6b7280", icon: "📌" },
];

export const getCategoryColor = (category: string): string => {
  const cat = TRANSACTION_CATEGORIES.find((c) => c.name === category);
  return cat?.color || "#6b7280";
};

export const getCategoryIcon = (category: string): string => {
  const cat = TRANSACTION_CATEGORIES.find((c) => c.name === category);
  return cat?.icon || "📌";
};
