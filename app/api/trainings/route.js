import { proxyResponse } from "@/lib/proxy";
import { trainings } from "@/lib/dummyData";
export async function GET() { return proxyResponse({ rows: trainings }); }
