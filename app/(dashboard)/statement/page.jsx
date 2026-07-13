"use client";
import ListPage from "@/components/ListPage";
import { StatusCell } from "@/components/tables/DataTable";

const columns = [
  { key: "date", label: "Date" },
  { key: "description", label: "Description" },
  { key: "credit", label: "Credit", render: (r) => r.credit ? "Rs " + r.credit.toLocaleString("en-IN") : "-" },
  { key: "debit", label: "Debit", render: (r) => r.debit ? "Rs " + r.debit.toLocaleString("en-IN") : "-" },
  { key: "balance", label: "Balance", render: (r) => "Rs " + r.balance.toLocaleString("en-IN") },
];

export default function Page() {
  return <ListPage title="Statement" subtitle="Account statement" apiUrl="/api/statement" columns={columns} />;
}
