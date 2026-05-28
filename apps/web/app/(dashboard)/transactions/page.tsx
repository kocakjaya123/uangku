"use client";

import { useState, useEffect } from "react";
import { useTransactionStore } from "@/store";
import { TransactionList } from "@/components/transactions";
import { TransactionForm } from "@/components/transactions";
import { TransactionFilters } from "@/components/transactions";
import { motion } from "framer-motion";
import { Plus, Download } from "lucide-react";

export default function TransactionsPage() {
  const [showForm, setShowForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { getTransactions, applyFilters, stats } = useTransactionStore();

  useEffect(() => {
    getTransactions();
  }, []);

  const handleExportCSV = () => {
    const { transactions } = useTransactionStore.getState();
    const csv = [
      ["Type", "Amount", "Category", "Description", "Date", "Payment Method"],
      ...transactions.map((t) => [
        t.type,
        t.amount,
        t.category,
        t.description,
        t.date.toISOString(),
        t.paymentMethod || "",
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "transactions.csv";
    a.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
          Transactions
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          Track all your income and expenses
        </p>
      </motion.div>

      {/* Stats Cards */}
      {stats && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
            <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">
              Total Income
            </p>
            <p className="text-3xl font-bold text-green-600">
              Rp {stats.totalIncome.toLocaleString()}
            </p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
            <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">
              Total Expense
            </p>
            <p className="text-3xl font-bold text-red-600">
              Rp {stats.totalExpense.toLocaleString()}
            </p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
            <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">
              Net Flow
            </p>
            <p
              className={`text-3xl font-bold ${
                stats.netFlow >= 0 ? "text-green-600" : "text-red-600"
              }`}
            >
              Rp {stats.netFlow.toLocaleString()}
            </p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
            <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">
              Total Count
            </p>
            <p className="text-3xl font-bold text-blue-600">
              {stats.transactionCount}
            </p>
          </div>
        </motion.div>
      )}

      {/* Filters and Actions */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowForm(!showForm)}
          className="flex-1 sm:flex-none bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 rounded-lg
            font-medium flex items-center justify-center gap-2 transition"
        >
          <Plus size={20} />
          Add Transaction
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleExportCSV}
          className="flex-1 sm:flex-none bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg
            font-medium flex items-center justify-center gap-2 transition"
        >
          <Download size={20} />
          Export CSV
        </motion.button>

        <input
          type="text"
          placeholder="Search transactions..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="flex-1 px-4 py-3 border border-slate-300 dark:border-slate-700 rounded-lg
            bg-white dark:bg-slate-800 text-slate-900 dark:text-white
            focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
      </div>

      {/* Form Modal */}
      {showForm && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-8 bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg"
        >
          <TransactionForm onClose={() => setShowForm(false)} />
        </motion.div>
      )}

      {/* Filters */}
      <TransactionFilters />

      {/* Transaction List */}
      <TransactionList searchQuery={searchQuery} />
    </div>
  );
}
