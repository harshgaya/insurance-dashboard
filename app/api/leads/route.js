import { proxyResponse } from "@/lib/proxy";
import { leadsData } from "@/lib/dummyData";
export async function GET() { return proxyResponse({ rows: leadsData, total: leadsData.length }); }
