import ResultsSlider from "./ResultsSlider";
import type { StudentResult } from "@/lib/content";

/** Home page section. It is hidden until at least one result has been added in the admin portal. */
export function ResultsSection({ results }: { results: StudentResult[] }) {
  if (results.length === 0) return null;
  return (
    <section id="results" className="results">
      <div className="wrap section stack" style={{ gap: 24 }}>
        <div className="stack" style={{ maxWidth: 760 }}>
          <span className="eyebrow">Student results</span>
          <h2 className="h2">Recent marks from students we have tutored</h2>
          <p className="lead">Shared with each student&apos;s permission, with names shortened. Every student is different, and we do not promise any grade.</p>
        </div>
        <ResultsSlider results={results} />
      </div>
    </section>
  );
}
