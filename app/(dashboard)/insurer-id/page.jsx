"use client";

import { usePageData } from "@/lib/usePageData";
import Loader from "@/components/ui/Loader";
import PageHeader from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Primitives";
import DataTable, { StatusCell } from "@/components/tables/DataTable";

const columns = [
  { key: "ticketId", label: "Ticket Id" },
  { key: "productName", label: "Product Name" },
  { key: "insurer", label: "Insurer" },
  { key: "createdOn", label: "Created On" },
  { key: "status", label: "Status", render: (r) => <StatusCell value={r.status} /> },
];

export default function InsurerIdPage() {
  const { data, loading, error } = usePageData("/api/insurer-id");

  return (
    <div>
      <PageHeader title="Insurer ID Management System" subtitle="Raise and track insurer user ID requests" />

      <Card className="mb-4 p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            placeholder="Search by Ticket ID"
            className="flex-1 rounded-lg border border-bd px-3 py-2.5 text-sm outline-none focus:border-brand"
          />
          <input type="date" className="rounded-lg border border-bd px-3 py-2.5 text-sm outline-none focus:border-brand" />
          <input type="date" className="rounded-lg border border-bd px-3 py-2.5 text-sm outline-none focus:border-brand" />
          <button className="rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brandd">
            Apply
          </button>
          <button className="rounded-lg border border-bd px-5 py-2.5 text-sm font-medium text-muted hover:bg-bg">
            Clear
          </button>
        </div>
      </Card>

      <Card className="p-1">
        {loading ? (
          <Loader label="Loading requests" />
        ) : error ? (
          <div className="py-16 text-center text-sm text-[var(--red)]">{error}</div>
        ) : (
          <DataTable columns={columns} rows={data?.rows || []} keyField="ticketId" />
        )}
      </Card>
    </div>
  );
}
