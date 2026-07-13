"use client";

import { usePageData } from "@/lib/usePageData";
import Loader from "@/components/ui/Loader";
import PageHeader from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Primitives";
import DataTable from "@/components/tables/DataTable";
import { FiDownload } from "react-icons/fi";
import { LuBadgeIndianRupee } from "react-icons/lu";

const columns = [
  { key: "policy", label: "Policy" },
  { key: "product", label: "Product" },
  { key: "commission", label: "Commission" },
  { key: "date", label: "Date" },
];

function Summary({ label, value, accent }) {
  const accents = {
    green: "bg-[var(--green-light)] text-[var(--green)]",
    red: "bg-[var(--red-light)] text-[var(--red)]",
    blue: "bg-brandl text-brand",
  };
  return (
    <Card className="flex items-center gap-3 p-5">
      <span className={`grid h-11 w-11 place-items-center rounded-full ${accents[accent]}`}>
        <LuBadgeIndianRupee size={20} />
      </span>
      <div>
        <p className="text-sm text-muted">{label}</p>
        <p className="text-xl font-semibold text-ink">Rs {value.toLocaleString("en-IN")}</p>
      </div>
    </Card>
  );
}

export default function IrdaPage() {
  const { data, loading, error } = usePageData("/api/irda-commission");

  return (
    <div>
      <PageHeader
        title="IRDA Commission Statement"
        subtitle={data ? data.range : "Commission summary and breakup"}
        actions={
          <button className="flex items-center gap-1.5 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brandd">
            <FiDownload size={15} /> Download Statement
          </button>
        }
      />
      {loading ? (
        <Loader label="Loading commission" />
      ) : error ? (
        <p className="py-16 text-center text-[var(--red)]">{error}</p>
      ) : (
        <>
          <div className="mb-5 grid gap-4 sm:grid-cols-3">
            <Summary label="Total Commission on Bookings" value={data.totalOnBookings} accent="green" />
            <Summary label="Total Commission Reversed" value={data.totalReversed} accent="red" />
            <Summary label="Total Commission Paid" value={data.totalPaid} accent="blue" />
          </div>
          <Card className="p-1">
            <div className="border-b border-bd px-4 py-3">
              <h3 className="font-semibold text-ink">IRDA Commission Summary</h3>
            </div>
            <DataTable columns={columns} rows={data.rows} keyField="policy" />
          </Card>
        </>
      )}
    </div>
  );
}
