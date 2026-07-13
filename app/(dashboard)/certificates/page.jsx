"use client";
import ListPage from "@/components/ListPage";
import { StatusCell } from "@/components/tables/DataTable";

const columns = [
  { key: "name", label: "Certificate" },
  { key: "issued", label: "Issued" },
  { key: "validTill", label: "Valid Till" },
  { key: "status", label: "Status", render: (r) => <StatusCell value={r.status} /> },
];

export default function Page() {
  return <ListPage title="My Certificates" subtitle="Your POSP certificates" apiUrl="/api/certificates" columns={columns} />;
}
