"use client";

import { usePageData } from "@/lib/usePageData";
import Loader from "@/components/ui/Loader";
import PageHeader from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Primitives";
import { FiBookOpen, FiChevronRight } from "react-icons/fi";

export default function CoursesPage() {
  const { data, loading, error } = usePageData("/api/courses");

  return (
    <div>
      <PageHeader
        title="All Courses"
        subtitle="Complete the training and certification exam to sell in each category."
      />
      {loading ? (
        <Loader label="Loading courses" />
      ) : error ? (
        <p className="py-16 text-center text-[var(--red)]">{error}</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.rows.map((c) => (
            <Card key={c.id} className="overflow-hidden">
              <div className="grid h-40 place-items-center bg-gradient-to-br from-brand to-brandd text-white">
                <FiBookOpen size={48} className="opacity-80" />
              </div>
              <div className="p-5">
                <p className="flex items-center gap-1 text-xs text-muted">
                  <FiBookOpen size={13} /> {c.chapters} chapters
                </p>
                <h3 className="mt-2 font-semibold text-brand">{c.title}</h3>
                <button className="mt-4 flex w-full items-center justify-center gap-1 rounded-lg border border-bd py-2.5 text-sm font-medium text-ink hover:bg-bg">
                  {c.status} <FiChevronRight size={14} />
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
