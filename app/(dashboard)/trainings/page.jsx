"use client";
import ListPage from "@/components/ListPage";
import { StatusCell } from "@/components/tables/DataTable";

const columns = [
  { key: "title", label: "Training" },
  { key: "chapters", label: "Chapters" },
  { key: "progress", label: "Progress" },
  { key: "status", label: "Status", render: (r) => <StatusCell value={r.status} /> },
];

export default function Page() {
  return <ListPage title="My Trainings" subtitle="Certification training progress" apiUrl="/api/trainings" columns={columns} />;
}
