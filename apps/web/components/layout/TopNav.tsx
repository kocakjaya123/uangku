"use client";

import { useFinanceStore } from "@/store";
import { formatCurrency } from "@/utils/format";
import { Bell, Plus, Search, Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";

export function TopNav() {
  const { balance, setAddTransactionOpen } = useFinanceStore();
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setIsDark(isDark);
  }, []);

  const toggleDarkMode = () => {
    document.documentElement.classList.toggle("dark");
    setIsDark(!isDark);
  };

  return (
    <header className="h-20 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-6 md:px-8">
      {/* Left Section - Search & Balance */}
      <div className="flex items-center gap-6 flex-1">
        {/* Search Bar - Hidden on mobile */}
        <div className="hidden md:flex items-center bg-slate-100 dark:bg-slate-800 rounded-lg px-4 py-2 flex-1 max-w-xs">
          <Search size={18} className="text-slate-500 dark:text-slate-400" />
          <input
            type="text"
            placeholder="Search transactions..."
            className="bg-transparent border-none outline-none ml-2 text-sm flex-1 text-slate-600 dark:text-slate-300 placeholder-slate-500 dark:placeholder-slate-400"
          />
        </div>

        {/* Total Balance - Hidden on mobile */}
        <div className="hidden lg:block">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Total Balance
          </p>
          <p className="text-xl font-bold text-primary-600 dark:text-primary-400">
            {formatCurrency(balance.total)}
          </p>
        </div>
      </div>

      {/* Right Section - Actions */}
      <div className="flex items-center gap-4">
        {/* Add Transaction Button */}
        <button
          onClick={() => setAddTransactionOpen(true)}
          className="hidden md:flex items-center gap-2 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white px-4 py-2 rounded-lg transition-all hover:shadow-lg font-medium"
        >
          <Plus size={18} />
          <span>Add</span>
        </button>

        {/* Dark Mode Toggle */}
        <button
          onClick={toggleDarkMode}
          className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
        >
          {isDark ? (
            <Sun size={20} className="text-slate-600 dark:text-slate-300" />
          ) : (
            <Moon size={20} className="text-slate-600 dark:text-slate-300" />
          )}
        </button>

        {/* Notifications */}
        <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors relative">
          <Bell size={20} className="text-slate-600 dark:text-slate-300" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        {/* Profile Avatar */}
        <button className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center text-white font-bold hover:shadow-lg transition-shadow">
          S
        </button>

        {/* Mobile Add Button */}
        <button
          onClick={() => setAddTransactionOpen(true)}
          className="md:hidden p-2 bg-primary-600 text-white rounded-lg transition-colors hover:bg-primary-700"
        >
          <Plus size={20} />
        </button>
      </div>
    </header>
  );
}
