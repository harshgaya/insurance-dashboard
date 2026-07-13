import { proxyResponse } from "@/lib/proxy";
import { poGrid } from "@/lib/dummyData";
export async function GET() { return proxyResponse({ rows: poGrid.health }); }
