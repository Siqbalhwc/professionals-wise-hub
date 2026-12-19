/** Details about the partner, taken from oneaccountsbysiqbal.com. Edit here if they change. */
export const PARTNER = {
  name: "OneAccounts by Siqbal",
  tagline: "Simple by Design. Professional by Nature.",
  site: "https://www.oneaccountsbysiqbal.com",
  pricing: "https://www.oneaccountsbysiqbal.com/pricing",
  trial: "https://app.oneaccountsbysiqbal.com/login",
  videos: "https://www.youtube.com/@OneAccountsbySiqbal",
  contact: "https://www.oneaccountsbysiqbal.com/contact",
  whatsapp: "https://wa.me/923716853677",
  email: "shahid@oneaccountsbysiqbal.com",
  pagePath: "/partners/one-accounts",
  /** Logo file in frontend/public. Replace the file (same name) with your real logo. */
  logo: "/oneaccounts-logo.svg",
  /** Picture shown beside the home page card. Replace the file with a real screenshot (same name) when you have one. */
  preview: "/oneaccounts-preview.svg",
  /** One short line for the small card on the home page. */
  blurb: "Cloud accounting software for NGOs, property managers and trading businesses. One ledger where every figure opens to the document behind it.",
};

/** Three short points for the home page card. */
export const PARTNER_HIGHLIGHTS = [
  "One cloud ledger: every figure opens to its document",
  "Built for Pakistan: rupees and withholding tax inside the entry",
  "10-day free trial, no credit card",
];

/** Prices are in Pakistani rupees per month, as listed on oneaccountsbysiqbal.com/pricing. Check there before quoting. */
export const PARTNER_PLANS = [
  { name: "Service and Trading", price: 3000, unit: "per user, per month", points: ["Invoices, bills, receipts and payments", "Journal, ledgers and core reports", "Inventory with stock check and average costing"] },
  { name: "NGO and Construction", price: 5000, unit: "per user, per month", points: ["Everything in Service and Trading", "Projects, activities and budgets", "Budget check on every bill and invoice", "Construction sites and investor capital"] },
  { name: "Property Management", price: 5000, unit: "per month, not per user", points: ["Buildings, rooms, owners, tenants and leases", "Rent, deposits and owner ledger", "Full accounting and reports"] },
];

export const PARTNER_FACTS = [
  "10-day free trial, no credit card",
  "Help bringing over opening balances",
  "Data encrypted in transit and at rest",
  "Payroll available as a separate add-on",
];

export const PARTNER_NOTE =
  "OneAccounts is built for Pakistan: prices are in rupees and withholding tax is handled inside each entry. If you run books in Canada, the USA or Europe, ask us about QuickBooks, Xero and other software instead.";

/** Other businesses run by the same owner. Shown in the footer. */
export const OTHER_SITES = [
  { name: "OneAccounts by Siqbal", text: "Cloud accounting software", href: "https://www.oneaccountsbysiqbal.com" },
  { name: "Shahid Iqbal & Co", text: "Brass cabinet handles and hardware, Lahore", href: "https://www.siqbalhwc.com" },
];

export const PARTNER_CORE = [
  {
    title: "One cloud ledger",
    text: "Each figure opens to the document behind it, so every number can be traced to its source.",
  },
  {
    title: "Built for Pakistan",
    text: "Amounts in rupees, with withholding tax handled inside the entry.",
  },
  {
    title: "Free trial with a head start",
    text: "Try it free for 10 days with no credit card, with help bringing over your opening balances.",
  },
  {
    title: "Core accounting inside",
    text: "Double-entry books, a balance sheet that drills down to the trial balance, ledgers, journal entries, receivables and vendor ledgers.",
  },
];

export const PARTNER_MODULES = [
  {
    title: "NGO accounting",
    points: [
      "Donor and project budgets by activity, location and account",
      "Budget check on every bill",
      "Approval workflow with change history",
      "Budget vs Actual reports",
    ],
  },
  {
    title: "Property management",
    points: [
      "Buildings, rooms, owners, tenants and leases",
      "Batch rent invoices with PDF receipts",
      "Security deposits",
      "Owner ledger and statements (runs as a separate app)",
    ],
  },
  {
    title: "Trading ERP",
    points: [
      "Inventory with stock checks before a sale",
      "Average costing and product ledgers",
      "Cash sales and returns",
    ],
  },
  {
    title: "Also available",
    points: ["Construction: sites and investor capital", "Service business accounting", "Inventory management"],
  },
];

export const PARTNER_AUDIENCE = [
  "NGOs",
  "Property managers and plazas",
  "Trading companies",
  "Construction firms",
  "Service businesses",
];
