"use client";

import Link from "next/link";
import { usePageData } from "@/lib/usePageData";
import Loader from "@/components/ui/Loader";
import PageHeader from "@/components/ui/PageHeader";
import { Card, Badge } from "@/components/ui/Primitives";
import ProductIcon from "@/components/dashboard/ProductIcon";
import { FiChevronRight, FiCheckCircle } from "react-icons/fi";

function iconFor(product) {
  if (product === "Two Wheeler") return "bike";
  if (product === "Commercial") return "truck";
  return "car";
}

export default function LeadsView() {
  const { data, loading, error } = usePageData("/api/leads");

  return (
    <div>
      <PageHeader
        title="Leads"
        subtitle={data ? `Showing ${data.total} leads` : "Your active insurance leads"}
        actions={
          <span className="rounded-lg border border-bd px-3 py-1.5 text-sm text-muted">
            06/09/2026 - 07/09/2026
          </span>
        }
      />

      {loading ? (
        <Loader label="Loading leads" />
      ) : error ? (
        <p className="py-16 text-center text-[var(--red)]">{error}</p>
      ) : (
        <div className="space-y-3">
          {data.rows.map((lead) => (
            <Card key={lead.id} className="p-4">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-lg bg-brandl text-brand">
                    <ProductIcon name={iconFor(lead.product)} size={20} />
                  </span>
                  <div>
                    {lead.expiresToday && (
                      <p className="mb-0.5 flex items-center gap-1 text-xs font-medium text-amber-600">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-500" /> Policy expires today
                      </p>
                    )}
                    <p className="flex items-center gap-1.5 font-semibold text-ink">
                      {lead.reg}
                      {lead.verified && <FiCheckCircle className="text-[var(--green)]" size={14} />}
                    </p>
                    {lead.customer && <p className="text-sm text-muted">{lead.customer}</p>}
                    {lead.vehicle && <p className="text-sm text-muted">{lead.vehicle}</p>}
                    <p className="mt-0.5 text-xs text-muted">Lead Id - {lead.id}</p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  {lead.insurer && (
                    <span className="hidden text-sm font-medium text-ink sm:block">{lead.insurer}</span>
                  )}
                  <div className="text-sm">
                    <p className="text-muted">Premium</p>
                    <p className="font-semibold text-ink">
                      {lead.premium ? `Rs ${lead.premium.toLocaleString("en-IN")}` : "-"}
                    </p>
                  </div>
                  {lead.potentialEarning && (
                    <div className="hidden text-sm md:block">
                      <p className="text-muted">Potential Earning</p>
                      <Badge tone="amber">{lead.potentialEarning} pts</Badge>
                    </div>
                  )}
                  <Link
                    href={`/leads/${lead.id}`}
                    className={`flex items-center gap-1 rounded-lg px-4 py-2 text-sm font-medium ${
                      lead.stage === "Complete KYC"
                        ? "bg-brandl text-brand"
                        : "bg-brand text-white hover:bg-brandd"
                    }`}
                  >
                    {lead.stage} <FiChevronRight size={14} />
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
