"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { profileNav } from "@/lib/nav";
import { fetchJson } from "@/lib/api";
import {
  FiBell,
  FiGift,
  FiCreditCard,
  FiHeadphones,
  FiMenu,
  FiChevronDown,
  FiPhone,
  FiLogOut,
  FiCheckCircle,
} from "react-icons/fi";
import { InlineLoader } from "@/components/ui/Loader";
import Logo from "@/components/ui/Logo";

function useOutside(ref, onClose) {
  useEffect(() => {
    function handler(e) {
      if (ref.current && !ref.current.contains(e.target)) onClose();
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [ref, onClose]);
}

function RmSupportDropdown() {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState(null);
  const [tab, setTab] = useState("Motor");
  const ref = useRef(null);
  useOutside(ref, () => setOpen(false));

  useEffect(() => {
    if (open && !data) {
      fetchJson("/api/rm-support").then(setData).catch(() => setData({ tabs: {} }));
    }
  }, [open, data]);

  const tabs = data?.tabs ? Object.keys(data.tabs) : ["Motor", "Health", "Life"];
  const contacts = data?.tabs?.[tab] || [];

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-full border border-bd px-3 py-1.5 text-sm font-medium text-ink hover:bg-bg"
      >
        <FiHeadphones size={16} className="text-brand" />
        <span className="hidden sm:inline">RM Support</span>
      </button>
      {open && (
        <div className="animate-fadein absolute right-0 z-40 mt-2 w-80 rounded-xl border border-bd bg-white p-3 shadow-xl">
          <div className="mb-3 flex gap-1 overflow-x-auto border-b border-bd pb-2">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium ${
                  tab === t ? "bg-brandl text-brand" : "text-muted hover:bg-bg"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          {!data ? (
            <InlineLoader />
          ) : contacts.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted">No contacts listed</p>
          ) : (
            <div className="max-h-72 space-y-3 overflow-y-auto">
              {contacts.map((c, i) => (
                <div key={i} className="flex items-center justify-between border-b border-bd/60 pb-2 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-ink">
                      {c.name} - {c.code}
                    </p>
                    <p className="text-sm text-brand">{c.phone}</p>
                    <span className="mt-1 inline-block rounded bg-amber-100 px-2 py-0.5 text-[10px] font-medium text-amber-700">
                      {c.type}
                    </span>
                  </div>
                  <a href={`tel:${c.phone}`} className="grid h-9 w-9 place-items-center rounded-full bg-brandl text-brand">
                    <FiPhone size={16} />
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function ProfileDropdown({ user }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const router = useRouter();
  useOutside(ref, () => setOpen(false));

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2 hover:bg-bg"
      >
        <span className="grid h-9 w-9 place-items-center rounded-full bg-brandl text-brand">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 12a5 5 0 100-10 5 5 0 000 10zm0 2c-4 0-8 2-8 5v1h16v-1c0-3-4-5-8-5z" />
          </svg>
        </span>
        <span className="hidden text-left sm:block">
          <span className="block text-sm font-medium leading-tight text-ink">{user.name}</span>
          <span className="block text-xs leading-tight text-muted">{user.code}</span>
        </span>
        <FiChevronDown size={16} className="text-muted" />
      </button>
      {open && (
        <div className="animate-fadein absolute right-0 z-40 mt-2 w-72 rounded-xl border border-bd bg-white p-2 shadow-xl">
          <div className="flex flex-col items-center gap-1 border-b border-bd px-4 pb-3 pt-2">
            <span className="grid h-16 w-16 place-items-center rounded-full border-2 border-dashed border-[var(--green)] text-brand">
              <svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 12a5 5 0 100-10 5 5 0 000 10zm0 2c-4 0-8 2-8 5v1h16v-1c0-3-4-5-8-5z" />
              </svg>
            </span>
            <p className="text-sm font-semibold text-ink">{user.name}</p>
            <p className="text-xs text-muted">{user.code}</p>
            <span className="flex items-center gap-1 text-xs text-[var(--green)]">
              <FiCheckCircle size={12} /> Certified Partner
            </span>
          </div>
          <div className="max-h-72 overflow-y-auto py-1">
            {profileNav.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-ink hover:bg-bg"
              >
                <span>{p.label}</span>
                {p.badge && (
                  <span className="rounded bg-amber-400 px-1.5 py-0.5 text-[10px] font-bold text-white">
                    {p.badge}
                  </span>
                )}
              </Link>
            ))}
            <button
              onClick={logout}
              className="mt-1 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[var(--red)] hover:bg-[var(--red-light)]"
            >
              <FiLogOut size={16} /> Log out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Topbar({ user, onMenuClick }) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-bd bg-white px-4 sm:px-6">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="grid h-9 w-9 place-items-center rounded-lg text-muted hover:bg-bg lg:hidden"
        >
          <FiMenu size={20} />
        </button>
        <Link href="/dashboard">
          <Logo size="md" />
        </Link>
      </div>

      <div className="hidden items-center gap-2 rounded-full border border-bd px-4 py-1.5 md:flex">
        <span className="h-2 w-2 rounded-full bg-[var(--green)]" />
        <span className="text-sm font-medium text-brand">Live Contests</span>
        <span className="text-lg">🏆</span>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <Link href="/courses" className="hidden text-sm font-medium text-brand hover:underline lg:block">
          Certification
        </Link>
        <RmSupportDropdown />
        <button className="hidden h-9 w-9 place-items-center rounded-full border border-bd text-muted hover:bg-bg sm:grid">
          <FiGift size={16} />
        </button>
        <button className="hidden h-9 w-9 place-items-center rounded-full border border-bd text-muted hover:bg-bg sm:grid">
          <FiCreditCard size={16} />
        </button>
        <button className="grid h-9 w-9 place-items-center rounded-full border border-bd text-muted hover:bg-bg">
          <FiBell size={16} />
        </button>
        <ProfileDropdown user={user} />
      </div>
    </header>
  );
}
