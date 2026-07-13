import { proxyResponse } from "@/lib/proxy";
import { rmSupport } from "@/lib/dummyData";
export async function GET() { return proxyResponse(rmSupport); }
