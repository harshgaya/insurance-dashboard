"use client";
import ListPage from "@/components/ListPage";
import { StatusCell } from "@/components/tables/DataTable";

const columns = [
  { key: "insurer", label: "Insurer" },
  { key: "product", label: "Product" },
  { key: "payout", label: "Payout" },
  { key: "category", label: "Category" },
];

export default function Page() {
  return <ListPage title="Health PO Grid" subtitle="Health payout grid by insurer" apiUrl="/api/po-grid/health" columns={columns} />;
}
