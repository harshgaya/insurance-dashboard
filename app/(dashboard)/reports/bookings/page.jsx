"use client";
import ListPage from "@/components/ListPage";
import { StatusCell } from "@/components/tables/DataTable";

const columns = [
  { key: "id", label: "Booking ID" },
  { key: "customer", label: "Customer" },
  { key: "product", label: "Product" },
  { key: "premium", label: "Premium", render: (r) => "Rs " + Number(r.premium).toLocaleString("en-IN") },
  { key: "bookingDate", label: "Booking Date" },
  { key: "status", label: "Status", render: (r) => <StatusCell value={r.status} /> },
];

export default function Page() {
  return <ListPage title="Bookings" subtitle="All policy bookings" apiUrl="/api/reports/bookings" columns={columns} />;
}
