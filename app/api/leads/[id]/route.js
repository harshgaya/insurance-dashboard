import { proxyResponse } from "@/lib/proxy";
import { leadDetail, leadsData } from "@/lib/dummyData";
export async function GET(request, { params }) {
  const { id } = await params;
  const detail = leadDetail[id];
  if (detail) return proxyResponse(detail);
  const base = leadsData.find((l) => l.id === id);
  return proxyResponse({
    id,
    kycPending: true,
    owner: base?.customer || "Customer",
    carReg: base?.reg || "-",
    carModel: base?.vehicle || "-",
    insurer: base?.insurer || "-",
    planType: "Third Party",
    premium: base?.premium || 0,
    gst: 0,
    payable: base?.premium || 0,
    activityPoints: 0,
    addons: [],
  });
}
