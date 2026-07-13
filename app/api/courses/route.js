import { proxyResponse } from "@/lib/proxy";
import { courses } from "@/lib/dummyData";
export async function GET() { return proxyResponse({ rows: courses }); }
