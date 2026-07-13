import { proxyResponse } from "@/lib/proxy";
import { certificates } from "@/lib/dummyData";
export async function GET() { return proxyResponse({ rows: certificates }); }
