import { proxyResponse } from "@/lib/proxy";
import { dashboardData } from "@/lib/dummyData";
export async function GET() { return proxyResponse({ categories: dashboardData.sellCategories }); }
