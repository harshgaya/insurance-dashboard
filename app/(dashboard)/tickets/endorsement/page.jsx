"use client";
import ListPage from "@/components/ListPage";
import { StatusCell } from "@/components/tables/DataTable";

const columns = [
  { key: "id", label: "Ticket ID" },
  { key: "policy", label: "Policy" },
  { key: "type", label: "Type" },
  { key: "subject", label: "Subject" },
  { key: "created", label: "Created" },
  { key: "status", label: "Status", render: (r) => <StatusCell value={r.status} /> },
];

export default function Page() {
  return <ListPage title="Endorsement & Other" subtitle="Endorsement and service tickets" apiUrl="/api/tickets/endorsement" columns={columns} />;
}
