"use client";
import ListPage from "@/components/ListPage";
import { StatusCell } from "@/components/tables/DataTable";

const columns = [
  { key: "name", label: "Contest" },
  { key: "target", label: "Target" },
  { key: "period", label: "Period" },
  { key: "status", label: "Status", render: (r) => <StatusCell value={r.status} /> },
];

export default function Page() {
  return <ListPage title="Contests" subtitle="Live and past partner contests" apiUrl="/api/contests" columns={columns} />;
}
