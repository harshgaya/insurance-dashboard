import { proxyResponse } from "@/lib/proxy";

// Field sets per product line for the quote form.
const forms = {
  car: {
    title: "Car Insurance",
    fields: [
      { name: "regNumber", label: "Car Registration Number", type: "text", placeholder: "KA02MG4987", required: true },
      { name: "makeModel", label: "Make & Model", type: "text", placeholder: "Tata Nano XM" },
      { name: "ownerName", label: "Owner Name", type: "text", placeholder: "Full name", required: true },
      { name: "mobile", label: "Mobile Number", type: "tel", placeholder: "10-digit mobile", required: true },
      { name: "prevPolicy", label: "Previous Policy Number", type: "text", placeholder: "Optional" },
    ],
  },
  "two-wheeler": {
    title: "Two Wheeler Insurance",
    fields: [
      { name: "regNumber", label: "Vehicle Registration Number", type: "text", placeholder: "KA41EU8630", required: true },
      { name: "makeModel", label: "Make & Model", type: "text", placeholder: "Honda Activa" },
      { name: "ownerName", label: "Owner Name", type: "text", required: true },
      { name: "mobile", label: "Mobile Number", type: "tel", required: true },
    ],
  },
  commercial: {
    title: "Commercial Vehicle Insurance",
    fields: [
      { name: "regNumber", label: "Vehicle Registration Number", type: "text", required: true },
      { name: "vehicleType", label: "Vehicle Type", type: "select", options: ["Goods Carrier", "Passenger Carrier", "Miscellaneous"], required: true },
      { name: "ownerName", label: "Owner Name", type: "text", required: true },
      { name: "mobile", label: "Mobile Number", type: "tel", required: true },
    ],
  },
  health: {
    title: "Health Insurance",
    fields: [
      { name: "ownerName", label: "Proposer Name", type: "text", required: true },
      { name: "age", label: "Age", type: "number", placeholder: "e.g. 32", required: true },
      { name: "members", label: "Members to Cover", type: "select", options: ["Self", "Self + Spouse", "Family Floater"], required: true },
      { name: "sumInsured", label: "Sum Insured", type: "select", options: ["Rs 5 Lakh", "Rs 10 Lakh", "Rs 25 Lakh"], required: true },
      { name: "mobile", label: "Mobile Number", type: "tel", required: true },
    ],
  },
  travel: {
    title: "Travel Insurance",
    fields: [
      { name: "ownerName", label: "Traveller Name", type: "text", required: true },
      { name: "destination", label: "Destination", type: "text", placeholder: "Country", required: true },
      { name: "days", label: "Trip Duration (days)", type: "number", required: true },
      { name: "mobile", label: "Mobile Number", type: "tel", required: true },
    ],
  },
  home: {
    title: "Home Insurance",
    fields: [
      { name: "ownerName", label: "Owner Name", type: "text", required: true },
      { name: "propertyType", label: "Property Type", type: "select", options: ["Apartment", "Independent House", "Villa"], required: true },
      { name: "sumInsured", label: "Sum Insured", type: "select", options: ["Rs 25 Lakh", "Rs 50 Lakh", "Rs 1 Crore"], required: true },
      { name: "mobile", label: "Mobile Number", type: "tel", required: true },
    ],
  },
  investment: {
    title: "Investment Plan",
    fields: [
      { name: "ownerName", label: "Investor Name", type: "text", required: true },
      { name: "age", label: "Age", type: "number", required: true },
      { name: "monthlyAmount", label: "Monthly Investment", type: "select", options: ["Rs 5,000", "Rs 10,000", "Rs 25,000"], required: true },
      { name: "mobile", label: "Mobile Number", type: "tel", required: true },
    ],
  },
  dollar: {
    title: "Dollar Based Investment",
    fields: [
      { name: "ownerName", label: "Investor Name", type: "text", required: true },
      { name: "amount", label: "Investment Amount (USD)", type: "number", required: true },
      { name: "mobile", label: "Mobile Number", type: "tel", required: true },
    ],
  },
  others: {
    title: "Other Insurance",
    fields: [
      { name: "ownerName", label: "Name", type: "text", required: true },
      { name: "category", label: "Category", type: "text", placeholder: "e.g. Marine, Pet", required: true },
      { name: "mobile", label: "Mobile Number", type: "tel", required: true },
    ],
  },
};

// Dummy quotes returned after the form step.
const quotesByProduct = {
  default: [
    { id: "q1", insurer: "Emerald General", plan: "Comprehensive", premium: 2094, gst: 377, idv: "Rs 3,20,000", coverage: "Own Damage + Third Party", rating: 4.4, bestValue: true },
    { id: "q2", insurer: "Slate Insurance", plan: "Third Party", premium: 1650, gst: 297, idv: "N/A", coverage: "Third Party only", rating: 4.1 },
    { id: "q3", insurer: "Northwind Assurance", plan: "Comprehensive", premium: 2380, gst: 428, idv: "Rs 3,45,000", coverage: "Own Damage + Third Party + Zero Dep", rating: 4.6 },
  ],
  health: [
    { id: "q1", insurer: "Emerald Health", plan: "Family Floater", premium: 12450, gst: 2241, idv: "Rs 10,00,000", coverage: "Hospitalization + Daycare", rating: 4.5, bestValue: true },
    { id: "q2", insurer: "Slate Care", plan: "Individual", premium: 8900, gst: 1602, idv: "Rs 5,00,000", coverage: "Hospitalization", rating: 4.2 },
    { id: "q3", insurer: "Northwind Health", plan: "Family Floater Plus", premium: 15200, gst: 2736, idv: "Rs 25,00,000", coverage: "Hospitalization + Wellness + OPD", rating: 4.7 },
  ],
};

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const product = searchParams.get("product") || "car";
  const step = searchParams.get("step");

  if (step === "quotes") {
    const quotes = quotesByProduct[product] || quotesByProduct.default;
    return proxyResponse({ quotes });
  }

  const form = forms[product] || forms.others;
  return proxyResponse({ product, ...form });
}

export async function POST(request) {
  const body = await request.json();
  // Simulate creating a policy on submit.
  return proxyResponse({
    ok: true,
    policyNumber: "POL-" + Math.floor(Math.random() * 900000 + 100000),
    received: body,
  }, 500);
}
