import type { Metadata } from "next";
import { Crumbs, QuoteBox } from "@/components/Seo";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { getSettings } from "@/lib/settings";
import { CATCH_UP, SAFE_STEPS, TOOLS_TABLE, UNIVERSITIES } from "@/lib/study";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Is Online Academic Help Safe? A Student Checklist",
  description: "How to get online academic help safely: what honest tutoring looks like, how to choose a service, the tools we teach and a 72-hour catch-up plan.",
  alternates: { canonical: "/safe-online-help" },
};

const DO = ["Explain concepts and methods", "Work through similar examples", "Help you plan and structure", "Give feedback on your draft", "Teach referencing and software skills"];
const DONT = ["Write work for you to submit", "Take classes, quizzes or exams for you", "Ask for your student login", "Promise a grade", "Help avoid plagiarism or proctoring checks"];

export default async function SafeHelpPage() {
  const settings = await getSettings();
  return (
    <>
      <SiteHeader settings={settings} />
      <main className="wrap section stack" style={{ gap: 32 }}>
        <Crumbs items={[["Safe online help", "/safe-online-help"]]} />
        <h1 className="h2">Getting online academic help safely</h1>
        <div className="stack" style={{ gap: 12, maxWidth: 820 }}>
          <h2 className="card-h">Is it safe to get help with my coursework?</h2>
          <p className="lead">It is safe when the help is teaching and feedback and the submitted work is yours. Using someone else to write work or sit tests breaks the rules of almost every university and can lead to a failed course or expulsion. <a href="/academic-integrity">Read our academic integrity policy.</a></p>
        </div>
        <div className="grid-cards">
          <article className="card"><h3>What we do</h3><ul className="check-list">{DO.map((x) => <li key={x}>{x}</li>)}</ul></article>
          <article className="card"><h3>What we do not do</h3><ul className="check-list">{DONT.map((x) => <li key={x}>{x}</li>)}</ul></article>
        </div>
        <h2 className="card-h">Tools and skills we help you learn</h2>
        <div className="table-wrap"><table><thead><tr><th>Tool or skill</th><th>What we help you learn</th></tr></thead><tbody>{TOOLS_TABLE.map((t) => <tr key={t.tool}><td><b>{t.tool}</b></td><td>{t.help}</td></tr>)}</tbody></table></div>
        <h2 className="card-h">How to choose a tutoring service safely</h2>
        <ol className="numbered">{SAFE_STEPS.map((x) => <li key={x}>{x}</li>)}</ol>
        <h2 className="card-h">Behind this term? Our 72-hour catch-up plan</h2>
        <div className="grid-cards grid-4">{CATCH_UP.map((x) => <div className="step" key={x.when}><b>{x.when.toUpperCase()}</b><p>{x.what}</p></div>)}</div>
        <h2 className="card-h">Universities we support</h2>
        <p className="lead">Independent service. Not affiliated with or endorsed by any university.</p>
        <div className="tags-light">{UNIVERSITIES.map((u) => <a className="tag-link" key={u.slug} href={`/universities/${u.slug}`}>{u.name}</a>)}</div>
        <p className="last-reviewed">Last reviewed: December 2026</p>
        <QuoteBox />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
