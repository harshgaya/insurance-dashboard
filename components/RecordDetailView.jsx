"use client";

import { useRouter } from "next/navigation";
import { usePageData } from "@/lib/usePageData";
import Loader from "@/components/ui/Loader";
import { Card, Badge, EmptyState } from "@/components/ui/Primitives";
import { StatusCell } from "@/components/tables/DataTable";
import { FiChevronLeft, FiFileText, FiPrinter, FiDownload } from "react-icons/fi";

// Human labels for known field keys.
const LABELS = {
  id: "Record ID",
  reg: "Registration Number",
  customer: "Customer",
  vehicle: "Vehicle",
  product: "Product",
  insurer: "Insurer",
  premium: "Premium",
  stage: "Stage",
  status: "Status",
  created: "Created On",
  bookingDate: "Booking Date",
  claimDate: "Claim Date",
  dueDate: "Due Date",
  policy: "Policy Number",
  type: "Type",
  subject: "Subject",
  title: "Title",
  category: "Category",
  date: "Date",
  chapters: "Chapters",
  progress: "Progress",
  issued: "Issued On",
  validTill: "Valid Till",
  name: "Name",
  target: "Target",
  period: "Period",
  payout: "Payout",
  share: "Share",
  policies: "Policies",
  description: "Description",
  credit: "Credit",
  debit: "Debit",
  balance: "Balance",
  device: "Device",
  location: "Location",
  lastActive: "Last Active",
  potentialEarning: "Potential Earning",
};

const MONEY_KEYS = ["premium", "credit", "debit", "balance"];
const STATUS_KEYS = ["status"];
const HIDDEN_KEYS = ["expiresToday", "verified", "current", "bestValue"];

function formatValue(key, value) {
  if (value === null || value === undefined || value === "") return "-";
  if (MONEY_KEYS.includes(key) && typeof value === "number") {
    return "Rs " + value.toLocaleString("en-IN");
  }
  if (typeof value === "boolean") return value ? "Yes" : "No";
  return String(value);
}

export default function RecordDetailView({ id, backHref = "/dashboard", backLabel = "Back" }) {
  const router = useRouter();
  const { data, loading, error } = usePageData(`/api/record/${id}`);

  if (loading) return <Loader label="Loading details" />;
  if (error) return <p className="py-16 text-center text-[var(--red)]">{error}</p>;

  if (data?.error) {
    return (
      <div>
        <button onClick={() => router.back()} className="mb-4 inline-flex items-center gap-1 text-sm text-brand">
          <FiChevronLeft size={16} /> Back
        </button>
        <Card className="p-8">
          <EmptyState title="Record not found" hint={`No record matches ID ${id}.`} />
        </Card>
      </div>
    );
  }

  const record = data.record || {};
  const title = record.title || record.name || record.customer || record.reg || record.id || id;
  const status = record.status;
  const entries = Object.entries(record).filter(([k]) => !HIDDEN_KEYS.includes(k));

  return (
    <div className="mx-auto max-w-4xl">
      <button onClick={() => router.back()} className="mb-4 inline-flex items-center gap-1 text-sm text-brand">
        <FiChevronLeft size={16} /> {backLabel}
      </button>

      <Card className="overflow-hidden">
        {/* Header */}
        <div className="flex flex-col gap-3 border-b border-bd bg-bg px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-brandl text-brand">
              <FiFileText size={22} />
            </span>
            <div>
              <h1 className="text-lg font-semibold text-ink">{title}</h1>
              <p className="text-sm text-muted">Reference: {id}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {status && <StatusCell value={status} />}
          </div>
        </div>

        {/* Detail grid */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-4 p-6 sm:grid-cols-2">
          {entries.map(([key, value]) => {
            if (key === "addons" && Array.isArray(value)) return null;
            return (
              <div key={key} className="flex flex-col border-b border-bd/60 pb-3">
                <span className="text-xs uppercase tracking-wide text-muted">
                  {LABELS[key] || key.replace(/([A-Z])/g, " $1")}
                </span>
                <span className="mt-1 text-sm font-medium text-ink">
                  {STATUS_KEYS.includes(key) ? (
                    <StatusCell value={value} />
                  ) : (
                    formatValue(key, value)
                  )}
                </span>
              </div>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-3 border-t border-bd px-6 py-4">
          <button className="flex items-center gap-1.5 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brandd">
            <FiDownload size={15} /> Download
          </button>
          <button className="flex items-center gap-1.5 rounded-lg border border-bd px-4 py-2 text-sm font-medium text-ink hover:bg-bg">
            <FiPrinter size={15} /> Print
          </button>
        </div>
      </Card>
    </div>
  );
}
