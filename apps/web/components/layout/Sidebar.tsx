"use client";

import { useFinanceStore } from "@/store";
import {
  LayoutDashboard,
  TrendingUp,
  Target,
  PieChart,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export function Sidebar() {
  const { isSidebarOpen, setSidebarOpen } = useFinanceStore();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/", badge: null },
    { icon: TrendingUp, label: "Transactions", href: "/transactions", badge: null },
    { icon: PieChart, label: "Budgets", href: "/budgets", badge: null },
    { icon: Target, label: "Goals", href: "/goals", badge: null },
  ];

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setSidebarOpen(!isSidebarOpen)}
        className="fixed top-4 left-4 z-50 md:hidden p-2 bg-primary-600 text-white rounded-lg"
      >
        {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`
          fixed md:static top-0 left-0 h-screen
          transition-all duration-300 ease-in-out
          ${isSidebarOpen ? "w-64" : "w-0 md:w-20"}
          bg-white dark:bg-slate-900
          border-r border-slate-200 dark:border-slate-800
          flex flex-col
          z-40 md:z-0
        `}
      >
        {/* Logo Section */}
        <div className="p-6 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between">
            <div
              className={`flex items-center gap-2 ${
                isCollapsed ? "justify-center" : ""
              }`}
            >
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">₽</span>
              </div>
              {isSidebarOpen && (
                <div className="flex flex-col">
                  <span className="font-bold text-primary-600 dark:text-primary-400">
                    Uangku
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Finance
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 px-4 py-3 rounded-lg transition-colors hover:bg-primary-100 dark:hover:bg-primary-900 text-slate-700 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 group"
              >
                <Icon
                  size={20}
                  className="flex-shrink-0 group-hover:text-primary-600 dark:group-hover:text-primary-400"
                />
                {isSidebarOpen && (
                  <>
                    <span className="flex-1">{item.label}</span>
                    {item.badge && (
                      <span className="px-2 py-1 text-xs font-semibold bg-accent-500 text-white rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300">
            <Settings size={20} />
            {isSidebarOpen && <span>Settings</span>}
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors hover:bg-red-100 dark:hover:bg-red-900 text-red-600 dark:text-red-400">
            <LogOut size={20} />
            {isSidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </>
  );
}
