import { proxyResponse } from "@/lib/proxy";
import { statement } from "@/lib/dummyData";
export async function GET() { return proxyResponse({ rows: statement }); }
