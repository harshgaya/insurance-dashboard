import { proxyResponse } from "@/lib/proxy";
import { offlineRequests } from "@/lib/dummyData";
export async function GET() { return proxyResponse({ rows: offlineRequests["life-investment"] || [] }); }
