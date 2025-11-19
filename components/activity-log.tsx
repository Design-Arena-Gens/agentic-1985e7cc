"use client";

import { activityLog } from "@/lib/data";
import { AlarmClockCheck, UtensilsCrossed, ChefHat } from "lucide-react";
import { useMemo } from "react";

const iconMap = {
  order: UtensilsCrossed,
  inventory: ChefHat,
  operations: AlarmClockCheck
} as const;

export function ActivityLog() {
  const log = useMemo(() => activityLog, []);

  return (
    <section className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <header>
        <h2 className="text-lg font-semibold text-slate-900">Latest Activity</h2>
        <p className="text-xs text-slate-500">Key events across FOH and BOH teams.</p>
      </header>
      <ul className="mt-5 flex-1 space-y-4 overflow-y-auto pr-2 text-sm text-slate-600 scrollbar-thin">
        {log.map((item) => {
          const Icon = iconMap[item.type];
          return (
            <li key={item.id} className="flex gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3">
              <div className="mt-0.5 rounded-full bg-brand/10 p-2 text-brand">
                <Icon className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-slate-800">{item.summary}</p>
                <p className="mt-1 text-xs text-slate-500">{item.details}</p>
              </div>
              <span className="text-[11px] font-medium text-slate-400">{item.time}</span>
            </li>
          );
        })}
      </ul>
      <footer className="mt-4 text-right text-xs">
        <button type="button" className="font-semibold text-brand hover:underline">
          View all activity
        </button>
      </footer>
    </section>
  );
}
