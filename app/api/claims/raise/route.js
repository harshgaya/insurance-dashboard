import { proxyResponse } from "@/lib/proxy";
export async function GET() { return proxyResponse({ insurers: ["Zuno","Bajaj General","Royal Sundaram","HDFC Ergo","ICICI Lombard"], products: ["Motor"] }); }
export async function POST(request) {
  const body = await request.json();
  return proxyResponse({ ok: true, ticketId: "CLM-" + Math.floor(Math.random()*9000+1000), received: body }, 300);
}
