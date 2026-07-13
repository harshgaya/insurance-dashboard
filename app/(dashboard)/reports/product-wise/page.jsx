"use client";
import ListPage from "@/components/ListPage";
import { StatusCell } from "@/components/tables/DataTable";

const columns = [
  { key: "product", label: "Product" },
  { key: "policies", label: "Policies" },
  { key: "premium", label: "Premium", render: (r) => "Rs " + Number(r.premium).toLocaleString("en-IN") },
  { key: "share", label: "Share" },
];

export default function Page() {
  return <ListPage title="Product Wise" subtitle="Booking split by product" apiUrl="/api/reports/product-wise" columns={columns} />;
}
