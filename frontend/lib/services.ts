/** Service pages and focus content. Edit the words here; the pages update by themselves. */

export type Service = {
  slug: string;
  name: string;
  summary: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  intro: string;
  includes: string[];
  forWho: string[];
  steps: { title: string; text: string }[];
  receive: string[];
  faqs: { q: string; a: string }[];
  /** SVG path for the card icon (24x24, stroke). */
  icon: string;
};

export const SOFTWARE = [
  { name: "QuickBooks Online" },
  { name: "Xero" },
  { name: "Odoo" },
  { name: "Sage" },
  { name: "Zoho Books" },
  { name: "OneAccounts", href: "/partners/one-accounts" },
  { name: "Excel" },
];

export const CLIENTS = [
  {
    title: "Small businesses and freelancers",
    text: "Books are behind, a bookkeeper left, or you simply want someone to keep the numbers up to date each month.",
    service: "monthly-bookkeeping",
  },
  {
    title: "Online sellers",
    text: "Many small sales, fees and payouts that need to be recorded and reconciled correctly.",
    service: "accounting-cleanup",
  },
  {
    title: "Accounting and bookkeeping firms",
    text: "Extra hands for busy periods: data entry and bookkeeping done in your clients' software, to your instructions.",
    service: "data-entry",
  },
  {
    title: "Property and non-profit organisations",
    text: "Rent, deposits, donations and project funds recorded in an organised way, with a set-up that fits how you work.",
    service: "accounting-setup",
  },
];

const COMMON_FAQS = [
  {
    q: "Do you file tax returns or give tax advice?",
    a: "No. We provide bookkeeping, data entry and accounting software support. We do not provide licensed tax, audit or legal services, so tax returns and filings stay with your accountant. We can leave your books clean and organised so your accountant can work faster.",
  },
  {
    q: "Which countries and accounting software do you support?",
    a: "We work remotely for businesses in Canada, the United States and Europe, in QuickBooks Online, Xero, Odoo, Sage, Zoho Books, OneAccounts and Excel.",
  },
];

export const SERVICES: Service[] = [
  {
    slug: "data-entry",
    name: "Accounting data entry",
    summary: "Invoices, receipts and bank statements entered accurately, by the batch or by the month.",
    h1: "Outsourced accounting data entry for businesses in Canada, the USA and Europe",
    metaTitle: "Outsourced Accounting Data Entry Services | Professionals Wise Hub",
    metaDescription:
      "Accurate remote data entry of invoices, receipts and bank statements into QuickBooks Online, Xero, Odoo, Sage, Zoho Books or Excel. One-off batches or monthly. Request a quote.",
    keywords: [
      "accounting data entry services",
      "outsourced data entry for accountants",
      "invoice data entry",
      "bank statement data entry",
      "QuickBooks data entry",
      "Xero data entry",
    ],
    icon: "M4 20h4L19 9l-4-4L4 16zM13 7l4 4",
    intro:
      "Piles of invoices, receipts and statements take time you would rather spend on your business or your clients. We enter them into your accounting software accurately and tell you about anything that is unclear, so nothing is guessed.",
    includes: [
      "Sales and purchase invoices",
      "Receipts and expense claims",
      "Bank and credit card statements",
      "Importing and cleaning Excel or CSV files into your software",
      "One-off backlogs, short-term projects or a regular monthly batch",
    ],
    forWho: [
      "Business owners with a backlog",
      "Online sellers with many small transactions",
      "Accounting and bookkeeping firms that need extra capacity",
    ],
    steps: [
      { title: "Send the documents", text: "Share scans, photos or exports in the way that suits you. Tell us the software and the period." },
      { title: "Agree the scope", text: "You receive a clear scope, timeline and quote before any work begins." },
      { title: "We enter and check", text: "Entries are made to your instructions and checked against the source documents." },
      { title: "Hand over", text: "You get the work in your software, plus a short list of items that need your answer." },
    ],
    receive: [
      "Transactions entered in your software or a ready-to-import file",
      "An exceptions list of unclear items, with questions",
      "A brief summary of what was entered",
    ],
    faqs: [
      {
        q: "What file formats can you work from?",
        a: "PDF, scanned or photographed documents, Excel and CSV files, and exports from your bank or software.",
      },
      {
        q: "How long does it take?",
        a: "It depends on the volume and the quality of the documents. The turnaround is agreed in the quote before work starts.",
      },
      {
        q: "How do you handle my financial documents?",
        a: "Tell us your requirements before we start. Where possible we work inside your own software with a user login you control and can remove at any time.",
      },
      ...COMMON_FAQS,
    ],
  },
  {
    slug: "accounting-cleanup",
    name: "Bookkeeping cleanup and accounting fixes",
    summary: "Reconciliations, miscoded transactions and past months brought up to date.",
    h1: "Bookkeeping cleanup and accounting fixes, done remotely",
    metaTitle: "Bookkeeping Cleanup & Accounting Fixes | Professionals Wise Hub",
    metaDescription:
      "Behind on your books? We reconcile accounts, fix miscoded transactions and catch up past months in QuickBooks Online, Xero, Odoo, Sage and Zoho Books. Request a quote.",
    keywords: [
      "bookkeeping cleanup",
      "accounting cleanup services",
      "catch-up bookkeeping",
      "fix QuickBooks errors",
      "bank reconciliation service",
      "accounting fixes for small business",
    ],
    icon: "M8 8h8M8 12h8M8 16h5M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
    intro:
      "When months of transactions are uncategorised, accounts do not reconcile or a previous bookkeeper left a mess, the numbers cannot be trusted. We go through the books, correct what is wrong and explain every change.",
    includes: [
      "Bank and credit card reconciliations, including past months",
      "Correcting miscoded and uncategorised transactions",
      "Clearing suspense and uncategorised accounts",
      "Finding duplicates and missing entries",
      "Fixing opening balances and mismatched ledgers",
      "Getting the books ready for your accountant or year-end",
    ],
    forWho: [
      "Owners who are months behind",
      "Businesses taking over from a previous bookkeeper",
      "Anyone whose accounts will not reconcile",
    ],
    steps: [
      { title: "Review", text: "We look at your books and tell you what is wrong, how big the job is and what it will cost." },
      { title: "Agree the scope", text: "You approve a fixed scope and timeline before any work begins." },
      { title: "Fix and reconcile", text: "We correct, reconcile and document each change." },
      { title: "Handover", text: "You receive clean books and a list of what changed and why." },
    ],
    receive: [
      "Reconciled accounts for the agreed period",
      "A list of the corrections made, with reasons",
      "Questions for you on items we could not decide without your input",
    ],
    faqs: [
      {
        q: "Can you fix several months at once?",
        a: "Yes. We can work through past months in order, or start with the most urgent period first.",
      },
      {
        q: "Will you change my records without telling me?",
        a: "No. Every correction is listed, so you and your accountant can see exactly what changed.",
      },
      ...COMMON_FAQS,
    ],
  },
  {
    slug: "monthly-bookkeeping",
    name: "Monthly bookkeeping",
    summary: "An ongoing remote service, or just the parts you need.",
    h1: "Remote monthly bookkeeping for small businesses",
    metaTitle: "Remote Monthly Bookkeeping Service | Professionals Wise Hub",
    metaDescription:
      "Ongoing remote bookkeeping for small businesses in Canada, the USA and Europe: transactions, reconciliations and monthly reports in QuickBooks Online, Xero, Odoo, Sage or Zoho Books.",
    keywords: [
      "monthly bookkeeping service",
      "remote bookkeeping services",
      "outsourced bookkeeping for small business",
      "online bookkeeper",
      "QuickBooks Online bookkeeper",
      "Xero bookkeeper",
    ],
    icon: "M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 10h18M3 15h18M9 4v16M15 4v16",
    intro:
      "Keep your books current without hiring staff. Each month we record and categorise your transactions, reconcile your accounts and send you reports you can read. You can take the full service or only the parts you need.",
    includes: [
      "Recording and categorising the month's transactions",
      "Bank and credit card reconciliations",
      "Tracking what customers owe you and what you owe suppliers",
      "Monthly profit and loss and balance sheet reports",
      "Reminders and questions on anything unclear",
    ],
    forWho: [
      "Small businesses and freelancers",
      "Online sellers",
      "Property and non-profit organisations",
    ],
    steps: [
      { title: "Tell us your needs", text: "Describe your business, software and monthly volume." },
      { title: "Choose the scope", text: "Full monthly service, or only the pieces you need, such as reconciliations or payables." },
      { title: "Monthly cycle", text: "Send your documents, or give us access to your bank feeds. We complete the month by the agreed date." },
      { title: "Reports and questions", text: "You receive the reports with notes, and we answer your questions." },
    ],
    receive: [
      "Up-to-date books in your own software",
      "Monthly reports with short notes",
      "A single contact who knows your business",
    ],
    faqs: [
      {
        q: "Can I buy only part of the service?",
        a: "Yes. Partial work is common: for example reconciliations only, accounts payable only, or data entry for one account.",
      },
      {
        q: "How is the price decided?",
        a: "By quote, based on the volume of transactions, the number of accounts and the reports you need. You see the price before work starts.",
      },
      ...COMMON_FAQS,
    ],
  },
  {
    slug: "accounting-setup",
    name: "Accounting software setup",
    summary: "A clean set-up in QuickBooks Online, Xero, Odoo, Sage, Zoho Books or OneAccounts.",
    h1: "Accounting software setup and migration, done for you",
    metaTitle: "Accounting Software Setup & Migration | Professionals Wise Hub",
    metaDescription:
      "Get your accounts set up properly in QuickBooks Online, Xero, Odoo, Sage, Zoho Books or OneAccounts: chart of accounts, opening balances, bank connections and data migration.",
    keywords: [
      "accounting software setup",
      "QuickBooks Online setup",
      "Xero setup",
      "chart of accounts setup",
      "migrate to QuickBooks",
      "Odoo accounting setup",
    ],
    icon: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6",
    intro:
      "A good set-up saves hours every month. We prepare your accounting software so it fits your business, and move your existing records across if you are switching from a spreadsheet or another system.",
    includes: [
      "A chart of accounts that fits your business",
      "Opening balances entered and checked",
      "Bank and credit card connections",
      "Customer and supplier lists imported",
      "Settings reviewed with your accountant where tax is involved",
      "Moving data from spreadsheets or another accounting system",
    ],
    forWho: [
      "New businesses starting their books",
      "Businesses switching software",
      "Property and non-profit organisations needing a structured set-up",
    ],
    steps: [
      { title: "Understand the business", text: "We learn how you earn, spend and report." },
      { title: "Design the set-up", text: "You approve the account structure and settings before we build." },
      { title: "Build and migrate", text: "We configure the software and bring your existing data across." },
      { title: "Check and hand over", text: "We test the set-up against your figures and explain how to use it." },
    ],
    receive: [
      "A working, tested accounting file",
      "Opening balances that agree with your records",
      "Short written notes on how the set-up works",
    ],
    faqs: [
      {
        q: "Which software can you set up?",
        a: "QuickBooks Online, Xero, Odoo, Sage and Zoho Books, as well as OneAccounts, our partner's cloud accounting software.",
      },
      {
        q: "Can you move my old data into the new software?",
        a: "Yes, from spreadsheets or from another accounting system, as far as the data can be exported.",
      },
      ...COMMON_FAQS,
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
