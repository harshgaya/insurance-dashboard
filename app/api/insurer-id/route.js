import { proxyResponse } from "@/lib/proxy";
import { insurerId } from "@/lib/dummyData";
export async function GET() { return proxyResponse(insurerId); }
