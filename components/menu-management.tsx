"use client";

import { menuItems } from "@/lib/data";
import { PlusCircle, Flame } from "lucide-react";
import { useMemo, useState } from "react";

export function MenuManagement() {
  const [category, setCategory] = useState<string>("All");
  const [search, setSearch] = useState("");

  const categories = useMemo(
    () => ["All", ...new Set(menuItems.map((item) => item.category))],
    []
  );

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchCategory = category === "All" || item.category === category;
      const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [category, search]);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Menu Management</h2>
          <p className="text-xs text-slate-500">Adjust pricing, availability, and featured items.</p>
        </div>
        <button
          type="button"
          className="flex items-center gap-2 rounded-xl bg-brand px-3 py-2 text-sm font-semibold text-white shadow-brand/30 transition hover:bg-brand-dark"
        >
          <PlusCircle className="h-4 w-4" />
          Add Item
        </button>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategory(item)}
            className={`rounded-full px-3 py-1 text-xs font-medium transition ${
              category === item
                ? "bg-brand text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
            }`}
          >
            {item}
          </button>
        ))}
        <input
          type="search"
          placeholder="Search menu"
          className="ml-auto w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 sm:w-52"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <div className="mt-4 grid gap-3 lg:grid-cols-2">
        {filteredItems.map((item) => (
          <article
            key={item.name}
            className="flex items-start justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 transition hover:border-brand/50 hover:bg-white"
          >
            <div className="space-y-1 text-sm">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-slate-900">{item.name}</h3>
                {item.featured && (
                  <span className="flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-medium text-amber-700">
                    <Flame className="h-3 w-3" />
                    Bestseller
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500">{item.description}</p>
              <p className="text-xs text-slate-500">
                Prep time: <span className="font-medium text-slate-700">{item.prepTime}</span>
              </p>
              <div className="flex items-center gap-3 text-xs">
                <span
                  className={`rounded-full px-2 py-0.5 font-medium ${
                    item.available
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-rose-100 text-rose-700"
                  }`}
                >
                  {item.available ? "Available" : "Sold out"}
                </span>
                <span className="text-slate-500">{item.category}</span>
              </div>
            </div>
            <div className="flex flex-col items-end gap-2 text-right text-sm">
              <div className="text-lg font-semibold text-slate-900">{item.price}</div>
              <div className="text-xs text-slate-500">{item.costMargin}% margin</div>
              <button
                type="button"
                className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600 transition hover:bg-slate-100"
              >
                Edit
              </button>
            </div>
          </article>
        ))}
        {filteredItems.length === 0 && (
          <p className="col-span-full rounded-xl border border-dashed border-slate-200 bg-white px-4 py-8 text-center text-sm text-slate-500">
            No menu items match your filters.
          </p>
        )}
      </div>
    </section>
  );
}
