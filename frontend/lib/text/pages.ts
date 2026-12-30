/** Built-in wording of the fixed pages. The admin "Page content" tab saves changes on top of this. */
import { PARTNER, PARTNER_AUDIENCE, PARTNER_CORE, PARTNER_FACTS, PARTNER_HIGHLIGHTS, PARTNER_MODULES, PARTNER_NOTE, PARTNER_PLANS, OTHER_SITES } from "@/lib/partner";
import { CLIENTS, SOFTWARE } from "@/lib/services";
import { BENEFITS, CATCH_UP, HOME_FAQS, INTEGRITY_FAQ, MATCH_STEPS, PAYMENT_STEPS, PRICING_ROWS, SAFE_STEPS, TOOLS_TABLE } from "@/lib/study";

const link = (label: string, href: string) => ({ label, href });
const seo = (metaTitle: string, metaDescription: string, keywords = "") => ({ metaTitle, metaDescription, keywords });

export const GLOBAL = {
  search: {
    ...seo(
      "Assignment Help & Online Tutoring | Professionals Wise Hub",
      "Online assignment help, research paper guidance, tutoring and academic consultation for university students in Canada, the USA and Europe.",
      "assignment help, online tutoring, research paper guidance, academic consultation, accounting assignment help, assignment help Canada, online tutor USA",
    ),
  },
  topBar: { message: "Online study guidance for students in Canada, the United States and Europe" },
  menu: {
    home: "Home", services: "Services", allServices: "View all services", subjects: "Subjects", universities: "Universities", allUniversities: "View all universities",
    blog: "Blog", allArticles: "All articles", studyHub: "Study Hub", support: "Support", pricing: "Pricing", faqs: "FAQs", safeHelp: "Safe online help",
    integrity: "Academic integrity", business: "For business", contact: "Contact us", partner: "OneAccounts", quoteButton: "Free quote",
  },
  mobileBar: { call: "Call", whatsapp: "WhatsApp", quote: "Free quote" },
  footer: {
    about: "Independent tutoring, assignment guidance and consultation for students in Canada, the USA and Europe.",
    subjects: "Subjects", allSubjects: "All subjects", universities: "Universities", allUniversities: "All universities", services: "Services", help: "Help",
    pricing: "Pricing", studyHub: "Study Hub", blog: "Blog", business: "For business", safeHelp: "Safe online help", integrity: "Academic integrity",
    otherHeading: "Our other businesses",
    otherBusinesses: OTHER_SITES.map((x) => ({ ...x })),
    copyright: "Professionals Wise Hub. Expertise. Solutions. Knowledge.",
    disclaimer: "We provide tutoring and study guidance, and bookkeeping support for businesses. We do not write work for submission or take classes or exams for students. We are not affiliated with any university. We do not provide licensed tax, audit or legal services.",
  },
  quoteBox: { title: "Get a free quote", text: "Send your course code, task and deadline. We reply with how we can help and the price.", button: "Get a free quote" },
  breadcrumbHome: "Home",
  integrityQuestion: { ...INTEGRITY_FAQ },
};

export const HOME = {
  hero: {
    eyebrow: "Students in Canada · USA · Europe",
    headline: "Online assignment help that",
    headlineHighlight: "teaches you.",
    text: "Assignment guidance, research paper coaching, one-to-one tutoring and academic consultation in accounting, finance, statistics, economics, business, Excel, Power BI and SQL.",
    tick1: "{subjects} subject areas",
    tick2: "{universities} universities covered",
    tick3: "Price agreed before you pay",
    tick4: "Your work stays your own",
    mainButton: "Get my free quote",
    whatsappButton: "WhatsApp us",
    secondButton: "See how we help",
    picture: "/illustrations/hero-tutoring.svg",
    pictureDescription: "A tutor and a student in an online session beside a rising bar chart and an open book",
    popularHeading: "Popular course help",
    popularLink: "All {universities} universities",
  },
  numbers: {
    services: "Student services", subjects: "Subject areas", universities: "Universities with course pages", regions: "Regions: Canada, USA, Europe",
    guides: "Study guides to read", resources: "Free study resources", results: "Student results shared",
  },
  results: {
    eyebrow: "Student results",
    heading: "Recent marks from students we have tutored",
    text: "Shared with each student's permission, with names shortened. Every student is different, and we do not promise any grade.",
  },
  servicesSection: {
    eyebrow: "What we do", heading: "Student services: assignment, paper and exam guidance", link: "All services", cardLink: "Learn more",
    includedLabel: "Included with every request",
    included: BENEFITS.slice(0, 4).map((x) => ({ title: x.title, href: x.href })),
  },
  findCourse: {
    eyebrow: "Find your course", heading: "Pick your subject or your university", note: "Independent service. Not affiliated with or endorsed by any university.",
    subjectsHeading: "Subjects we teach", subjectsLink: "Browse all subjects", universitiesHeading: "Universities we support",
    canada: "Canada", usa: "United States", universitiesLink: "See every course and university",
  },
  howItWorks: {
    eyebrow: "How it works", heading: "From first message to finished work, in 4 steps", link: "See pricing",
    steps: [
      { title: "Send your course details", text: "Course code, task instructions, marking guide and deadline. Never your student password." },
      { title: "Get a free quote", text: "We explain how we can help and the price before you pay anything." },
      { title: "Learn with your guide", text: "One-to-one online sessions with explanations and similar worked examples." },
      { title: "Improve and submit", text: "Feedback on your own draft. You finish it and hand it in." },
    ],
    paymentPicture: "/illustrations/payment.svg",
    paymentPictureDescription: "A written quote, a payment card and a receipt with a check mark",
    paymentEyebrow: "Payment", paymentHeading: "How payment works", paymentText: "You always know what you are paying for before you pay.",
    quoteButton: "Get my free quote", pricingButton: "See pricing",
  },
  tutors: {
    eyebrow: "Your guide", heading: "Who teaches you", text: "Sessions are one-to-one and online. Here is how we match you with the right guide.",
    matchSteps: MATCH_STEPS.map((x) => ({ ...x })),
    teachesLabel: "Teaches:",
    picture: "/illustrations/matching.svg",
    pictureDescription: "A student and a guide connected through a course outline",
  },
  safety: {
    eyebrow: "Honest help", heading: "Getting online academic help safely", link: "Safe-help checklist",
    text: "It is safe when the help is teaching and feedback and the submitted work is yours. Using someone else to write work or sit tests breaks the rules of almost every university and can lead to a failed course or expulsion.",
    policyLink: "Read our academic integrity policy.",
    picture: "/illustrations/integrity.svg",
    pictureDescription: "A shield with a check mark between a notebook and a draft",
  },
  study: {
    eyebrow: "Study Hub", heading: "Free study material and guides", libraryButton: "Browse the study library", guidesButton: "Read study guides",
    libraryHeading: "Study library", libraryEmpty: "New material is being added.", openLabel: "Open",
    guidesHeading: "Latest study guides", guidesEmpty: "New guides are on the way.", readLabel: "Read", articleLabel: "Article",
    picture: "/illustrations/study-hub.svg",
    pictureDescription: "Stacked books, a video lesson and a PDF note from the free study library",
  },
  software: {
    logo: PARTNER.logo, logoDescription: "OneAccounts by Siqbal logo", tag: "Software by our team · for businesses",
    heading: "Cloud accounting software for NGOs, property managers and trading businesses",
    points: [...PARTNER_HIGHLIGHTS],
    trialButton: "Start free trial", learnButton: "Learn more", note: "A separate product from our student tutoring.",
    picture: PARTNER.preview, pictureDescription: "Illustration of a cloud ledger where a figure opens to the document behind it",
  },
  faq: {
    eyebrow: "Questions", heading: "Frequently asked questions", button: "Ask us your own", quickLabel: "Quick answer",
    quickAnswer: "We tutor and give feedback so you can finish your own work. We do not write submitted work or take classes or exams. Every request gets a free quote first.",
    questions: HOME_FAQS.map((x) => ({ ...x })),
  },
  contact: {
    eyebrow: "Free quote", heading: "Get a free quote for your course", text: "Send your course, task and deadline. We reply with the next step and a price.",
    callLabel: "Call us", textLabel: "Text us", emailLabel: "Email us", hoursLabel: "Open hours",
    links: [link("Pricing", "/pricing"), link("Study Hub", "/study"), link("Blog", "/blog"), link("Subjects", "/subjects"), link("Universities", "/universities"), link("For business", "/business")],
  },
};

export const CONTACT_FORM = {
  nameLabel: "Your name", emailLabel: "Email", needLabel: "What do you need?", countryLabel: "Your country",
  needOptions: ["Assignment guidance", "Research paper or essay guidance", "One-to-one tutoring", "Exam preparation", "Academic consultation", "Excel, Power BI or SQL project guidance", "Accounting data entry", "Bookkeeping cleanup and accounting fixes", "Monthly bookkeeping", "Accounting software setup", "Something else"],
  countryOptions: ["Canada", "United States", "Europe", "Other"],
  courseLabel: "University and course code, or software", courseExample: "For example: McGill MGCR 211, or Xero", deadlineLabel: "Deadline (optional)",
  messageLabel: "What do you need help with?", messageExample: "For example: I do not understand cash flow statements and my assignment is due next week.",
  fileLabel: "Syllabus or marking guide (optional)", fileNote: "PDF, Word, Excel or image, up to {size} MB. Only you and our team can open it.",
  button: "Get a free quote", sending: "Sending...", safetyNote: "Please do not include passwords, account numbers or files that show them. We never need your student login.",
  missing: "Please fill in your name, email and a short description.", success: "Thank you. Your message has been sent and we will reply soon.",
  failure: "We could not send your message. Please try again, or call or WhatsApp us.",
};

export const SHARED = {
  paymentSteps: PAYMENT_STEPS.map((x) => ({ ...x })),
  stepWord: "Step",
  weDoHeading: "What we do",
  weDo: ["Explain concepts and methods", "Work through similar examples", "Help you plan and structure", "Give feedback on your draft", "Teach referencing and software skills"],
  weDoNotHeading: "What we do not do",
  weDoNot: ["Write work for you to submit", "Take classes, quizzes or exams for you", "Ask for your student login", "Promise a grade", "Help avoid plagiarism or proctoring checks"],
};

export const SERVICE_LABELS = {
  breadcrumb: "Services", quoteStudent: "Get a free quote", quoteBusiness: "Get a quote", allServices: "All services",
  includedHeading: "What is included", forWhoHeading: "Who it is for", receiveHeading: "What you receive", howHeading: "How it works",
  softwareLabel: "Software we work in", software: SOFTWARE.map((x) => ({ ...x })),
  faqHeading: "Questions people ask", ctaHeading: "Tell us what you need",
  ctaStudent: "Send your course code, task and deadline. We reply with the next step and a price.",
  ctaBusiness: "Describe your books, your software and your deadline. We reply with the next step and a quote.",
  otherServices: "Other services",
};

export const SERVICES_INDEX = {
  search: seo("Assignment Help, Paper Guidance and Tutoring Services", "Assignment guidance, research paper coaching, one-to-one tutoring, exam preparation and academic consultation for students. Business services too."),
  heading: "Student guidance and consultation services", businessHeading: "For businesses", cardLink: "Learn more",
};

export const SUBJECTS_INDEX = {
  search: seo("University Subjects We Tutor Online", "Online tutoring and assignment guidance in accounting, finance, statistics, economics, business, Excel, Power BI and SQL for university students."),
  heading: "Subjects we tutor", cardLink: "{name} help",
  topicsHeading: "Topics we cover", coursesHeading: "{name} courses students ask about",
};

export const UNIVERSITIES_INDEX = {
  search: seo("Course Help for Canadian and US Universities", "Independent tutoring and assignment guidance for courses at U of T, McGill, Waterloo, York, UBC Okanagan, NYU, UC Berkeley, UT Austin and MIT."),
  heading: "Course help by university", text: "Independent support. Not affiliated with or endorsed by any university.",
  canada: "Canada", usa: "United States", cardLink: "See courses",
  missingHeading: "Do not see your university or course?", missingText: "Send us the course code and outline. We will tell you honestly whether we can help.",
  courseCardText: "Help with topics such as {topics}. Your own course outline decides what we cover.",
  subjectLink: "{name} help",
  independence: "Professionals Wise Hub is independent and is not affiliated with or endorsed by {university}. Course codes and titles can change; check the",
  sourceLink: "university's course page",
  notListedQuestion: "Is my course not listed for {university}?",
  notListedAnswer: "Send the course code and outline and we will tell you whether we can help.",
};

export const REGION_LABELS = { joinText: "Students join online from {places} and elsewhere." };

export const PRICING = {
  search: seo("Assignment Help and Tutoring Prices: Free Quote First", "How much online assignment help and tutoring costs: the price depends on your level, subject, material and deadline. Free written quote before you pay."),
  breadcrumb: "Pricing",
  heading: "How much does online assignment help and tutoring cost?",
  text: "There is no fixed price list. The price depends on your level, subject, amount of material and deadline. You get a free written quote before you pay.",
  tableHeading: "Tutoring and guidance by academic level",
  columns: { level: "Level and course type", example: "Example courses", help: "Typical help", basis: "Price basis", quote: "Quote" },
  quoteLink: "Free quote",
  rows: PRICING_ROWS.map((x) => ({ ...x })),
  plansHeading: "Ways to book",
  plans: [
    { title: "Single session", text: "One topic or one question you are stuck on." },
    { title: "Assignment or paper guidance", text: "Planning, explanation and draft feedback for one task." },
    { title: "Exam preparation", text: "A revision plan and practice sessions before a midterm or final." },
    { title: "Term support", text: "Regular weekly tutoring through the semester." },
  ],
  paymentHeading: "How payment works",
  faqHeading: "Questions about cost",
  questions: [HOME_FAQS[2], HOME_FAQS[5]].map((x) => ({ ...x })),
};

export const SAFE_HELP = {
  search: seo("Is Online Academic Help Safe? A Student Checklist", "How to get online academic help safely: what honest tutoring looks like, how to choose a service, the tools we teach and a 72-hour catch-up plan."),
  breadcrumb: "Safe online help",
  heading: "Getting online academic help safely",
  questionHeading: "Is it safe to get help with my coursework?",
  answer: "It is safe when the help is teaching and feedback and the submitted work is yours. Using someone else to write work or sit tests breaks the rules of almost every university and can lead to a failed course or expulsion.",
  policyLink: "Read our academic integrity policy.",
  toolsHeading: "Tools and skills we help you learn", toolColumn: "Tool or skill", helpColumn: "What we help you learn",
  tools: TOOLS_TABLE.map((x) => ({ ...x })),
  chooseHeading: "How to choose a tutoring service safely", choose: [...SAFE_STEPS],
  catchUpHeading: "Behind this term? Our 72-hour catch-up plan", catchUp: CATCH_UP.map((x) => ({ ...x })),
  universitiesHeading: "Universities we support", universitiesNote: "Independent service. Not affiliated with or endorsed by any university.",
  reviewed: "Last reviewed: December 2026",
};

export const INTEGRITY = {
  search: seo("Academic Integrity Policy", "How Professionals Wise Hub helps students honestly: tutoring, explanation and feedback only. We never write submitted work or take classes or exams."),
  breadcrumb: "Academic integrity",
  heading: "Academic integrity policy",
  intro: "We help students learn. The work you submit for a grade must be your own.",
  doHeading: "What we do",
  doList: ["Explain concepts and methods", "Work through similar examples", "Help you plan and structure your work", "Give feedback on drafts you wrote"],
  refuseHeading: "What we refuse",
  refuseList: ["Writing assignments, papers or theses for submission", "Taking classes, discussions, quizzes or exams for you", "Using your student login", "Helping to get around plagiarism, AI or proctoring checks"],
  responsibilityHeading: "Your responsibility",
  responsibility: "Universities set different rules on outside help. Check your course outline or ask your instructor.",
};

export const BUSINESS = {
  search: seo("Remote Bookkeeping and Data Entry for Business", "Remote data entry, bookkeeping cleanup, monthly bookkeeping and accounting software setup for businesses in Canada, the USA and Europe."),
  breadcrumb: "For business",
  heading: "Remote bookkeeping and data support for businesses", cardLink: "Learn more",
  clientsHeading: "Who we help", clients: CLIENTS.map((x) => ({ ...x })),
  partnerHeading: "Our partner: {name}", partnerText: "Cloud accounting software for NGOs, property managers and trading companies.",
  partnerButton: "See core features", quoteButton: "Get a quote",
};

export const PARTNER_PAGE = {
  search: seo("OneAccounts by Siqbal: Cloud Accounting Software Partner", "OneAccounts by Siqbal is cloud accounting software for NGOs, property managers and trading companies in Pakistan, and a partner of Professionals Wise Hub. See its core features and modules."),
  eyebrow: "Our partner", heading: PARTNER.name,
  text: "Cloud accounting software for NGOs, property managers, trading companies and other businesses in Pakistan. OneAccounts by Siqbal is a partner of Professionals Wise Hub.",
  tagline: PARTNER.tagline, trialButton: "Start a free trial", visitButton: "Visit oneaccountsbysiqbal.com",
  coreHeading: "Core features", core: PARTNER_CORE.map((x) => ({ ...x })),
  modulesHeading: "Choose the module that fits", modulesText: "Each module is built around how that kind of organisation really works.",
  modules: PARTNER_MODULES.map((x) => ({ title: x.title, points: [...x.points] })),
  plansHeading: "Plans and prices", plansText: "Prices are in Pakistani rupees per month, as listed on the OneAccounts website. Check there for the current price.",
  currency: "Rs",
  plans: PARTNER_PLANS.map((x) => ({ ...x, points: [...x.points] })),
  facts: [...PARTNER_FACTS], note: PARTNER_NOTE,
  audienceHeading: "Who it is for", audience: [...PARTNER_AUDIENCE],
  ctaHeading: "See plans, demos or talk to the OneAccounts team",
  ctaText: "Plans, prices and the free trial are on the OneAccounts website, so you always see the current details.",
  pricingButton: "See pricing", videosButton: "Watch demo videos", contactButton: "Contact OneAccounts",
  disclaimer: "Features are summarised from the OneAccounts website. Please check there for the latest details. Questions about our own bookkeeping, spreadsheet and data services?",
  contactLink: "Contact Wise Hub",
};

export const STUDY_PAGE = {
  search: seo("Free Study Notes: Accounting, Statistics and Excel", "Free study notes, worked examples, videos and PDFs for university students in Canada, the USA and Europe: financial accounting, managerial accounting, Excel, statistics, Power BI and SQL."),
  eyebrow: "Study Hub", heading: "Study material for university students",
  text: "Notes, worked examples, videos and PDFs for accounting, Excel, statistics, Power BI and SQL courses.",
  button: "Ask about one-to-one tutoring", empty: "New study material is being added. Please check back soon.",
  ctaHeading: "Want this explained one-to-one?", ctaText: "Send your course code, task and deadline. We reply with how we can help and the price.",
  moreHeading: "More from the Study Hub", backButton: "Back to the Study Hub",
  openPdf: "Open the PDF", openLink: "Open the link", watchVideo: "Watch the video", watchHere: "Watch on this site", readNotes: "Read the notes",
};

export const BLOG_PAGE = {
  search: seo("Study Guides for Assignments, Papers and Exams", "Study guides on assignments, research papers, exams, accounting, Excel and data for university students, plus bookkeeping tips for businesses."),
  eyebrow: "Blog", heading: "Study guides and practical articles",
  text: "Assignments, papers, exams, accounting, Excel and data, written for students and business owners.",
  empty: "The first articles are on their way. Please check back soon.", articleLabel: "Article", minutes: "{n} min read",
  ctaHeading: "Need help with this?", ctaText: "Tell us what you are working on and we will reply with the next step.", ctaButton: "Book a consultation",
};
