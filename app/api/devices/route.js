import { proxyResponse } from "@/lib/proxy";
import { devices } from "@/lib/dummyData";
export async function GET() { return proxyResponse({ rows: devices }); }
