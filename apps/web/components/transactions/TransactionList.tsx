"use client";

import { useTransactionStore } from "@/store/transactionStore";
import { DataTable } from "@/components/common";
import { TransactionCard } from "./TransactionCard";
import { Transaction } from "@/types";
import { formatCurrency, formatDateShort } from "@/utils/format";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface TransactionListProps {
  onEdit?: (transaction: Transaction) => void;
  onDelete?: (transaction: Transaction) => void;
  viewMode?: "table" | "card";
  searchQuery?: string;
}

export function TransactionList({
  onEdit,
  onDelete,
  viewMode = "card",
  searchQuery = "",
}: TransactionListProps) {
  const { filteredTransactions, transactions, searchTransactions } = useTransactionStore();
  const [mode, setMode] = useState<"table" | "card">(viewMode);

  useEffect(() => {
    if (searchQuery) {
      searchTransactions(searchQuery);
    }
  }, [searchQuery, searchTransactions]);

  const data = filteredTransactions.length > 0 ? filteredTransactions : transactions;

  const columns = [
    {
      key: "date" as const,
      label: "Date",
      sortable: true,
      render: (value: any) => formatDateShort(value),
    },
    {
      key: "category" as const,
      label: "Category",
      sortable: true,
    },
    {
      key: "description" as const,
      label: "Description",
      sortable: true,
    },
    {
      key: "type" as const,
      label: "Type",
      sortable: true,
      render: (value: any) => (value === "income" ? "📥 Income" : "📤 Expense"),
    },
    {
      key: "amount" as const,
      label: "Amount",
      sortable: true,
      render: (value: any) => formatCurrency(value),
    },
  ];

  if (data.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white dark:bg-slate-800 rounded-xl p-12 text-center"
      >
        <p className="text-slate-600 dark:text-slate-400">
          No transactions found
        </p>
      </motion.div>
    );
  }

  if (mode === "card") {
    return (
      <div className="space-y-4">
        {data.map((txn, index) => (
          <motion.div
            key={txn.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <TransactionCard
              transaction={txn}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          </motion.div>
        ))}
      </div>
    );
  }

  return (
    <DataTable
      data={data}
      columns={columns}
      onEdit={onEdit}
      onDelete={onDelete}
      searchFields={["description", "category"] as (keyof Transaction)[]}
    />
  );
}
