import { proxyResponse } from "@/lib/proxy";
import { reports } from "@/lib/dummyData";
export async function GET() { return proxyResponse({ rows: reports.productWise }); }
