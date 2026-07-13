"use client";

import Link from "next/link";
import { usePageData } from "@/lib/usePageData";
import Loader from "@/components/ui/Loader";
import { Card, StatCard, Badge } from "@/components/ui/Primitives";
import ProductIcon from "./ProductIcon";
import { FiFileText, FiUsers, FiChevronRight, FiMail } from "react-icons/fi";
import { LuBadgeIndianRupee, LuFileCheck } from "react-icons/lu";

function inr(n) {
  return "Rs " + Number(n).toLocaleString("en-IN");
}

export default function DashboardView() {
  const { data, loading, error } = usePageData("/api/dashboard");

  if (loading) return <Loader label="Loading dashboard" />;
  if (error) return <p className="py-16 text-center text-[var(--red)]">{error}</p>;

  const { sellCategories, performance, offlineRequests, leadsPreview, banner } = data;

  return (
    <div className="space-y-6">
      {banner && (
        <div className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          <FiMail className="shrink-0" />
          <span>
            <span className="font-medium">Verify your email:</span> {banner}
          </span>
        </div>
      )}

      {/* Sell insurance grid */}
      <section>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted">
          Sell insurance
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {sellCategories.map((c) => (
            <Link
              key={c.key}
              href={`/quote/${c.key}`}
              className="group relative flex flex-col items-center justify-center gap-3 rounded-xl border border-bd bg-white py-8 transition-all hover:border-brand hover:shadow-sm"
            >
              {c.badge && (
                <span className="absolute right-3 top-3 rounded bg-[var(--red)] px-1.5 py-0.5 text-[10px] font-bold text-white">
                  {c.badge}
                </span>
              )}
              <ProductIcon name={c.icon} className="text-brand" />
              <span className="text-sm font-medium text-ink">{c.label}</span>
              {c.tag && (
                <span className="rounded bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-700">
                  {c.tag}
                </span>
              )}
            </Link>
          ))}
        </div>
      </section>

      {/* Performance */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">
            My performance
          </h2>
          <div className="flex gap-1 text-xs">
            {["Today", "This Month", "This Year"].map((t, i) => (
              <span
                key={t}
                className={`rounded-full border px-3 py-1 ${
                  i === 1 ? "border-brand text-brand" : "border-bd text-muted"
                }`}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <StatCard
            icon={LuFileCheck}
            label="Total Policies"
            value={performance.totalPolicies}
            breakdown={performance.byProduct.map((p) => ({ label: p.label, value: p.policies }))}
          />
          <StatCard
            icon={LuBadgeIndianRupee}
            label="Total Premium"
            value={inr(performance.totalPremium)}
            accent="green"
            breakdown={performance.byProduct.map((p) => ({
              label: p.label,
              value: Number(p.premium).toLocaleString("en-IN"),
            }))}
          />
        </div>
      </section>

      {/* Actionables */}
      <section>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted">
          My actionables
        </h2>
        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <div className="flex items-center justify-between border-b border-bd px-5 py-3">
              <div className="flex items-center gap-2">
                <FiFileText className="text-brand" />
                <h3 className="font-semibold text-ink">Offline Requests</h3>
                <Badge tone="blue">0 New Updates</Badge>
              </div>
              <Link href="/offline/motor-all" className="flex items-center gap-1 text-sm text-brand">
                View All <FiChevronRight size={14} />
              </Link>
            </div>
            <ul className="divide-y divide-bd">
              {offlineRequests.map((r) => (
                <li key={r.id} className="flex items-center justify-between px-5 py-3">
                  <span className="flex items-center gap-3">
                    <ProductIcon name={r.type === "commercial" ? "truck" : "car"} size={18} className="text-muted" />
                    <span className="text-sm font-medium text-ink">{r.id}</span>
                  </span>
                  <Badge tone={r.status === "Policy Issued" ? "green" : "red"}>{r.status}</Badge>
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <div className="flex items-center justify-between border-b border-bd px-5 py-3">
              <div className="flex items-center gap-2">
                <FiUsers className="text-brand" />
                <h3 className="font-semibold text-ink">Leads</h3>
              </div>
              <Link href="/leads" className="flex items-center gap-1 text-sm text-brand">
                View All <FiChevronRight size={14} />
              </Link>
            </div>
            <ul className="divide-y divide-bd">
              {leadsPreview.map((l) => (
                <li key={l.id} className="flex items-center justify-between px-5 py-3">
                  <span className="flex items-center gap-3">
                    <ProductIcon name={l.type === "two-wheeler" ? "bike" : l.type === "commercial" ? "truck" : "car"} size={18} className="text-muted" />
                    <span>
                      <span className="block text-sm font-medium text-ink">{l.name}</span>
                      <span className="block text-xs text-muted">{l.id}</span>
                    </span>
                  </span>
                  <Link href={`/leads/${l.id}`} className="text-sm font-medium text-brand">
                    Continue
                  </Link>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>
    </div>
  );
}
