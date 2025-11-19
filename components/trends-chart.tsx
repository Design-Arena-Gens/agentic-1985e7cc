"use client";

import { trends } from "@/lib/data";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts";
import { TrendingUp } from "lucide-react";

export function TrendsChart() {
  return (
    <section className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Revenue Trends</h2>
          <p className="text-xs text-slate-500">Week-over-week performance with hourly breakdown.</p>
        </div>
        <span className="flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-700">
          <TrendingUp className="h-3.5 w-3.5" />
          +12.4%
        </span>
      </header>
      <div className="mt-6 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={trends}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" x2="0" y1="0" y2="1">
                <stop offset="5%" stopColor="#8B5D33" stopOpacity={0.6} />
                <stop offset="95%" stopColor="#8B5D33" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="label" axisLine={false} tickLine={false} />
            <YAxis
              axisLine={false}
              tickLine={false}
              tickFormatter={(value) => `$${value}`}
              width={48}
            />
            <Tooltip
              cursor={{ stroke: "#cbd5f5", strokeWidth: 1 }}
              formatter={(value: number) => [`$${value.toFixed(2)}`, "Revenue"]}
            />
            <Area
              type="monotone"
              dataKey="amount"
              stroke="#8B5D33"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorRevenue)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <footer className="mt-auto text-xs text-slate-500">
        Peak hours: 8–11 AM, highest ticket size on Saturday mornings. Consider prepping pastries a
        day ahead.
      </footer>
    </section>
  );
}
