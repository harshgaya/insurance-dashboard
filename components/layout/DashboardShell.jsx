"use client";

import { useState } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { brand } from "@/lib/brand";

export default function DashboardShell({ user, children }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-bg">
      <Topbar user={user} onMenuClick={() => setMobileOpen(true)} />

      <div className="flex flex-1 overflow-hidden">
        {/* Sticky sidebar (desktop) */}
        <aside className="hidden w-64 shrink-0 border-r border-bd bg-white lg:block">
          <Sidebar />
        </aside>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div className="fixed inset-0 z-40 lg:hidden">
            <div
              className="absolute inset-0 bg-black/40"
              onClick={() => setMobileOpen(false)}
            />
            <aside className="absolute left-0 top-0 h-full w-64 bg-white shadow-xl">
              <Sidebar onNavigate={() => setMobileOpen(false)} />
            </aside>
          </div>
        )}

        {/* Only this area scrolls */}
        <main className="flex-1 overflow-y-auto">
          <div className="animate-fadein mx-auto max-w-7xl px-4 py-6 sm:px-6">
            {children}
          </div>
          <footer className="border-t border-bd bg-white px-6 py-4 text-center text-xs text-muted">
            <p>{brand.legalEntity}</p>
            <p className="mt-0.5">
              {brand.supportPhone} - {brand.supportHours} - {brand.supportEmail}
            </p>
            <p className="mt-0.5">
              Copyright {brand.copyrightYear} {brand.name}. All rights reserved.
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}
