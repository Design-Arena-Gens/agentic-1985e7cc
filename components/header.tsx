"use client";

import { Bell, CalendarDays, Search } from "lucide-react";
import { format } from "date-fns";

export function Header({ onToggleSidebar }: { onToggleSidebar: () => void }) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/70 backdrop-blur">
      <div className="flex items-center justify-between px-6 py-4 lg:px-10">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleSidebar}
            className="rounded-xl border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-100 lg:hidden"
          >
            <span className="sr-only">Toggle navigation</span>
            <Search className="h-5 w-5" />
          </button>
          <div className="hidden text-xs text-slate-500 sm:flex sm:flex-col">
            <span className="font-semibold text-slate-900">Good morning, Manager</span>
            <span>{format(new Date(), "EEEE, MMM d yyyy")}</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-500 md:flex">
            <CalendarDays className="mr-2 h-4 w-4 text-brand" />
            <span>{format(new Date(), "hh:mm a")}</span>
          </div>
          <button
            type="button"
            className="relative rounded-xl border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-100"
          >
            <span className="sr-only">View notifications</span>
            <Bell className="h-5 w-5" />
            <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand text-[10px] text-white">
              4
            </span>
          </button>
          <div className="flex items-center gap-2 rounded-full bg-brand/10 px-3 py-1">
            <div className="h-8 w-8 rounded-full bg-brand/70" />
            <div className="hidden text-xs text-slate-700 sm:flex sm:flex-col">
              <span className="font-semibold text-slate-900">Alex Rivera</span>
              <span>General Manager</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
