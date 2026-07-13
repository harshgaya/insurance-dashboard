"use client";

import { usePageData } from "@/lib/usePageData";
import Loader from "@/components/ui/Loader";
import PageHeader from "@/components/ui/PageHeader";
import { Card, Badge } from "@/components/ui/Primitives";
import { FiMonitor, FiSmartphone } from "react-icons/fi";

export default function DevicesPage() {
  const { data, loading, error } = usePageData("/api/devices");

  return (
    <div>
      <PageHeader title="Logged-in Devices" subtitle="Devices with access to your account" />
      {loading ? (
        <Loader label="Loading devices" />
      ) : error ? (
        <p className="py-16 text-center text-[var(--red)]">{error}</p>
      ) : (
        <div className="space-y-3">
          {data.rows.map((d) => {
            const Icon = d.device.toLowerCase().includes("app") || d.device.toLowerCase().includes("iphone") ? FiSmartphone : FiMonitor;
            return (
              <Card key={d.id} className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-lg bg-brandl text-brand">
                    <Icon size={20} />
                  </span>
                  <div>
                    <p className="flex items-center gap-2 font-medium text-ink">
                      {d.device}
                      {d.current && <Badge tone="green">This device</Badge>}
                    </p>
                    <p className="text-sm text-muted">
                      {d.location} - last active {d.lastActive}
                    </p>
                  </div>
                </div>
                {!d.current && (
                  <button className="rounded-lg border border-[var(--red)] px-3 py-1.5 text-sm font-medium text-[var(--red)] hover:bg-[var(--red-light)]">
                    Log out
                  </button>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
