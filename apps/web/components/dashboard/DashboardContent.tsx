"use client";

import { BalanceCard } from "./BalanceCard";
import { StatCards } from "./StatCards";
import { CashFlowChart } from "./CashFlowChart";
import { AIInsightCard } from "./AIInsightCard";
import { RecentTransactions } from "./RecentTransactions";
import { SpendingByCategory } from "./SpendingByCategory";
import { ActiveGoals } from "./ActiveGoals";

export function DashboardContent() {
  return (
    <div className="space-y-6">
      {/* Balance Card */}
      <BalanceCard />

      {/* Stats */}
      <StatCards />

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Cash Flow Chart */}
          <CashFlowChart />

          {/* AI Insights */}
          <AIInsightCard />
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Recent Transactions */}
          <RecentTransactions />

          {/* Active Goals */}
          <ActiveGoals />
        </div>
      </div>

      {/* Full Width Chart */}
      <SpendingByCategory />
    </div>
  );
}
