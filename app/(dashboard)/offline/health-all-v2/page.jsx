"use client";
import ListPage from "@/components/ListPage";
import { StatusCell } from "@/components/tables/DataTable";

const columns = [
  { key: "id", label: "Request ID" },
  { key: "customer", label: "Customer" },
  { key: "product", label: "Product" },
  { key: "insurer", label: "Insurer" },
  { key: "created", label: "Created On" },
  { key: "status", label: "Status", render: (r) => <StatusCell value={r.status} /> },
];

export default function Page() {
  return <ListPage title="All Health Request (v2)" subtitle="Health offline requests (V2 flow)" apiUrl="/api/offline/health-all-v2" columns={columns} />;
}
