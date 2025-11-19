"use client";

import { orders } from "@/lib/data";
import { format } from "date-fns";
import { BadgeCheck, Clock3, MoreHorizontal } from "lucide-react";
import { useMemo, useState } from "react";

const orderStatusClassMap: Record<
  (typeof orders)[number]["status"],
  string
> = {
  preparing: "bg-amber-100 text-amber-700 border border-amber-200",
  served: "bg-emerald-100 text-emerald-700 border border-emerald-200",
  delayed: "bg-rose-100 text-rose-700 border border-rose-200"
};

export function OrdersTable() {
  const [search, setSearch] = useState("");
  const filteredOrders = useMemo(
    () =>
      orders.filter((order) => {
        const haystack = `${order.id} ${order.customer} ${order.items.join(" ")} ${order.status}`.toLowerCase();
        return haystack.includes(search.toLowerCase());
      }),
    [search]
  );

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Active Orders</h2>
          <p className="text-xs text-slate-500">
            Monitor tables waiting for service and resolve delayed tickets quickly.
          </p>
        </div>
        <div className="hidden items-center gap-2 sm:flex">
          <input
            type="search"
            placeholder="Search orders"
            className="w-44 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <button
            type="button"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 shadow-sm transition hover:bg-slate-100"
          >
            Export
          </button>
        </div>
      </header>
      <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3 text-left">Order</th>
              <th className="px-4 py-3 text-left">Customer</th>
              <th className="px-4 py-3 text-left">Items</th>
              <th className="px-4 py-3 text-left">Table</th>
              <th className="px-4 py-3 text-left">Placed</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-right">Total</th>
              <th className="px-4 py-3 text-right" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white text-slate-700">
            {filteredOrders.map((order) => (
              <tr key={order.id} className="transition hover:bg-slate-50">
                <td className="px-4 py-3 font-semibold text-slate-900">{order.id}</td>
                <td className="px-4 py-3">{order.customer}</td>
                <td className="px-4 py-3">
                  <div className="max-w-xs truncate text-xs">{order.items.join(", ")}</div>
                </td>
                <td className="px-4 py-3">{order.table}</td>
                <td className="px-4 py-3 text-xs">
                  {format(order.placedAt, "hh:mm a")}
                  <div className="mt-1 flex items-center gap-1 text-[11px] text-slate-400">
                    <Clock3 className="h-3 w-3" />
                    {order.elapsed} mins ago
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2 py-1 text-xs font-medium ${orderStatusClassMap[order.status]}`}>
                    {order.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right font-semibold">{order.total}</td>
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    className="rounded-full border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-100"
                  >
                    <span className="sr-only">More actions</span>
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
            {filteredOrders.length === 0 && (
              <tr>
                <td colSpan={8} className="px-4 py-10 text-center text-sm text-slate-500">
                  No orders found for that search. Try another keyword.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <BadgeCheck className="h-4 w-4 text-emerald-500" />
          <span>92% orders completed on time today</span>
        </div>
        <button type="button" className="text-brand underline-offset-2 hover:underline">
          View order history
        </button>
      </div>
    </section>
  );
}
