import ResultsSlider from "./ResultsSlider";
import type { StudentResult } from "@/lib/content";

/** Home page section. It is hidden until at least one result has been added in the admin portal. */
export function ResultsSection({ results, text }: { results: StudentResult[]; text: { eyebrow: string; heading: string; text: string } }) {
  if (results.length === 0) return null;
  return (
    <section id="results" className="sec sec-sky">
      <div className="wrap results-grid">
        <div className="results-head">
          <span className="eyebrow">{text.eyebrow}</span>
          <h2 className="h2">{text.heading}</h2>
          <p className="lead">{text.text}</p>
        </div>
        <ResultsSlider results={results} />
      </div>
    </section>
  );
}
