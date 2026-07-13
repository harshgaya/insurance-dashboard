"use client";

import { usePageData } from "@/lib/usePageData";
import Loader from "@/components/ui/Loader";
import PageHeader from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Primitives";
import { FiMapPin, FiFileText, FiUser } from "react-icons/fi";
import { LuBanknote } from "react-icons/lu";

function Row({ label, value }) {
  return (
    <div className="flex justify-between gap-4 py-2">
      <span className="text-sm text-muted">{label}</span>
      <span className="text-right text-sm font-medium text-ink">{value || "-"}</span>
    </div>
  );
}

export default function ProfilePage() {
  const { data, loading, error } = usePageData("/api/profile");

  if (loading) return <Loader label="Loading profile" />;
  if (error) return <p className="py-16 text-center text-[var(--red)]">{error}</p>;

  const { basic, address, documents, name, code } = data;

  return (
    <div>
      <PageHeader title="My Profile" subtitle={`Last login ${data.lastLogin}`} />

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="space-y-5">
          <Card className="overflow-hidden">
            <div className="flex items-center gap-4 bg-gradient-to-r from-brand to-purple-500 p-5 text-white">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-white/20">
                <FiUser size={26} />
              </span>
              <div>
                <p className="text-lg font-semibold">{name}</p>
                <p className="text-sm text-white/80">{code}</p>
              </div>
            </div>
            <div className="p-5">
              <h3 className="mb-2 flex items-center gap-2 font-semibold text-ink">
                <FiFileText size={16} /> Basic Info
              </h3>
              <div className="divide-y divide-bd">
                <Row label="Father's Name" value={basic.fatherName} />
                <Row label="Date of Birth" value={basic.dob} />
                <Row label="Gender" value={basic.gender} />
                <Row label="Registered Number" value={basic.registeredNumber} />
                <Row label="Registered Email ID" value={basic.email} />
                <Row label="Business Unit" value={basic.businessUnit} />
                <Row label="RM Referral Code" value={basic.rmReferralCode} />
                <Row label="PAN Number" value={basic.pan} />
              </div>
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="mb-2 font-semibold text-ink">My Documents</h3>
            <ol className="list-decimal space-y-1 pl-5">
              {documents.map((d) => (
                <li key={d}>
                  <a href="#" className="text-sm text-brand hover:underline">{d}</a>
                </li>
              ))}
            </ol>
          </Card>
        </div>

        <div className="space-y-5">
          <Card className="p-5">
            <h3 className="mb-2 flex items-center gap-2 font-semibold text-ink">
              <FiMapPin size={16} /> Address
            </h3>
            <div className="divide-y divide-bd">
              <Row label="Address Line" value={address.line} />
              <Row label="City" value={address.city} />
              <Row label="State" value={address.state} />
              <Row label="PIN" value={address.pin} />
              <Row label="Registered Document Type" value={address.docType} />
              <Row label="Registered Document No." value={address.docNo} />
            </div>
          </Card>

          {["Bank Details", "GST Details", "MSME Details", "Related Party Declaration", "Affidavit Details"].map((s) => (
            <Card key={s} className="flex items-center justify-between p-5">
              <span className="flex items-center gap-2 font-semibold text-ink">
                <LuBanknote size={16} /> {s}
              </span>
              <span className="text-sm text-muted">View</span>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
