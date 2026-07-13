import { proxyResponse } from "@/lib/proxy";
import { irdaCommission } from "@/lib/dummyData";
export async function GET() { return proxyResponse(irdaCommission); }
