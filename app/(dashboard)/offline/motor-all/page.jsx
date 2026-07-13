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
  return <ListPage title="All Motor Requests" subtitle="Every motor offline quote request" apiUrl="/api/offline/motor-all" columns={columns} />;
}
