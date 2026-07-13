"use client";

import { usePageData } from "@/lib/usePageData";
import Loader from "@/components/ui/Loader";
import PageHeader from "@/components/ui/PageHeader";
import ProductIcon from "@/components/dashboard/ProductIcon";
import Link from "next/link";

export default function SellNowPage() {
  const { data, loading, error } = usePageData("/api/sell-now");

  return (
    <div>
      <PageHeader title="Sell Now" subtitle="Pick a category to start a new quote" />
      {loading ? (
        <Loader label="Loading products" />
      ) : error ? (
        <p className="py-16 text-center text-[var(--red)]">{error}</p>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {data.categories.map((c) => (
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
      )}
    </div>
  );
}
