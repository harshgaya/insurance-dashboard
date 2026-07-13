"use client";

import { useState } from "react";
import { usePageData } from "@/lib/usePageData";
import Loader from "@/components/ui/Loader";
import PageHeader from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Primitives";
import { FiCheckCircle } from "react-icons/fi";

export default function RaiseClaimPage() {
  const { data, loading, error } = usePageData("/api/claims/raise");
  const [form, setForm] = useState({ policy: "", product: "Motor", insurer: "", details: "" });
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  function update(k, v) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function submit() {
    setSubmitting(true);
    setResult(null);
    try {
      const res = await fetch("/api/claims/raise", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const d = await res.json();
      setResult(d.ticketId);
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <Loader label="Loading form" />;
  if (error) return <p className="py-16 text-center text-[var(--red)]">{error}</p>;

  return (
    <div>
      <PageHeader title="Raise New Claim" subtitle="Submit a new motor claim request" />

      {result && (
        <div className="mb-5 flex items-center gap-2 rounded-lg bg-[var(--green-light)] px-4 py-3 text-sm text-[var(--green)]">
          <FiCheckCircle /> Claim raised. Ticket ID: <span className="font-semibold">{result}</span>
        </div>
      )}

      <Card className="max-w-2xl p-6">
        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-ink">Policy Number</label>
            <input
              value={form.policy}
              onChange={(e) => update("policy", e.target.value)}
              placeholder="Enter policy number"
              className="w-full rounded-lg border border-bd px-3 py-2.5 text-sm outline-none focus:border-brand"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-ink">Product</label>
              <select
                value={form.product}
                onChange={(e) => update("product", e.target.value)}
                className="w-full rounded-lg border border-bd px-3 py-2.5 text-sm outline-none focus:border-brand"
              >
                {data.products.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-ink">Insurer</label>
              <select
                value={form.insurer}
                onChange={(e) => update("insurer", e.target.value)}
                className="w-full rounded-lg border border-bd px-3 py-2.5 text-sm outline-none focus:border-brand"
              >
                <option value="">Select insurer</option>
                {data.insurers.map((i) => (
                  <option key={i}>{i}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-ink">Claim Details</label>
            <textarea
              value={form.details}
              onChange={(e) => update("details", e.target.value)}
              rows={4}
              placeholder="Describe the claim"
              className="w-full rounded-lg border border-bd px-3 py-2.5 text-sm outline-none focus:border-brand"
            />
          </div>
          <button
            onClick={submit}
            disabled={submitting || !form.policy}
            className="rounded-lg bg-brand px-6 py-2.5 text-sm font-semibold text-white hover:bg-brandd disabled:opacity-60"
          >
            {submitting ? "Submitting..." : "Raise Claim"}
          </button>
        </div>
      </Card>
    </div>
  );
}
