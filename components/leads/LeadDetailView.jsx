"use client";

import Link from "next/link";
import { usePageData } from "@/lib/usePageData";
import Loader from "@/components/ui/Loader";
import { Card } from "@/components/ui/Primitives";
import { FiChevronLeft, FiAlertCircle, FiEdit2 } from "react-icons/fi";

function inr(n) {
  return "Rs " + Number(n || 0).toLocaleString("en-IN");
}

function Field({ label, value }) {
  return (
    <div>
      <p className="text-xs text-muted">{label}</p>
      <p className="mt-0.5 text-sm font-medium text-ink">{value || "-"}</p>
    </div>
  );
}

export default function LeadDetailView({ id }) {
  const { data, loading, error } = usePageData(`/api/leads/${id}`);

  if (loading) return <Loader label="Loading lead" />;
  if (error) return <p className="py-16 text-center text-[var(--red)]">{error}</p>;

  return (
    <div>
      <Link href="/leads" className="mb-4 inline-flex items-center gap-1 text-sm text-brand">
        <FiChevronLeft size={16} /> Back to leads
      </Link>

      {data.kycPending && (
        <div className="mb-5 flex items-center justify-between rounded-xl bg-gradient-to-r from-amber-500 to-orange-400 px-5 py-4 text-white">
          <div className="flex items-center gap-3">
            <FiAlertCircle size={22} />
            <div>
              <p className="font-semibold">Your KYC verification is pending</p>
              <p className="text-sm text-white/90">Complete your KYC to make payment.</p>
            </div>
          </div>
          <button className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-brand">
            Verify KYC
          </button>
        </div>
      )}

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <Card className="p-5">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">
                Critical details
              </h3>
              <button className="flex items-center gap-1 text-sm text-brand">
                <FiEdit2 size={14} /> Edit
              </button>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Owner Name" value={data.owner} />
              <Field label="Contact Number" value={data.contact} />
              <Field label="Email ID" value={data.email} />
              <Field label="Address" value={data.address} />
              <Field label="Car Registration Number" value={data.carReg} />
              <Field label="Car Make & Model" value={data.carModel} />
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted">
              Other details
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Previous Insurer" value={data.prevInsurer} />
              <Field label="Previous Policy Number" value={data.prevPolicy} />
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted">
              PAN verification
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs text-muted">PAN Number</label>
                <input className="w-full rounded-lg border border-bd px-3 py-2.5 text-sm outline-none focus:border-brand" placeholder="Enter PAN" />
              </div>
              <div>
                <label className="mb-1 block text-xs text-muted">Date of Birth</label>
                <input type="date" className="w-full rounded-lg border border-bd px-3 py-2.5 text-sm outline-none focus:border-brand" />
              </div>
            </div>
            <button className="mt-4 rounded-lg bg-brand px-6 py-2.5 text-sm font-semibold text-white hover:bg-brandd">
              Verify
            </button>
          </Card>
        </div>

        {/* Payment summary */}
        <div>
          <Card className="overflow-hidden">
            <div className="bg-brand px-5 py-4 text-white">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-white/70">
                {data.insurer}
              </p>
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-white/80">Plan type</span>
                  <span className="font-semibold">{data.planType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/80">Premium Amount</span>
                  <span>{inr(data.premium)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/80">GST @18%</span>
                  <span>+ {inr(data.gst)}</span>
                </div>
                <div className="mt-2 flex justify-between border-t border-white/20 pt-2 text-base font-bold text-amber-300">
                  <span>You'll Pay</span>
                  <span>{inr(data.payable)}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4 p-5">
              {data.activityPoints > 0 && (
                <div className="flex items-center justify-between rounded-lg bg-amber-50 px-3 py-2 text-sm">
                  <span className="text-muted">Activity Points</span>
                  <span className="font-semibold text-amber-600">{data.activityPoints}</span>
                </div>
              )}
              <label className="flex items-start gap-2 text-xs text-muted">
                <input type="checkbox" defaultChecked className="mt-0.5" />
                <span>I agree to the Terms & Conditions and confirm the details above.</span>
              </label>
              <button className="w-full rounded-lg bg-brand py-3 text-sm font-semibold text-white hover:bg-brandd">
                Pay Securely
              </button>

              {data.addons?.length > 0 && (
                <div>
                  <p className="mb-2 text-xs font-semibold text-ink">Add-on covers</p>
                  <div className="grid grid-cols-2 gap-2">
                    {data.addons.map((a) => (
                      <div key={a.label} className="rounded-lg border border-bd px-3 py-2">
                        <p className="text-xs text-ink">{a.label}</p>
                        <p className="text-sm font-semibold text-brand">{inr(a.price)}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
