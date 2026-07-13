"use client";
import ListPage from "@/components/ListPage";
import { StatusCell } from "@/components/tables/DataTable";

const columns = [
  { key: "id", label: "Renewal ID" },
  { key: "customer", label: "Customer" },
  { key: "product", label: "Product" },
  { key: "insurer", label: "Insurer" },
  { key: "dueDate", label: "Due Date" },
  { key: "premium", label: "Premium", render: (r) => "Rs " + Number(r.premium).toLocaleString("en-IN") },
  { key: "status", label: "Status", render: (r) => <StatusCell value={r.status} /> },
];

export default function Page() {
  return <ListPage title="Renewals" subtitle="Upcoming policy renewals" apiUrl="/api/renewals" columns={columns} />;
}
