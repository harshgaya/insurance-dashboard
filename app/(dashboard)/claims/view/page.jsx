"use client";
import ListPage from "@/components/ListPage";
import { StatusCell } from "@/components/tables/DataTable";

const columns = [
  { key: "id", label: "Claim ID" },
  { key: "policy", label: "Policy" },
  { key: "customer", label: "Customer" },
  { key: "product", label: "Product" },
  { key: "claimDate", label: "Claim Date" },
  { key: "status", label: "Status", render: (r) => <StatusCell value={r.status} /> },
];

export default function Page() {
  return <ListPage title="View Requests" subtitle="Motor claim requests" apiUrl="/api/claims/view" columns={columns} />;
}
