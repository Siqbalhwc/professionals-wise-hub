/** All student-facing words live here. Edit them and the pages, menus and sitemap update by themselves. */
import type { Service } from "./services";

export type Faq = { q: string; a: string };

export const INTEGRITY_FAQ: Faq = {
  q: "Will you write my assignment or take my class or exam for me?",
  a: "No. We explain, coach and give feedback, and you write and submit your own work. We do not log in to your student account, sit tests or quizzes, or write work for you to hand in. This protects your grade record and your place at university.",
};

const COUNTRY_FAQ: Faq = {
  q: "Do you help students in Canada, the USA and Europe?",
  a: "Yes. Sessions are online, so you can join from any of these places. Tell us your time zone and we will agree a time that suits you.",
};

const step = (title: string, text: string) => ({ title, text });

const STEPS = [
  step("Send your course details", "Share the course code, the task instructions, the marking guide and your deadline."),
  step("Get a free quote", "We tell you how we can help, how long it takes and the price, before you pay anything."),
  step("Work with your guide", "Meet online. We explain the ideas with similar examples while you do your own work."),
  step("Review and improve", "Get feedback on your draft so you know what to strengthen before you submit."),
];

export const STUDENT_SERVICES: Service[] = [
  {
    slug: "assignment-help",
    name: "Assignment guidance",
    summary: "Understand the question, plan your answer and get feedback on your own draft.",
    h1: "Online assignment help and guidance for university students",
    metaTitle: "Assignment Help Online: Canada, USA & Europe | Wise Hub",
    metaDescription: "Online assignment help that teaches you how to solve it: question breakdown, worked examples and draft feedback for university students. Free quote.",
    keywords: ["assignment help", "online assignment help", "assignment help Canada", "accounting assignment help", "university assignment guidance"],
    icon: "M4 20h4L19 9l-4-4L4 16zM13 7l4 4",
    intro: "Stuck on what the question is asking, or how to start? We break the task into steps, teach the method with a similar example and give feedback on the work you write.",
    includes: ["Breaking down the question and marking guide", "A plan and timeline up to your deadline", "Worked examples that are similar to, not the same as, your task", "Feedback on your draft: logic, method and presentation", "Help with referencing style"],
    forWho: ["Undergraduate and college students", "Graduate business and accounting students", "International students new to the marking style"],
    steps: STEPS,
    receive: ["A clear plan for the task", "Written or on-screen explanations you can revise from", "Comments on your own draft"],
    faqs: [INTEGRITY_FAQ, { q: "My deadline is close. Can you still help?", a: "Send the details and deadline. We will say honestly what can be covered in the time before you decide." }, COUNTRY_FAQ],
  },
  {
    slug: "research-paper-guidance",
    name: "Research paper and essay guidance",
    summary: "Topic, structure, sources, analysis and referencing for papers, essays and theses.",
    h1: "Research paper, essay and thesis guidance",
    metaTitle: "Research Paper & Thesis Guidance Online | Wise Hub",
    metaDescription: "Guidance for research papers, essays and theses: topic selection, structure, literature search, data analysis and referencing. You write, we coach.",
    keywords: ["research paper help", "thesis guidance", "essay guidance", "dissertation consultation", "APA referencing help"],
    icon: "M6 3h9l5 5v13H6zM15 3v5h5M9 13h8M9 17h6",
    intro: "A strong paper starts with a focused question and a clear structure. We coach you from topic to final proofread while the ideas and writing stay yours.",
    includes: ["Narrowing your topic and research question", "Outline and chapter structure", "How to search for and judge sources", "Choosing and reading statistical analysis", "APA, MLA, Chicago and Harvard referencing", "Feedback on clarity and argument"],
    forWho: ["Students writing term papers and essays", "Capstone and thesis students", "Anyone returning to study after a break"],
    steps: STEPS,
    receive: ["An outline you have shaped with us", "Section-by-section feedback", "A referencing checklist"],
    faqs: [INTEGRITY_FAQ, { q: "Do you check my university's rules?", a: "Send us your course or program rules on outside help. We work within them, and we suggest you confirm with your instructor if you are unsure." }, COUNTRY_FAQ],
  },
  {
    slug: "online-tutoring",
    name: "One-to-one online tutoring",
    summary: "Live lessons in accounting, finance, statistics, economics, Excel and Power BI.",
    h1: "One-to-one online tutoring for university courses",
    metaTitle: "Online Accounting & Business Tutor | Wise Hub",
    metaDescription: "One-to-one online tutoring in accounting, finance, statistics, economics, Excel, Power BI and SQL for students in Canada, the USA and Europe.",
    keywords: ["online accounting tutor", "online tutoring Canada", "statistics tutor online", "finance tutor", "Excel tutor"],
    icon: "M3 5h18v11H3zM8 20h8M12 16v4",
    intro: "Weekly or one-off lessons that follow your course outline, with practice questions between sessions.",
    includes: ["Lessons that follow your syllabus", "Practice questions with explanations", "Help understanding lecture topics", "Single sessions or a weekly plan"],
    forWho: ["Students who are falling behind", "Students aiming to raise their understanding before finals", "Beginners in accounting or statistics"],
    steps: STEPS,
    receive: ["Live explanations", "Practice material", "Notes on what to revise next"],
    faqs: [INTEGRITY_FAQ, { q: "How long is a session?", a: "We agree the length with you in the quote, based on the topic and your schedule." }, COUNTRY_FAQ],
  },
  {
    slug: "exam-preparation",
    name: "Exam preparation",
    summary: "Revision plans, practice questions and mock walk-throughs before midterms and finals.",
    h1: "Midterm and final exam preparation coaching",
    metaTitle: "Exam Preparation Coaching for University | Wise Hub",
    metaDescription: "Midterm and final exam preparation: revision plan, topic review and practice questions for accounting, finance, statistics and economics courses.",
    keywords: ["exam preparation help", "midterm review", "final exam tutor", "accounting exam help"],
    icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2",
    intro: "Know what to revise and in what order. We build a plan from your syllabus and practise the question types you find hardest. We prepare you before the exam; we are never involved during it.",
    includes: ["A revision plan to your exam date", "Review of weak topics", "Practice questions and mock walk-throughs", "Time management for exam day"],
    forWho: ["Students with midterms or finals coming", "Students repeating a course"],
    steps: STEPS,
    receive: ["A dated revision plan", "Practice sets", "A short list of priority topics"],
    faqs: [INTEGRITY_FAQ, COUNTRY_FAQ],
  },
  {
    slug: "academic-consultation",
    name: "Academic consultation",
    summary: "Course choice, study planning and a way forward when a term is going badly.",
    h1: "Academic consultation and study planning",
    metaTitle: "Academic Consultation for Students | Wise Hub",
    metaDescription: "Academic consultation for university students: course planning, study schedules, catch-up plans and project advice for Canada, the USA and Europe.",
    keywords: ["academic consultation", "student consultant", "study plan help", "course selection advice"],
    icon: "M4 5h16v11H9l-5 4z",
    intro: "A focused conversation about where you are, what is due and what to do next.",
    includes: ["Catch-up plan for missed weeks", "Study timetable around work and classes", "Project and capstone direction", "Career-relevant software skills to learn"],
    forWho: ["Students juggling work and study", "International students", "Anyone unsure where to start"],
    steps: STEPS,
    receive: ["A written action plan", "Recommended next sessions only if useful"],
    faqs: [INTEGRITY_FAQ, COUNTRY_FAQ],
  },
  {
    slug: "data-project-guidance",
    name: "Excel, Power BI and SQL project guidance",
    summary: "Learn to build the model, dashboard or query your course project asks for.",
    h1: "Excel, Power BI and SQL project guidance for students",
    metaTitle: "Excel, Power BI & SQL Project Help | Wise Hub",
    metaDescription: "Guidance for Excel, Power BI and SQL course projects: formulas, data models, dashboards and queries explained step by step so you can build them.",
    keywords: ["Excel assignment help", "Power BI project help", "SQL assignment help", "data analysis tutor"],
    icon: "M4 20V10M10 20V4M16 20v-7M22 20H2",
    intro: "Software projects are easier when someone shows you how the pieces fit. Share your screen, build it yourself and get help where you stick.",
    includes: ["Formulas, pivot tables and financial models", "Power BI data models, measures and visuals", "SQL queries and database design", "Debugging your own file together"],
    forWho: ["Business, accounting and analytics students", "Students new to spreadsheets or databases"],
    steps: STEPS,
    receive: ["Explanations on your own file", "Practice examples", "A checklist before you submit"],
    faqs: [INTEGRITY_FAQ, COUNTRY_FAQ],
  },
];

export type Subject = { slug: string; name: string; metaTitle: string; metaDescription: string; intro: string; topics: string[]; keywords: string[] };

export const SUBJECTS: Subject[] = [
  { slug: "accounting", name: "Accounting", metaTitle: "Accounting Assignment Help & Tutor | Wise Hub", metaDescription: "Accounting assignment guidance and tutoring: journal entries, financial statements, cost and managerial accounting explained for university students.", intro: "From your first debit and credit to consolidated statements and costing.", topics: ["Journal entries and the accounting cycle", "Financial statements", "Cash flow statements", "Cost and managerial accounting", "Budgeting and variance analysis", "IFRS and US GAAP concepts"], keywords: ["accounting assignment help", "financial accounting tutor", "managerial accounting help"] },
  { slug: "finance", name: "Finance", metaTitle: "Finance Assignment Help & Tutor | Wise Hub", metaDescription: "Finance assignment guidance and tutoring: time value of money, capital budgeting, valuation, risk and ratio analysis for university students.", intro: "Make the formulas mean something, then apply them with confidence.", topics: ["Time value of money", "Capital budgeting", "Cost of capital", "Valuation", "Risk and return", "Ratio analysis"], keywords: ["finance assignment help", "corporate finance tutor", "capital budgeting help"] },
  { slug: "statistics", name: "Statistics", metaTitle: "Statistics Assignment Help & Tutor | Wise Hub", metaDescription: "Statistics assignment guidance: probability, hypothesis testing, regression and interpreting results in Excel for university and business students.", intro: "Choose the right test, run it and explain what the result says.", topics: ["Descriptive statistics", "Probability and distributions", "Confidence intervals", "Hypothesis testing", "Regression", "Interpreting software output"], keywords: ["statistics assignment help", "business statistics tutor", "regression help"] },
  { slug: "economics", name: "Economics", metaTitle: "Economics Assignment Help & Tutor | Wise Hub", metaDescription: "Economics assignment guidance and tutoring in micro, macro and managerial economics, with diagrams and problem sets explained for students.", intro: "Understand the diagram first and the answer follows.", topics: ["Supply and demand", "Elasticity", "Costs and market structures", "National income", "Monetary and fiscal policy", "Managerial economics"], keywords: ["economics assignment help", "microeconomics tutor", "macroeconomics help"] },
  { slug: "excel-power-bi-sql", name: "Excel, Power BI and SQL", metaTitle: "Excel, Power BI & SQL Tutor for Students | Wise Hub", metaDescription: "Learn Excel, Power BI and SQL for your coursework: formulas, pivot tables, DAX measures, dashboards, queries and database design.", intro: "Practical data skills for coursework and your first job.", topics: ["Excel formulas and pivot tables", "Financial modelling", "Power BI and DAX", "Dashboards", "SQL queries and joins", "Database design"], keywords: ["Excel tutor", "Power BI tutor", "SQL tutor online"] },
  { slug: "business-management", name: "Business and management", metaTitle: "Business Assignment Help & Guidance | Wise Hub", metaDescription: "Business and management assignment guidance: case study analysis, reports, strategy frameworks, operations and presentations for students.", intro: "Turn a long case into a clear argument and recommendation.", topics: ["Case study analysis", "Business report structure", "Strategy frameworks", "Operations management", "Marketing principles", "Presentations"], keywords: ["business assignment help", "case study guidance", "management report help"] },
  { slug: "bookkeeping-quickbooks", name: "Bookkeeping and QuickBooks", metaTitle: "Bookkeeping & QuickBooks Tutor for Students | Wise Hub", metaDescription: "Bookkeeping and QuickBooks help for accounting students: journal entries, bank reconciliation, invoices, bills and reports explained step by step.", intro: "Learn the bookkeeping cycle and then practise it in real accounting software.", topics: ["Journal entries and ledgers", "Bank reconciliation", "Invoices, bills and receipts", "Chart of accounts setup", "QuickBooks Online and Xero basics", "Month-end reports"], keywords: ["bookkeeping tutor", "QuickBooks help for students", "bank reconciliation help"] },
  { slug: "financial-modelling", name: "Financial modelling", metaTitle: "Financial Modelling Tutor in Excel | Wise Hub", metaDescription: "Financial modelling guidance in Excel: three-statement models, forecasting, DCF valuation and sensitivity analysis explained for business and finance students.", intro: "Build a model you understand, from assumptions to outputs.", topics: ["Model structure and assumptions", "Three-statement models", "Forecasting", "Discounted cash flow valuation", "Scenario and sensitivity analysis", "Checking a model for errors"], keywords: ["financial modelling tutor", "Excel financial model help", "DCF valuation help"] },
  { slug: "business-analytics", name: "Business analytics", metaTitle: "Business Analytics Tutor: Excel & Power BI | Wise Hub", metaDescription: "Business analytics guidance for students: cleaning data, pivot tables, Power BI dashboards, descriptive analysis and presenting findings clearly.", intro: "Turn a messy dataset into a clear answer that you can explain.", topics: ["Cleaning and preparing data", "Pivot tables and charts", "Power BI dashboards", "Descriptive analysis", "Basic forecasting", "Presenting findings"], keywords: ["business analytics tutor", "data analysis help", "Power BI dashboard help"] },
  { slug: "management-information-systems", name: "Information systems and databases", metaTitle: "Information Systems & Database Tutor | Wise Hub", metaDescription: "Management information systems and database help: data modelling, SQL queries, business processes and systems analysis for university students.", intro: "Understand how data and systems support a business, and query the data yourself.", topics: ["Business processes and systems", "Data modelling and ER diagrams", "Relational database design", "SQL queries and joins", "Systems analysis", "Data security basics"], keywords: ["MIS tutor", "database course help", "SQL for business students"] },
];

export type Course = { code: string; title: string; subject: string };
export type University = { slug: string; name: string; short: string; country: "Canada" | "United States"; city: string; source: string; courses: Course[] };

const c = (code: string, title: string, subject: string): Course => ({ code, title, subject });

/** Course codes and titles checked against the linked university pages in December 2026. Re-check once a year. */
export const UNIVERSITIES: University[] = [
  { slug: "university-of-toronto", name: "University of Toronto", short: "U of T", country: "Canada", city: "Toronto, Ontario", source: "https://artsci.calendar.utoronto.ca/section/Rotman-Commerce", courses: [c("RSM219H1", "Introduction to Financial Accounting", "accounting"), c("RSM222H1", "Management Accounting I", "accounting")] },
  { slug: "mcgill-university", name: "McGill University", short: "McGill", country: "Canada", city: "Montreal, Quebec", source: "https://coursecatalogue.mcgill.ca/en/undergraduate/management/programs/management-core/", courses: [c("MGCR 211", "Introduction to Financial Accounting", "accounting"), c("MGCR 271", "Business Statistics", "statistics"), c("MGCR 293", "Managerial Economics", "economics"), c("MGCR 341", "Introduction to Finance", "finance"), c("MGCR 233", "Data Programming for Business", "excel-power-bi-sql")] },
  { slug: "university-of-waterloo", name: "University of Waterloo", short: "Waterloo", country: "Canada", city: "Waterloo, Ontario", source: "https://uwaterloo.ca/computing-financial-management/fall-2026-course-selection", courses: [c("STAT 230", "Probability", "statistics"), c("STAT 231", "Statistics", "statistics"), c("ECON 101", "Introduction to Microeconomics", "economics"), c("ECON 102", "Introduction to Macroeconomics", "economics"), c("AFM 274", "Introduction to Corporate Finance", "finance")] },
  { slug: "york-university", name: "York University", short: "York", country: "Canada", city: "Toronto, Ontario", source: "https://course-outlines.laps.yorku.ca/files/2025/11/W26-ADMS-2500-Course-Outline.pdf", courses: [c("ADMS 2500", "Introduction to Financial Accounting", "accounting")] },
  { slug: "ubc-okanagan", name: "University of British Columbia (Okanagan)", short: "UBC Okanagan", country: "Canada", city: "Kelowna, British Columbia", source: "https://okanagan.calendar.ubc.ca/course-descriptions/courses/commo-293-financial-accounting", courses: [c("COMM_O 293", "Financial Accounting", "accounting")] },
  { slug: "new-york-university", name: "New York University (Stern)", short: "NYU Stern", country: "United States", city: "New York", source: "https://bulletins.nyu.edu/courses/acct_ub/acct_ub.pdf", courses: [c("ACCT-UB 1", "Principles of Financial Accounting", "accounting"), c("ACCT-UB 4", "Managerial Accounting", "accounting")] },
  { slug: "uc-berkeley", name: "University of California, Berkeley", short: "UC Berkeley", country: "United States", city: "Berkeley, California", source: "https://haas.berkeley.edu/undergrad/academics/courses/", courses: [c("UGBA 102A", "Financial Accounting", "accounting"), c("UGBA 102B", "Managerial Accounting", "accounting"), c("UGBA 103", "Introduction to Finance", "finance"), c("DATA C8", "Foundations of Data Science", "statistics")] },
  { slug: "ut-austin", name: "University of Texas at Austin", short: "UT Austin", country: "United States", city: "Austin, Texas", source: "https://catalog.utexas.edu/courses/acc/", courses: [c("ACC 311", "Fundamentals of Financial Accounting", "accounting"), c("ACC 312", "Fundamentals of Managerial Accounting", "accounting")] },
  { slug: "mit", name: "Massachusetts Institute of Technology", short: "MIT", country: "United States", city: "Cambridge, Massachusetts", source: "https://catalog.mit.edu/degree-charts/computer-science-economics-data-science-course-6-14/", courses: [c("14.01", "Principles of Microeconomics", "economics")] },
  { slug: "ubc-vancouver", name: "University of British Columbia (Vancouver)", short: "UBC Vancouver", country: "Canada", city: "Vancouver, British Columbia", source: "https://vancouver.calendar.ubc.ca/course-descriptions/subject/commv", courses: [c("COMM_V 293", "Financial Accounting", "accounting"), c("COMM_V 294", "Managerial Accounting", "accounting"), c("COMM_V 298", "Introduction to Finance", "finance"), c("COMM_V 191", "Application of Statistics in Business", "statistics"), c("COMM_V 295", "Managerial Economics", "economics"), c("COMM_V 205", "Introduction to Management Information Systems", "management-information-systems"), c("COMM_V 337", "Business Programming and Analytics", "business-analytics")] },
  { slug: "university-of-alberta", name: "University of Alberta", short: "U of A", country: "Canada", city: "Edmonton, Alberta", source: "https://apps.ualberta.ca/catalogue/course/acctg", courses: [c("ACCTG 211", "Introduction to Accounting for Financial Performance", "accounting"), c("ACCTG 222", "Introduction to Accounting for Management Decision Making", "accounting"), c("FIN 201", "Introduction to Finance", "finance")] },
  { slug: "concordia-university", name: "Concordia University", short: "Concordia", country: "Canada", city: "Montreal, Quebec", source: "https://www.concordia.ca/academics/undergraduate/calendar/current/section-61-john-molson-school-of-business/section-61-35-john-molson-school-of-business-courses.html", courses: [c("COMM 217", "Financial Accounting", "accounting"), c("COMM 305", "Managerial Accounting", "accounting"), c("COMM 308", "Introduction to Finance", "finance"), c("COMM 215", "Business Statistics", "statistics"), c("COMM 214", "Business Analytics", "business-analytics")] },
  { slug: "toronto-metropolitan-university", name: "Toronto Metropolitan University", short: "TMU", country: "Canada", city: "Toronto, Ontario", source: "https://www.torontomu.ca/calendar/2026-2027/courses/accounting/ACC/100/", courses: [c("ACC 100", "Introductory Financial Accounting", "accounting")] },
  { slug: "university-of-michigan", name: "University of Michigan", short: "Michigan", country: "United States", city: "Ann Arbor, Michigan", source: "https://rossweb.bus.umich.edu/academics/core/BBA", courses: [c("ACC 300", "Financial Accounting", "accounting"), c("ACC 301", "Managerial Accounting", "accounting"), c("FIN 300", "Financial Management", "finance"), c("TO 301", "Business Analytics and Statistics", "statistics"), c("TO 300", "Business Information Systems", "management-information-systems"), c("BE 300", "Applied Economics", "economics")] },
  { slug: "university-of-illinois", name: "University of Illinois Urbana-Champaign", short: "UIUC", country: "United States", city: "Urbana, Illinois", source: "https://catalog.illinois.edu/courses-of-instruction/accy", courses: [c("ACCY 201", "Accounting and Accountancy I", "accounting"), c("ACCY 202", "Accounting and Accountancy II", "accounting")] },
  { slug: "indiana-university", name: "Indiana University Bloomington", short: "Indiana", country: "United States", city: "Bloomington, Indiana", source: "https://utilities.registrar.indiana.edu/course-browser/prl/soc4148/BUS/BUS-A201.shtml", courses: [c("BUS-A 201", "Introduction to Financial Accounting", "accounting")] },
  { slug: "university-of-florida", name: "University of Florida", short: "UF", country: "United States", city: "Gainesville, Florida", source: "https://catalog.ufl.edu/UGRD/courses/accounting/", courses: [c("ACG 2021", "Introduction to Financial Accounting", "accounting"), c("ACG 2071", "Introduction to Managerial Accounting", "accounting"), c("FIN 3403", "Business Finance", "finance")] },
  { slug: "arizona-state-university", name: "Arizona State University", short: "ASU", country: "United States", city: "Tempe, Arizona", source: "https://degrees.asu.edu/checksheet/2026/CBA/BAFINBS/null/fetchpdf", courses: [c("ACC 232", "Financial Accounting I", "accounting"), c("ACC 242", "Managerial Accounting I", "accounting"), c("FIN 302", "Managerial Finance", "finance"), c("ECN 221", "Business Statistics", "statistics"), c("ECN 211", "Macroeconomic Principles", "economics"), c("ECN 212", "Microeconomic Principles", "economics")] },
  { slug: "boston-university", name: "Boston University (Questrom)", short: "BU Questrom", country: "United States", city: "Boston, Massachusetts", source: "https://www.bu.edu/academics/questrom/courses/", courses: [c("QST AC 221", "Financial Accounting", "accounting"), c("QST AC 222", "Managerial Accounting", "accounting"), c("QST FE 323", "Introduction to Corporate Finance", "finance")] },
];

export type Region = { slug: string; name: string; metaTitle: string; metaDescription: string; h1: string; intro: string; points: string[]; places: string[] };

export const REGIONS: Region[] = [
  { slug: "canada", name: "Canada", metaTitle: "Assignment Help & Tutoring in Canada | Wise Hub", metaDescription: "Online assignment guidance, paper coaching and tutoring for university and college students in Toronto, Montreal, Vancouver, Calgary and across Canada.", h1: "Assignment guidance and tutoring for students in Canada", intro: "Online help that follows Canadian course outlines, IFRS and ASPE concepts and your term dates.", points: ["Sessions agreed in your time zone", "IFRS and ASPE accounting concepts", "APA and Chicago referencing"], places: ["Toronto", "Montreal", "Vancouver", "Calgary", "Ottawa", "Waterloo"] },
  { slug: "usa", name: "United States", metaTitle: "Assignment Help & Online Tutor in the USA | Wise Hub", metaDescription: "Assignment guidance, research paper coaching and online tutoring for college students across the USA: accounting, finance, statistics and economics.", h1: "Assignment guidance and tutoring for college students in the USA", intro: "Help matched to your syllabus, US GAAP concepts and semester or quarter schedule.", points: ["Eastern to Pacific time sessions by agreement", "US GAAP concepts", "APA and MLA referencing"], places: ["New York", "California", "Texas", "Massachusetts", "Illinois", "Florida"] },
  { slug: "europe", name: "Europe", metaTitle: "Assignment & Thesis Guidance in Europe | Wise Hub", metaDescription: "Online assignment, thesis and dissertation guidance for students in the UK, Ireland, Germany, the Netherlands and across Europe, taught in English.", h1: "Assignment and thesis guidance for students in Europe", intro: "English-language guidance for coursework, theses and dissertations, including international programmes.", points: ["UK, Central and Eastern European time sessions", "IFRS accounting concepts", "Harvard and APA referencing"], places: ["United Kingdom", "Ireland", "Germany", "Netherlands", "France", "Sweden"] },
];

export const HOME_FAQS: Faq[] = [
  INTEGRITY_FAQ,
  { q: "What help can I get with an assignment?", a: "We explain the question and marking guide, teach the method with similar examples, help you plan and structure, and give feedback on your own draft." },
  { q: "How much does it cost?", a: "Each request gets a free quote based on the subject, level, amount of material and deadline. You see the price before any session starts." },
  { q: "Which subjects do you cover?", a: "Accounting, finance, statistics, economics, business and management, bookkeeping and QuickBooks, financial modelling, business analytics, information systems and databases, and Excel, Power BI and SQL." },
  { q: "Which universities do you support?", a: "We support courses at Canadian and US universities, for example the University of Toronto, McGill, UBC, Waterloo, Alberta, Michigan, NYU, UC Berkeley, UT Austin and MIT. See the full list on our universities page. If your university is not listed, send the course outline and we will say whether we can help." },
  { q: "How and when do I pay?", a: "You get a written quote first with what is included and the price. You pay per session, per task or per week, as agreed in the quote, and nothing starts until you agree." },
  { q: "Who will teach me?", a: "We match you with a guide for your subject and level after we read your course details. The quote says what the sessions cover. Ask us any question about your guide before you start." },
  { q: "Can I send my syllabus or marking guide?", a: "Yes. You can attach a PDF, image or document to the free quote form. Never attach passwords, student logins or payment details." },
  { q: "Are you connected to my university?", a: "No. We are an independent service and are not affiliated with or endorsed by any university." },
  COUNTRY_FAQ,
  { q: "Do you need my student login or password?", a: "Never. Do not share passwords with anyone. We only need the task instructions, the marking guide and your deadline." },
  { q: "My deadline is very close. Can you still help?", a: "Send the details and the deadline. We will say honestly what can be covered in the time you have before you decide." },
  { q: "Can you help with Excel, Power BI or SQL projects?", a: "Yes. We teach you how to build the model, dashboard or query, and help you fix your own file. You build and submit it." },
  { q: "Can you help with a thesis or dissertation?", a: "We coach topic selection, structure, sources, analysis and referencing. The writing and ideas stay yours." },
  { q: "How do sessions work?", a: "Sessions are online, one-to-one. We agree the time in your time zone and the topics before we start." },
  { q: "How do I get started?", a: "Use the free quote form. Send your course code, task and deadline, and we reply with the next step and a price." },
];

export const BENEFITS = [
  { title: "One-to-one online sessions", text: "Live explanations that follow your course outline.", cta: "Book a session", href: "/#contact" },
  { title: "Worked examples", text: "Similar problems solved step by step so you can solve your own.", cta: "See services", href: "/services" },
  { title: "Price before you pay", text: "A free quote for every request, based on level and deadline.", cta: "See pricing", href: "/#pricing" },
  { title: "Feedback on your draft", text: "Comments on the work you wrote: logic, method and clarity.", cta: "Assignment guidance", href: "/services/assignment-help" },
  { title: `${SUBJECTS.length} subject areas`, text: "Accounting, finance, statistics, economics, business, bookkeeping, financial modelling, analytics, information systems, and Excel, Power BI and SQL.", cta: "Browse subjects", href: "/subjects" },
  { title: "Direct support", text: "Message us with your question and deadline.", cta: "Contact us", href: "/#contact" },
];

export const PRICING_ROWS = [
  { level: "College and first-year courses", example: "Intro accounting, statistics, economics", help: "Concept lessons, practice questions, assignment guidance", basis: "Per session or weekly" },
  { level: "Undergraduate, 200 to 300 level", example: "Managerial accounting, corporate finance", help: "Weekly tutoring, assignment and exam preparation", basis: "Weekly or per task" },
  { level: "Upper-division business and analytics", example: "Financial modelling, data analysis, SQL", help: "Project guidance, software coaching, feedback", basis: "Per project or weekly" },
  { level: "Graduate, MBA and thesis", example: "Research methods, dissertation chapters", help: "Structure, sources, analysis and referencing guidance", basis: "Per milestone" },
  { level: "Single sessions and exam preparation", example: "Midterm or final revision", help: "Revision plan and practice sessions", basis: "Per session" },
];

export const TOOLS_TABLE = [
  { tool: "Microsoft Excel", help: "Formulas, pivot tables, financial models, charts" },
  { tool: "Power BI", help: "Data models, DAX measures, dashboards" },
  { tool: "SQL", help: "Queries, joins, database design" },
  { tool: "QuickBooks Online and Xero", help: "Bookkeeping practice for accounting courses" },
  { tool: "Referencing styles", help: "APA, MLA, Chicago and Harvard" },
];

export const SAFE_STEPS = [
  "Ask for a written quote that says exactly what the help includes.",
  "Never share your student password or give anyone access to your account.",
  "Choose a service that explains and coaches, so you can defend your own work.",
  "Pay by a traceable method and keep your messages and receipts.",
];

/** "How payment works" on the home page. Check these against how you really work, and edit freely. */
export const PAYMENT_STEPS = [
  { title: "A written quote first", text: "Before any session you get what is included, how long it takes and the price, in writing. Nothing starts until you agree." },
  { title: "Pay the way that suits the help", text: "Per session, per task or per week, depending on what you need. The quote says which." },
  { title: "A traceable payment", text: "We agree a traceable payment method with you in the quote. Keep your messages and receipts, as our safety checklist advises." },
  { title: "No surprise charges", text: "If the plan changes, for example a new deadline or extra topics, we update the quote with you before any extra work begins." },
];

/** "How we match you with a guide" on the home page, shown when no tutor profiles have been added in the admin portal. */
export const MATCH_STEPS = [
  { title: "We read your course details", text: "Your course code, outline and marking guide tell us the level and the topics you need." },
  { title: "We match subject and level", text: "Your guide teaches that subject area, from accounting and finance to Excel, Power BI and SQL." },
  { title: "You know the plan before you start", text: "The quote names what the sessions cover and how long they run, and you can ask us about your guide." },
];

export const CATCH_UP = [
  { when: "First 24 hours", what: "Review the syllabus, list what is missing and rank topics by marks." },
  { when: "Next 24 hours", what: "Short sessions on the highest-value topics with practice questions." },
  { when: "Final 24 hours", what: "Draft review, feedback and a checklist before you submit your own work." },
];
