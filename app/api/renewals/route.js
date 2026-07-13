import { proxyResponse } from "@/lib/proxy";
import { renewals } from "@/lib/dummyData";
export async function GET() { return proxyResponse({ rows: renewals }); }
