import { clsx } from "clsx";
import { TrendingUp, TrendingDown } from "lucide-react";

type StatTrend = "up" | "down" | "neutral";

export type StatCardProps = {
  label: string;
  value: string;
  change: string;
  trend: StatTrend;
  sublabel?: string;
};

export function StatCard({ label, value, change, trend, sublabel }: StatCardProps) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">{value}</p>
        </div>
        <div
          className={clsx(
            "flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium",
            trend === "up" && "bg-emerald-100 text-emerald-700",
            trend === "down" && "bg-rose-100 text-rose-700",
            trend === "neutral" && "bg-slate-100 text-slate-600"
          )}
        >
          {trend === "up" && <TrendingUp className="h-3.5 w-3.5" />}
          {trend === "down" && <TrendingDown className="h-3.5 w-3.5" />}
          <span>{change}</span>
        </div>
      </div>
      {sublabel && <p className="mt-3 text-xs text-slate-500">{sublabel}</p>}
    </article>
  );
}
