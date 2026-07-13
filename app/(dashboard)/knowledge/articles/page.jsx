"use client";
import ListPage from "@/components/ListPage";
import { StatusCell } from "@/components/tables/DataTable";

const columns = [
  { key: "title", label: "Title" },
  { key: "category", label: "Category" },
  { key: "date", label: "Date" },
  { key: "action", label: "", render: () => <a className="text-brand text-sm font-medium" href="#">Open</a> },
];

export default function Page() {
  return <ListPage title="Articles" subtitle="Guides and how-to articles" apiUrl="/api/knowledge/articles" columns={columns} />;
}
