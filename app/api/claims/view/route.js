import { proxyResponse } from "@/lib/proxy";
import { claims } from "@/lib/dummyData";
export async function GET() { return proxyResponse({ rows: claims.view }); }
