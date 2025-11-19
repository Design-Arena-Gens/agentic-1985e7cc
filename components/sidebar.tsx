"use client";

import { clsx } from "clsx";
import { LayoutGrid, Coffee, Receipt, Package, Users, Settings } from "lucide-react";

const navItems = [
  { name: "Overview", icon: LayoutGrid },
  { name: "Orders", icon: Receipt },
  { name: "Menu", icon: Coffee },
  { name: "Inventory", icon: Package },
  { name: "Staff", icon: Users },
  { name: "Settings", icon: Settings }
];

export function Sidebar({ isOpen, onToggle }: { isOpen: boolean; onToggle: () => void }) {
  return (
    <aside
      className={clsx(
        "fixed inset-y-0 z-30 flex flex-col border-r border-slate-200 bg-white shadow-sm transition-all duration-300",
        isOpen ? "w-72" : "w-24"
      )}
    >
      <div className="flex h-16 items-center justify-between px-6">
        <div className={clsx("flex items-center gap-2", !isOpen && "justify-center w-full")}>
          <div className="rounded-full bg-brand/10 p-2 text-brand">
            <Coffee className="h-6 w-6" />
          </div>
          {isOpen && <span className="text-lg font-semibold text-slate-900">Café HQ</span>}
        </div>
        <button
          type="button"
          onClick={onToggle}
          className="rounded-full border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-100"
        >
          <span className="sr-only">Toggle sidebar</span>
          <LayoutGrid className="h-4 w-4" />
        </button>
      </div>
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map(({ name, icon: Icon }) => (
          <button
            key={name}
            type="button"
            className={clsx(
              "group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition",
              name === "Overview"
                ? "bg-brand text-white shadow-lg shadow-brand/20"
                : "text-slate-600 hover:bg-slate-100"
            )}
          >
            <Icon className={clsx("h-5 w-5", name === "Overview" ? "text-white" : "text-brand")} />
            {isOpen && <span>{name}</span>}
          </button>
        ))}
      </nav>
      <div className="p-4">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-500">
          {isOpen ? (
            <>
              Track sales, monitor stock, and control your café from a single dashboard. Need help?
              Support is just a click away.
            </>
          ) : (
            <span className="block text-center font-medium text-slate-600">Need help?</span>
          )}
        </div>
      </div>
    </aside>
  );
}
