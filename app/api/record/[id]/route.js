import { proxyResponse } from "@/lib/proxy";
import * as data from "@/lib/dummyData";

// Flattens all list-style datasets into a lookup so any row can open a detail view.
function buildIndex() {
  const index = {};

  const push = (source, rows, keyField = "id") => {
    if (!Array.isArray(rows)) return;
    rows.forEach((r) => {
      const key = r[keyField] || r.id || r.ticketId || r.policy;
      if (key) index[String(key)] = { source, record: r };
    });
  };

  push("leads", data.leadsData);
  push("renewals", data.renewals);
  push("contests", data.contests);
  push("trainings", data.trainings);
  push("certificates", data.certificates);
  push("statement", data.statement);
  push("devices", data.devices);
  push("courses", data.courses);
  push("reports/bookings", data.reports.bookings);
  push("reports/productWise", data.reports.productWise);
  push("tickets/endorsement", data.tickets.endorsement);
  push("tickets/po", data.tickets.po);
  push("claims", data.claims.view);
  push("poGrid/motor", data.poGrid.motor);
  push("poGrid/health", data.poGrid.health);
  Object.entries(data.offlineRequests).forEach(([k, rows]) => push(`offline/${k}`, rows));
  Object.entries(data.knowledge).forEach(([k, rows]) => push(`knowledge/${k}`, rows));

  return index;
}

export async function GET(request, { params }) {
  const { id } = await params;
  const index = buildIndex();
  const found = index[String(id)];

  if (!found) {
    return proxyResponse({ error: "Record not found", id }, 300);
  }

  return proxyResponse({
    id,
    source: found.source,
    record: found.record,
  });
}
