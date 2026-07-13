import { proxyResponse } from "@/lib/proxy";
import { knowledge } from "@/lib/dummyData";
export async function GET() { return proxyResponse({ rows: knowledge["regional-videos"] || [] }); }
