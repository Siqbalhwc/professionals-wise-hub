import type { Metadata } from "next";
import { Crumbs, QuoteBox } from "@/components/Seo";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { getSettings } from "@/lib/settings";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Academic Integrity Policy",
  description: "How Professionals Wise Hub helps students honestly: tutoring, explanation and feedback only. We never write submitted work or take classes or exams.",
  alternates: { canonical: "/academic-integrity" },
};

export default async function IntegrityPage() {
  const settings = await getSettings();
  return (
    <>
      <SiteHeader settings={settings} />
      <main className="wrap article">
        <Crumbs items={[["Academic integrity", "/academic-integrity"]]} />
        <h1 className="article-title">Academic integrity policy</h1>
        <div className="prose">
          <p>We help students learn. The work you submit for a grade must be your own.</p>
          <h2>What we do</h2>
          <ul><li>Explain concepts and methods</li><li>Work through similar examples</li><li>Help you plan and structure your work</li><li>Give feedback on drafts you wrote</li></ul>
          <h2>What we refuse</h2>
          <ul><li>Writing assignments, papers or theses for submission</li><li>Taking classes, discussions, quizzes or exams for you</li><li>Using your student login</li><li>Helping to get around plagiarism, AI or proctoring checks</li></ul>
          <h2>Your responsibility</h2>
          <p>Universities set different rules on outside help. Check your course outline or ask your instructor.</p>
        </div>
        <QuoteBox />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
