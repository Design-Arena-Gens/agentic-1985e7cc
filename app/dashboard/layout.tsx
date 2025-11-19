"use client";

import { Sidebar } from "@/components/sidebar";
import { Header } from "@/components/header";
import { useState } from "react";
import { clsx } from "clsx";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar isOpen={isSidebarOpen} onToggle={() => setIsSidebarOpen((prev) => !prev)} />
      <div
        className={clsx(
          "flex flex-1 flex-col bg-slate-50 transition-all duration-300",
          isSidebarOpen ? "lg:ml-72" : "lg:ml-24"
        )}
      >
        <Header onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)} />
        <main className="flex-1 overflow-y-auto px-6 pb-10 pt-6 lg:px-10">{children}</main>
      </div>
    </div>
  );
}
