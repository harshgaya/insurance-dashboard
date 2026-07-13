// White-label brand config. Change these per client and the whole app updates.
// Nothing in the UI should hardcode a brand name, tagline, or logo text.
export const brand = {
  name: "Insurance Dashboard",
  shortName: "Insurance",
  tagline: "Your partner control center",
  // Logo is text-based. First part is dark, accent part is themed.
  logo: {
    primary: "Insurance",
    accent: "Dashboard",
    badge: "", // optional small pill after the name; leave empty to hide
  },
  supportPhone: "1800 000 000",
  supportEmail: "support@example.com",
  supportHours: "10 AM to 8 PM (Monday - Sunday)",
  legalEntity: "Insurance Dashboard",
  copyrightYear: 2026,
};

// Demo login shown on the login screen.
export const demoCredentials = {
  id: "IP134942",
  password: "insurance123",
};
