"use client";

import { inventory } from "@/lib/data";
import { PackageOpen } from "lucide-react";

export function InventoryOverview() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Inventory Alerts</h2>
          <p className="text-xs text-slate-500">Track ingredients approaching reorder thresholds.</p>
        </div>
        <PackageOpen className="h-5 w-5 text-brand" />
      </header>
      <div className="mt-4 space-y-4">
        {inventory.map((item) => (
          <article key={item.name} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
            <div className="flex items-center justify-between text-sm">
              <div>
                <p className="font-medium text-slate-900">{item.name}</p>
                <p className="text-xs text-slate-500">{item.category}</p>
              </div>
              <span className="text-xs font-semibold text-slate-500">{item.level}%</span>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white">
              <div
                className="h-full rounded-full bg-brand"
                style={{ width: `${item.level}%`, opacity: item.level < 35 ? 0.7 : 1 }}
              />
            </div>
            <div className="mt-3 flex items-center justify-between text-xs">
              <span className="font-medium text-slate-600">{item.status}</span>
              <button type="button" className="font-medium text-brand hover:underline">
                Create purchase order
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
