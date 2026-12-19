import type { Metadata } from "next";
import { Crumbs, FaqList, QuoteBox } from "@/components/Seo";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { getSettings } from "@/lib/settings";
import { HOME_FAQS, PAYMENT_STEPS, PRICING_ROWS } from "@/lib/study";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Assignment Help and Tutoring Prices: Free Quote First",
  description: "How much online assignment help and tutoring costs: the price depends on your level, subject, material and deadline. Free written quote before you pay.",
  alternates: { canonical: "/pricing" },
};

const PLANS = [
  ["Single session", "One topic or one question you are stuck on."],
  ["Assignment or paper guidance", "Planning, explanation and draft feedback for one task."],
  ["Exam preparation", "A revision plan and practice sessions before a midterm or final."],
  ["Term support", "Regular weekly tutoring through the semester."],
];

export default async function PricingPage() {
  const settings = await getSettings();
  return (
    <>
      <SiteHeader settings={settings} />
      <main className="wrap section stack" style={{ gap: 32 }}>
        <Crumbs items={[["Pricing", "/pricing"]]} />
        <div className="stack" style={{ maxWidth: 820 }}>
          <h1 className="h2">How much does online assignment help and tutoring cost?</h1>
          <p className="lead">There is no fixed price list. The price depends on your level, subject, amount of material and deadline. You get a free written quote before you pay.</p>
        </div>
        <h2 className="card-h">Tutoring and guidance by academic level</h2>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Level and course type</th><th>Example courses</th><th>Typical help</th><th>Price basis</th><th>Quote</th></tr></thead>
            <tbody>
              {PRICING_ROWS.map((r) => (
                <tr key={r.level}><td><b>{r.level}</b></td><td>{r.example}</td><td>{r.help}</td><td>{r.basis}</td><td><a href="/#contact" style={{ fontWeight: 600 }}>Free quote</a></td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <h2 className="card-h">Ways to book</h2>
        <div className="grid-cards">
          {PLANS.map(([t, d]) => <article className="card" key={t}><h3>{t}</h3><p>{d}</p></article>)}
        </div>
        <h2 className="card-h">How payment works</h2>
        <div className="grid-cards grid-4">
          {PAYMENT_STEPS.map((x, i) => <article className="step" key={x.title}><b>STEP {i + 1}</b><h3>{x.title}</h3><p>{x.text}</p></article>)}
        </div>
        <h2 className="card-h">Questions about cost</h2>
        <FaqList faqs={HOME_FAQS.filter((f) => f.q === "How much does it cost?" || f.q === "How and when do I pay?")} />
        <QuoteBox />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
