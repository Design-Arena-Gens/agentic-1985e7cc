"use client";

import { staff } from "@/lib/data";
import { CheckCircle2, CircleDashed } from "lucide-react";

export function StaffSchedule() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Staff Schedule</h2>
          <p className="text-xs text-slate-500">Confirm coverage and respond to shift requests.</p>
        </div>
        <button
          type="button"
          className="rounded-xl border border-brand bg-brand/10 px-3 py-2 text-xs font-semibold text-brand transition hover:bg-brand hover:text-white"
        >
          Publish schedule
        </button>
      </header>
      <div className="mt-4 space-y-3">
        {staff.map((member) => (
          <article
            key={member.name}
            className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-3 text-sm"
          >
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-brand/20" />
              <div>
                <p className="font-semibold text-slate-900">{member.name}</p>
                <p className="text-xs text-slate-500">{member.role}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-xs text-slate-500">
              <span>{member.shift}</span>
              <span>{member.station}</span>
            </div>
            <div className="flex items-center gap-2">
              {member.confirmed ? (
                <span className="flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Confirmed
                </span>
              ) : (
                <span className="flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
                  <CircleDashed className="h-3.5 w-3.5" />
                  Pending
                </span>
              )}
              <button
                type="button"
                className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600 transition hover:bg-slate-100"
              >
                Message
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
