"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { fetchJson } from "@/lib/api";
import Loader, { InlineLoader } from "@/components/ui/Loader";
import { Card, Badge } from "@/components/ui/Primitives";
import {
  FiChevronLeft,
  FiCheck,
  FiStar,
  FiShield,
  FiCheckCircle,
  FiDownload,
} from "react-icons/fi";

const STEPS = ["Details", "Quotes", "Review", "Done"];

function inr(n) {
  return "Rs " + Number(n || 0).toLocaleString("en-IN");
}

function Stepper({ current }) {
  return (
    <div className="mb-6 flex items-center">
      {STEPS.map((label, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <div key={label} className="flex flex-1 items-center last:flex-none">
            <div className="flex flex-col items-center">
              <span
                className={`grid h-9 w-9 place-items-center rounded-full text-sm font-semibold transition-colors ${
                  done
                    ? "bg-brand text-white"
                    : active
                    ? "border-2 border-brand bg-brandl text-brand"
                    : "border-2 border-bd bg-white text-muted"
                }`}
              >
                {done ? <FiCheck size={16} /> : i + 1}
              </span>
              <span className={`mt-1 text-xs ${active || done ? "font-medium text-ink" : "text-muted"}`}>
                {label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`mx-2 h-0.5 flex-1 ${done ? "bg-brand" : "bg-bd"}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function QuoteFlow({ product, title }) {
  const [step, setStep] = useState(0);
  const [config, setConfig] = useState(null);
  const [form, setForm] = useState({});
  const [quotes, setQuotes] = useState(null);
  const [selected, setSelected] = useState(null);
  const [loadingQuotes, setLoadingQuotes] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    fetchJson(`/api/quote?product=${product}`)
      .then((d) => setConfig(d))
      .catch(() => setConfig({ fields: [] }));
  }, [product]);

  function update(name, value) {
    setForm((f) => ({ ...f, [name]: value }));
  }

  const requiredMissing =
    config?.fields?.some((f) => f.required && !form[f.name]) ?? true;

  async function goToQuotes() {
    setLoadingQuotes(true);
    setStep(1);
    try {
      const d = await fetchJson(`/api/quote?product=${product}&step=quotes`);
      setQuotes(d.quotes);
    } finally {
      setLoadingQuotes(false);
    }
  }

  function pickQuote(q) {
    setSelected(q);
    setStep(2);
  }

  async function pay() {
    setSubmitting(true);
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ product, form, quote: selected }),
      });
      const d = await res.json();
      setResult(d);
      setStep(3);
    } finally {
      setSubmitting(false);
    }
  }

  if (!config) return <Loader label="Loading quote form" />;

  return (
    <div className="mx-auto max-w-3xl">
      <Link href="/sell-now" className="mb-4 inline-flex items-center gap-1 text-sm text-brand">
        <FiChevronLeft size={16} /> Back to products
      </Link>

      <h1 className="mb-1 text-xl font-semibold text-ink">{config.title || title}</h1>
      <p className="mb-6 text-sm text-muted">Complete the steps to issue a policy.</p>

      <Stepper current={step} />

      {/* Step 0: Details form */}
      {step === 0 && (
        <Card className="p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            {config.fields.map((f) => (
              <div key={f.name} className={f.type === "select" || f.name === "address" ? "sm:col-span-2" : ""}>
                <label className="mb-1 block text-sm font-medium text-ink">
                  {f.label} {f.required && <span className="text-[var(--red)]">*</span>}
                </label>
                {f.type === "select" ? (
                  <select
                    value={form[f.name] || ""}
                    onChange={(e) => update(f.name, e.target.value)}
                    className="w-full rounded-lg border border-bd px-3 py-2.5 text-sm outline-none focus:border-brand"
                  >
                    <option value="">Select</option>
                    {f.options.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    type={f.type}
                    value={form[f.name] || ""}
                    onChange={(e) => update(f.name, e.target.value)}
                    placeholder={f.placeholder || ""}
                    className="w-full rounded-lg border border-bd px-3 py-2.5 text-sm outline-none focus:border-brand"
                  />
                )}
              </div>
            ))}
          </div>
          <button
            onClick={goToQuotes}
            disabled={requiredMissing}
            className="mt-6 rounded-lg bg-brand px-6 py-2.5 text-sm font-semibold text-white hover:bg-brandd disabled:opacity-50"
          >
            View Quotes
          </button>
        </Card>
      )}

      {/* Step 1: Quotes */}
      {step === 1 && (
        <div className="space-y-3">
          {loadingQuotes || !quotes ? (
            <Card className="p-6">
              <InlineLoader />
              <p className="text-center text-sm text-muted">Fetching best quotes...</p>
            </Card>
          ) : (
            quotes.map((q) => (
              <Card key={q.id} className="p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-lg bg-brandl text-brand">
                      <FiShield size={20} />
                    </span>
                    <div>
                      <p className="flex items-center gap-2 font-semibold text-ink">
                        {q.insurer}
                        {q.bestValue && <Badge tone="green">Best value</Badge>}
                      </p>
                      <p className="text-sm text-muted">{q.plan} - {q.coverage}</p>
                      <p className="mt-1 flex items-center gap-1 text-xs text-amber-600">
                        <FiStar size={12} className="fill-current" /> {q.rating} - IDV {q.idv}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-lg font-semibold text-ink">{inr(q.premium + q.gst)}</p>
                      <p className="text-xs text-muted">incl. GST</p>
                    </div>
                    <button
                      onClick={() => pickQuote(q)}
                      className="rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brandd"
                    >
                      Select
                    </button>
                  </div>
                </div>
              </Card>
            ))
          )}
          <button onClick={() => setStep(0)} className="text-sm text-muted hover:text-ink">
            Edit details
          </button>
        </div>
      )}

      {/* Step 2: Review + Pay */}
      {step === 2 && selected && (
        <Card className="overflow-hidden">
          <div className="bg-brand px-6 py-5 text-white">
            <p className="text-xs font-semibold uppercase tracking-wide text-white/70">
              {selected.insurer}
            </p>
            <p className="text-lg font-semibold">{selected.plan}</p>
          </div>
          <div className="space-y-4 p-6">
            <div className="space-y-2 text-sm">
              <Row label="Coverage" value={selected.coverage} />
              <Row label="IDV" value={selected.idv} />
              <Row label="Premium" value={inr(selected.premium)} />
              <Row label="GST @18%" value={inr(selected.gst)} />
              <div className="flex justify-between border-t border-bd pt-2 text-base font-bold text-ink">
                <span>Total payable</span>
                <span>{inr(selected.premium + selected.gst)}</span>
              </div>
            </div>

            <div className="rounded-lg bg-bg p-4 text-sm">
              <p className="mb-2 font-medium text-ink">Proposer details</p>
              {Object.entries(form).map(([k, v]) => (
                <div key={k} className="flex justify-between py-0.5 text-muted">
                  <span className="capitalize">{k.replace(/([A-Z])/g, " $1")}</span>
                  <span className="text-ink">{v}</span>
                </div>
              ))}
            </div>

            <label className="flex items-start gap-2 text-xs text-muted">
              <input type="checkbox" defaultChecked className="mt-0.5" />
              <span>I confirm the details are correct and agree to the terms.</span>
            </label>

            <div className="flex gap-3">
              <button onClick={() => setStep(1)} className="rounded-lg border border-bd px-5 py-2.5 text-sm font-medium text-muted hover:bg-bg">
                Back
              </button>
              <button
                onClick={pay}
                disabled={submitting}
                className="flex-1 rounded-lg bg-brand py-2.5 text-sm font-semibold text-white hover:bg-brandd disabled:opacity-60"
              >
                {submitting ? "Processing..." : `Pay ${inr(selected.premium + selected.gst)}`}
              </button>
            </div>
          </div>
        </Card>
      )}

      {/* Step 3: Success */}
      {step === 3 && result && (
        <Card className="p-8 text-center">
          <span className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-[var(--green-light)] text-[var(--green)]">
            <FiCheckCircle size={34} />
          </span>
          <h2 className="text-lg font-semibold text-ink">Policy issued successfully</h2>
          <p className="mt-1 text-sm text-muted">
            {selected.insurer} - {selected.plan}
          </p>
          <div className="mx-auto mt-5 max-w-xs rounded-lg bg-bg p-4 text-sm">
            <div className="flex justify-between py-1">
              <span className="text-muted">Policy Number</span>
              <span className="font-semibold text-ink">{result.policyNumber}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-muted">Amount Paid</span>
              <span className="font-semibold text-ink">{inr(selected.premium + selected.gst)}</span>
            </div>
          </div>
          <div className="mt-6 flex justify-center gap-3">
            <button className="flex items-center gap-1.5 rounded-lg border border-bd px-4 py-2.5 text-sm font-medium text-ink hover:bg-bg">
              <FiDownload size={15} /> Download Policy
            </button>
            <Link href="/dashboard" className="rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brandd">
              Go to Dashboard
            </Link>
          </div>
        </Card>
      )}
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between">
      <span className="text-muted">{label}</span>
      <span className="font-medium text-ink">{value}</span>
    </div>
  );
}
