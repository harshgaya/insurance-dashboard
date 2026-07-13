import { proxyResponse } from "@/lib/proxy";
import { tickets } from "@/lib/dummyData";
export async function GET() { return proxyResponse({ rows: tickets.endorsement }); }
