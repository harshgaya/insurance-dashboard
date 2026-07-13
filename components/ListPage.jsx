"use client";

import { usePageData } from "@/lib/usePageData";
import PageHeader from "@/components/ui/PageHeader";
import Loader from "@/components/ui/Loader";
import { Card } from "@/components/ui/Primitives";
import DataTable from "@/components/tables/DataTable";

// A reusable list page. Pass the API url and column config.
// The API returns { rows: [...] }.
// Every row is clickable and opens /record/[key] with full details,
// unless `detailBase` is set (then it opens /{detailBase}/[key]),
// or `disableRowClick` is true.
export default function ListPage({
  title,
  subtitle,
  apiUrl,
  columns,
  keyField = "id",
  actions,
  detailBase = "record",
  disableRowClick = false,
}) {
  const { data, loading, error } = usePageData(apiUrl);

  const rowHref = disableRowClick
    ? undefined
    : (row) => `/${detailBase}/${row[keyField]}`;

  return (
    <div>
      <PageHeader title={title} subtitle={subtitle} actions={actions} />
      <Card className="p-1">
        {loading ? (
          <Loader />
        ) : error ? (
          <div className="py-16 text-center text-sm text-[var(--red)]">{error}</div>
        ) : (
          <DataTable
            columns={columns}
            rows={data?.rows || []}
            keyField={keyField}
            rowHref={rowHref}
          />
        )}
      </Card>
    </div>
  );
}
