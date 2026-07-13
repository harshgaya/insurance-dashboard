// All dummy data lives here. Each proxy API imports what it needs.
// When the real DB is wired, replace these with actual queries and keep the shape.

export const dashboardData = {
  banner: "Please check your email for a verification link to complete setup.",
  sellCategories: [
    { key: "car", label: "Car", icon: "car" },
    { key: "two-wheeler", label: "Two Wheeler", icon: "bike" },
    { key: "commercial", label: "Commercial", icon: "truck" },
    { key: "home", label: "Home Insurance", icon: "home" },
    { key: "travel", label: "Travel", icon: "plane", badge: "NEW" },
    { key: "health", label: "Health", icon: "health" },
    { key: "investment", label: "Investment 2.0", icon: "money", tag: "GET Rs 500" },
    { key: "dollar", label: "Dollar Based Investment", icon: "dollar" },
    { key: "others", label: "Others", icon: "grid" },
  ],
  performance: {
    totalPolicies: 16,
    totalPremium: 324103,
    byProduct: [
      { label: "Car", policies: 3, premium: 20590 },
      { label: "Two Wheeler", policies: 5, premium: 8834 },
      { label: "Commercial", policies: 8, premium: 294679 },
    ],
  },
  offlineRequests: [
    { id: "PBO-R3006690", type: "commercial", status: "Policy Issued" },
    { id: "PBO2994119", type: "car", status: "Case Closed" },
    { id: "PBO2188654", type: "commercial", status: "Case Closed" },
    { id: "PBO2188651", type: "commercial", status: "Case Closed" },
    { id: "PBO2177721", type: "car", status: "Case Closed" },
  ],
  leadsPreview: [
    { id: "1129532426", name: "pavan kumar m r", type: "car" },
    { id: "1129645236", name: "pavan kumar m r", type: "car" },
    { id: "1129811799", name: "MURTHY P", type: "two-wheeler" },
    { id: "1130367119", name: "SURYA KUMAR B", type: "commercial" },
    { id: "1130530926", name: "pavan kumar m r", type: "car" },
  ],
};

export const leadsData = [
  {
    id: "1250663155",
    reg: "KA02MG4987",
    customer: "PALLAVI SHANKARAPPA N",
    vehicle: "TATA NANO",
    product: "Car",
    insurer: "Zuno",
    premium: null,
    stage: "Continue Journey",
    expiresToday: true,
  },
  {
    id: "1250662149",
    reg: "KA05NC2317",
    customer: "pavan kumar m r",
    vehicle: "",
    product: "Car",
    insurer: "",
    premium: null,
    stage: "Continue Journey",
    verified: true,
  },
  {
    id: "1249476675",
    reg: "KA41EU8630",
    customer: "MUNIYAPPA R",
    vehicle: "",
    product: "Two Wheeler",
    insurer: "Bajaj General",
    premium: 274,
    stage: "Complete KYC",
  },
  {
    id: "1249013855",
    reg: "KA03MS1378",
    customer: "MOHAMMED AFSAL N",
    vehicle: "",
    product: "Car",
    insurer: "Royal Sundaram",
    premium: 12307,
    potentialEarning: 44,
    stage: "Continue Journey",
    verified: true,
  },
  {
    id: "1248972168",
    reg: "KA41MB9706",
    customer: "SAMYA NAIK",
    vehicle: "",
    product: "Car",
    insurer: "",
    premium: null,
    stage: "Continue Journey",
  },
];

export const leadDetail = {
  "1250663155": {
    id: "1250663155",
    kycPending: true,
    owner: "Mr Pallavi Shankarappa N",
    contact: "99XXXXXX46",
    email: "nuXXXXXXXXXXX@gmail.com",
    address: "NO XXX 2ND X CROSS XXX BLOCK Bengaluru XXXXXXXXX 560072",
    carReg: "KA02MG4987",
    carModel: "TATA NANO XM (624cc)",
    prevInsurer: "Royal Sundaram Alliance Insurance Company Ltd",
    prevPolicy: "VPT09190470XXX00",
    insurer: "Zuno",
    planType: "Third Party",
    premium: 2094,
    gst: 377,
    payable: 2471,
    activityPoints: 40.4,
    addons: [
      { label: "Owner-Driver PA Cover", price: 220 },
      { label: "Digit's CPA Cover", price: 320 },
      { label: "Paid Driver Cover", price: 50 },
      { label: "Rs 1 Lac Unnamed Passenger Cover", price: 200 },
    ],
  },
};

export const rmSupport = {
  tabs: {
    Motor: [
      { name: "SYED NAJEEM", code: "IRM83391", phone: "+918062984108", type: "Field Support" },
      { name: "SYED NAJEEM", code: "IRM83391", phone: "7204631033", type: "Field Support" },
      { name: "J Pavan Kumar", code: "IRM379746", phone: "08069683396", type: "Virtual Support" },
      { name: "Arpita Kumari", code: "IRM468800", phone: "08069842622", type: "Virtual Support" },
    ],
    Health: [
      { name: "Ritika Sharma", code: "IRM551200", phone: "08069842700", type: "Virtual Support" },
    ],
    Life: [
      { name: "Anil Verma", code: "IRM662311", phone: "08069842811", type: "Virtual Support" },
    ],
    "Home & Others": [
      { name: "Support Desk", code: "IRM770000", phone: "1800120800", type: "Field Support" },
    ],
    "Pbp Mitra": [
      { name: "Mitra Bot", code: "AI0001", phone: "1800120800", type: "Virtual Support" },
    ],
    "Pbp One": [
      { name: "One Desk", code: "IRM880000", phone: "1800120800", type: "Field Support" },
    ],
  },
};

export const profileData = {
  name: "pavan kumar m r",
  code: "IP134942",
  lastLogin: "2026-07-09 13:38:28",
  basic: {
    fatherName: "ramu m",
    dob: "1993-12-07",
    gender: "-",
    registeredNumber: "9845120265",
    email: "slvinsurance12@gmail.com",
    businessUnit: "Motor",
    rmReferralCode: "IRM83391",
    pan: "FLQPP8545F",
  },
  address: {
    line: "no 38 muneshwara temple 4th muneshwara nagara",
    city: "Bengaluru",
    state: "Karnataka",
    pin: "560079",
    docType: "-",
    docNo: "0446836980",
  },
  documents: ["PAN Card", "Highest Education", "Address Proof", "Bank Details", "GST Document"],
};

export const irdaCommission = {
  range: "2026/07/01 - 2026/07/09",
  totalOnBookings: 0,
  totalReversed: 0,
  totalPaid: 0,
  rows: [],
};

export const courses = [
  { id: "gen", title: "General Insurance Certification", chapters: 5, status: "Take Exam" },
  { id: "life", title: "Life Insurance Certification", chapters: 5, status: "Take Exam" },
];

export const contests = [
  { id: "c1", name: "Armenia Trip Contest", target: "1.5 Cr NLWP", period: "Jul 2026", status: "Active" },
  { id: "c2", name: "Monthly Motor Booster", target: "50 policies", period: "Jul 2026", status: "Active" },
  { id: "c3", name: "Health Sprint", target: "Rs 2L premium", period: "Jun 2026", status: "Completed" },
];

export const renewals = [
  { id: "R-98120", customer: "PALLAVI SHANKARAPPA N", product: "Car", insurer: "Zuno", dueDate: "2026-07-13", premium: 2471, status: "Pending" },
  { id: "R-98121", customer: "MUNIYAPPA R", product: "Two Wheeler", insurer: "Bajaj", dueDate: "2026-07-20", premium: 274, status: "Pending" },
  { id: "R-98122", customer: "MOHAMMED AFSAL N", product: "Car", insurer: "Royal Sundaram", dueDate: "2026-08-02", premium: 12307, status: "Active" },
];

export const knowledge = {
  articles: [
    { id: "a1", title: "How to become a POSP insurance agent in 2026", category: "Onboarding", date: "2026-06-08" },
    { id: "a2", title: "Understanding motor insurance add-on covers", category: "Motor", date: "2026-05-22" },
    { id: "a3", title: "Health insurance claim process explained", category: "Health", date: "2026-05-10" },
  ],
  newsletter: [
    { id: "n1", title: "Insurance Dashboard Monthly - July 2026", category: "Newsletter", date: "2026-07-01" },
    { id: "n2", title: "Insurance Dashboard Monthly - June 2026", category: "Newsletter", date: "2026-06-01" },
  ],
  brochure: [
    { id: "b1", title: "Health Insurance Product Brochure", category: "Health", date: "2026-04-15" },
    { id: "b2", title: "Motor Insurance Product Brochure", category: "Motor", date: "2026-04-15" },
  ],
  "product-videos": [
    { id: "pv1", title: "Selling term life in 3 steps", category: "Life", date: "2026-06-20" },
    { id: "pv2", title: "Motor quote walkthrough", category: "Motor", date: "2026-06-18" },
  ],
  "regional-videos": [
    { id: "rv1", title: "Health insurance basics (Kannada)", category: "Regional", date: "2026-06-12" },
    { id: "rv2", title: "Motor cover explained (Hindi)", category: "Regional", date: "2026-06-11" },
  ],
  saksham: [
    { id: "s1", title: "Saksham Life Training - Module 1", category: "Life Training", date: "2026-05-30" },
    { id: "s2", title: "Saksham Life Training - Module 2", category: "Life Training", date: "2026-06-05" },
  ],
};

export const reports = {
  bookings: [
    { id: "PBO-R3006690", customer: "PALLAVI SHANKARAPPA N", product: "Commercial", premium: 294679, bookingDate: "2026-07-05", status: "Policy Issued" },
    { id: "PBO2994119", customer: "pavan kumar m r", product: "Car", premium: 20590, bookingDate: "2026-07-03", status: "Case Closed" },
    { id: "PBO2188654", customer: "MURTHY P", product: "Two Wheeler", premium: 8834, bookingDate: "2026-07-01", status: "Case Closed" },
  ],
  productWise: [
    { id: "car", product: "Car", policies: 3, premium: 20590, share: "6.4%" },
    { id: "tw", product: "Two Wheeler", policies: 5, premium: 8834, share: "2.7%" },
    { id: "com", product: "Commercial", policies: 8, premium: 294679, share: "90.9%" },
  ],
};

export const tickets = {
  endorsement: [
    { id: "TKT-40021", policy: "PBO2994119", type: "Endorsement", subject: "Address correction", created: "2026-07-06", status: "In Progress" },
    { id: "TKT-40018", policy: "PBO2188654", type: "Other", subject: "Policy copy request", created: "2026-07-02", status: "Resolved" },
  ],
  po: [
    { id: "PO-1201", policy: "PBO-R3006690", subject: "Payout query", created: "2026-07-04", status: "Open" },
    { id: "PO-1198", policy: "PBO2177721", subject: "Commission mismatch", created: "2026-06-29", status: "Resolved" },
  ],
};

export const claims = {
  view: [
    { id: "CLM-5521", policy: "PBO2994119", customer: "pavan kumar m r", product: "Motor", claimDate: "2026-06-28", status: "In Progress" },
    { id: "CLM-5510", policy: "PBO2188654", customer: "MURTHY P", product: "Motor", claimDate: "2026-06-20", status: "Approved" },
  ],
};

export const insurerId = {
  rows: [],
};

export const trainings = [
  { id: "t1", title: "General Insurance Certification", chapters: 5, progress: "100%", status: "Completed" },
  { id: "t2", title: "Life Insurance Certification", chapters: 5, progress: "60%", status: "In Progress" },
  { id: "t3", title: "Saksham Life Training", chapters: 4, progress: "20%", status: "In Progress" },
];

export const certificates = [
  { id: "cert1", name: "General Insurance POSP Certificate", issued: "2024-01-15", validTill: "2027-01-14", status: "Active" },
  { id: "cert2", name: "Life Insurance POSP Certificate", issued: "2024-03-10", validTill: "2027-03-09", status: "Active" },
];

export const poGrid = {
  motor: [
    { id: "m1", insurer: "Zuno", product: "Car TP", payout: "17.5%", category: "New" },
    { id: "m2", insurer: "Bajaj General", product: "Two Wheeler", payout: "20%", category: "New" },
    { id: "m3", insurer: "Royal Sundaram", product: "Car Comprehensive", payout: "15%", category: "New" },
  ],
  health: [
    { id: "h1", insurer: "Star Health", product: "Family Floater", payout: "22.5%", category: "Retail" },
    { id: "h2", insurer: "Care Health", product: "Individual", payout: "20%", category: "Retail" },
  ],
};

export const statement = [
  { id: "st1", date: "2026-07-01", description: "Commission payout - June", credit: 12450, debit: 0, balance: 12450 },
  { id: "st2", date: "2026-06-15", description: "TDS deduction", credit: 0, debit: 1245, balance: 0 },
  { id: "st3", date: "2026-06-01", description: "Commission payout - May", credit: 9800, debit: 0, balance: 1245 },
];

export const devices = [
  { id: "d1", device: "Chrome on Windows", location: "Bengaluru, IN", lastActive: "2026-07-13 07:20", current: true },
  { id: "d2", device: "Insurance Dashboard App (Android)", location: "Bengaluru, IN", lastActive: "2026-07-12 19:05", current: false },
  { id: "d3", device: "Safari on iPhone", location: "Bengaluru, IN", lastActive: "2026-07-10 09:41", current: false },
];

// Generic offline-request datasets keyed by product line.
export const offlineRequests = {
  "motor-v2": [
    { id: "PBO2994119", customer: "pavan kumar m r", product: "Car", insurer: "Zuno", created: "2026-07-03", status: "Case Closed" },
    { id: "PBO-R3006690", customer: "PALLAVI SHANKARAPPA N", product: "Commercial", insurer: "Bajaj", created: "2026-07-05", status: "Policy Issued" },
  ],
  "motor-all": [
    { id: "PBO2188654", customer: "MURTHY P", product: "Two Wheeler", insurer: "Bajaj", created: "2026-07-01", status: "Case Closed" },
    { id: "PBO2188651", customer: "SURYA KUMAR B", product: "Commercial", insurer: "Royal Sundaram", created: "2026-06-30", status: "Case Closed" },
    { id: "PBO2177721", customer: "pavan kumar m r", product: "Car", insurer: "Zuno", created: "2026-06-28", status: "Case Closed" },
  ],
  "motor-request": [
    { id: "PBO2177721", customer: "pavan kumar m r", product: "Car", insurer: "Zuno", created: "2026-06-28", status: "Case Closed" },
  ],
  "health-all": [
    { id: "PBH1002", customer: "Rakesh N", product: "Family Floater", insurer: "Star Health", created: "2026-06-22", status: "In Progress" },
  ],
  "health-all-v2": [
    { id: "PBH1105", customer: "Sunita R", product: "Individual", insurer: "Care Health", created: "2026-07-02", status: "Pending" },
  ],
  "life-investment": [
    { id: "PBL2201", customer: "Ganesh K", product: "ULIP", insurer: "HDFC Life", created: "2026-06-18", status: "Pending" },
  ],
  "life-term": [
    { id: "PBL2301", customer: "Deepa S", product: "Term Plan", insurer: "Max Life", created: "2026-06-25", status: "In Progress" },
  ],
  "life-all-v2": [
    { id: "PBL2401", customer: "Ravi M", product: "Endowment", insurer: "LIC", created: "2026-07-04", status: "Pending" },
  ],
  mapping: [
    { id: "MAP-9001", customer: "Bulk Upload Batch 1", product: "Mixed", insurer: "Multiple", created: "2026-07-01", status: "Completed" },
  ],
};
