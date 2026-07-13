import { proxyResponse } from "@/lib/proxy";
import { contests } from "@/lib/dummyData";
export async function GET() { return proxyResponse({ rows: contests }); }
