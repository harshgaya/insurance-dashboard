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
  return <ListPage title="New Investment Request" subtitle="Investment plan offline requests" apiUrl="/api/offline/life-investment" columns={columns} />;
}
