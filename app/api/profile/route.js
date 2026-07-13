import { proxyResponse } from "@/lib/proxy";
import { profileData } from "@/lib/dummyData";
export async function GET() { return proxyResponse(profileData); }
