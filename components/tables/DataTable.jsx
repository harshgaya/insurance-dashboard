"use client";

import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/Primitives";
import { FiChevronRight } from "react-icons/fi";

// columns: [{ key, label, render? }]
// rowHref: (row) => string  -> makes the whole row clickable
export default function DataTable({ columns, rows, keyField = "id", rowHref }) {
  const router = useRouter();

  if (!rows || rows.length === 0) {
    return <div className="py-16 text-center text-sm text-muted">No records found</div>;
  }

  const clickable = typeof rowHref === "function";

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-bd text-xs uppercase tracking-wide text-muted">
            {columns.map((c) => (
              <th key={c.key} className="whitespace-nowrap px-4 py-3 font-semibold">
                {c.label}
              </th>
            ))}
            {clickable && <th className="px-4 py-3" />}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const href = clickable ? rowHref(row) : null;
            return (
              <tr
                key={row[keyField]}
                onClick={href ? () => router.push(href) : undefined}
                className={`border-b border-bd/70 transition-colors hover:bg-bg/60 ${
                  clickable ? "cursor-pointer" : ""
                }`}
              >
                {columns.map((c) => (
                  <td key={c.key} className="whitespace-nowrap px-4 py-3 text-ink">
                    {c.render ? c.render(row) : row[c.key]}
                  </td>
                ))}
                {clickable && (
                  <td className="px-4 py-3 text-right text-muted">
                    <FiChevronRight size={16} />
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function StatusCell({ value }) {
  const map = {
    "Policy Issued": "green",
    "Case Closed": "red",
    Approved: "green",
    Pending: "amber",
    Active: "blue",
    Completed: "green",
    Rejected: "red",
    "In Progress": "amber",
    Open: "blue",
    Resolved: "green",
    Paid: "green",
    Certified: "green",
  };
  return <Badge tone={map[value] || "neutral"}>{value}</Badge>;
}
