"use client";

import { ActivityLog } from "@/components/activity-log";
import { InventoryOverview } from "@/components/inventory-overview";
import { MenuManagement } from "@/components/menu-management";
import { OrdersTable } from "@/components/orders-table";
import { StatCard } from "@/components/stat-card";
import { StaffSchedule } from "@/components/staff-schedule";
import { TrendsChart } from "@/components/trends-chart";
import { stats } from "@/lib/data";
import { useMemo } from "react";

export default function DashboardPage() {
  const businessSummary = useMemo(
    () => [
      stats.salesToday,
      stats.averageOrderValue,
      stats.activeOrders,
      stats.loyaltySignups
    ],
    []
  );

  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-2xl font-semibold text-slate-900">Operations Dashboard</h1>
        <p className="mt-1 text-sm text-slate-500">
          Stay on top of orders, inventory, staff, and sales trends for your café.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {businessSummary.map((item) => (
            <StatCard key={item.label} {...item} />
          ))}
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[2fr,1fr]">
        <div className="grid gap-6 lg:grid-cols-2">
          <OrdersTable />
          <InventoryOverview />
          <MenuManagement />
          <StaffSchedule />
        </div>
        <div className="flex flex-col gap-6">
          <TrendsChart />
          <ActivityLog />
        </div>
      </section>
    </div>
  );
}
