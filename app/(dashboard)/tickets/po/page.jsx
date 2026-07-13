"use client";
import ListPage from "@/components/ListPage";
import { StatusCell } from "@/components/tables/DataTable";

const columns = [
  { key: "id", label: "Ticket ID" },
  { key: "policy", label: "Policy" },
  { key: "subject", label: "Subject" },
  { key: "created", label: "Created" },
  { key: "status", label: "Status", render: (r) => <StatusCell value={r.status} /> },
];

export default function Page() {
  return <ListPage title="PO Tickets" subtitle="Payout related tickets" apiUrl="/api/tickets/po" columns={columns} />;
}
