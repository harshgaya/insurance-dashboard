"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { sidebarNav } from "@/lib/nav";
import { FiChevronDown, FiChevronRight } from "react-icons/fi";

function isChildActive(item, pathname) {
  if (!item.children) return false;
  return item.children.some((g) =>
    g.items.some((it) => pathname === it.href || pathname.startsWith(it.href + "/"))
  );
}

export default function Sidebar({ onNavigate }) {
  const pathname = usePathname();

  // Open the group that contains the current route by default.
  const initialOpen = {};
  sidebarNav.forEach((item) => {
    if (item.children && isChildActive(item, pathname)) initialOpen[item.label] = true;
  });
  const [open, setOpen] = useState(initialOpen);

  const toggle = (label) => setOpen((o) => ({ ...o, [label]: !o[label] }));

  return (
    <nav className="flex h-full flex-col gap-0.5 overflow-y-auto px-3 py-4">
      {sidebarNav.map((item) => {
        const Icon = item.icon;
        const active =
          (item.href && (pathname === item.href || pathname.startsWith(item.href + "/"))) ||
          isChildActive(item, pathname);

        if (item.children) {
          const isOpen = open[item.label];
          return (
            <div key={item.label}>
              <button
                onClick={() => toggle(item.label)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  active ? "bg-brandl text-brand" : "text-muted hover:bg-bg"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon size={18} />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="rounded bg-[var(--red)] px-1.5 py-0.5 text-[10px] font-bold text-white">
                      {item.badge}
                    </span>
                  )}
                </span>
                {isOpen ? <FiChevronDown size={16} /> : <FiChevronRight size={16} />}
              </button>
              {isOpen && (
                <div className="mb-1 ml-4 mt-1 space-y-2 border-l border-bd pl-3">
                  {item.children.map((group, gi) => (
                    <div key={gi}>
                      {group.group && (
                        <p className="px-2 py-1 text-xs font-semibold text-ink">{group.group}</p>
                      )}
                      {group.items.map((sub) => {
                        const subActive = pathname === sub.href;
                        return (
                          <Link
                            key={sub.label + sub.href}
                            href={sub.href}
                            onClick={onNavigate}
                            className={`block rounded-md px-2 py-1.5 text-sm transition-colors ${
                              subActive
                                ? "font-medium text-brand"
                                : "text-muted hover:text-ink"
                            }`}
                          >
                            {sub.label}
                          </Link>
                        );
                      })}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        }

        return (
          <Link
            key={item.label}
            href={item.href}
            onClick={onNavigate}
            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
              active ? "bg-brandl text-brand" : "text-muted hover:bg-bg"
            }`}
          >
            <Icon size={18} />
            <span>{item.label}</span>
            {item.badge && (
              <span className="rounded bg-[var(--red)] px-1.5 py-0.5 text-[10px] font-bold text-white">
                {item.badge}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
