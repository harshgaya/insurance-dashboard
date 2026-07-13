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
  return <ListPage title="Motor Request V2" subtitle="Offline motor insurance requests (V2 flow)" apiUrl="/api/offline/motor-v2" columns={columns} />;
}
