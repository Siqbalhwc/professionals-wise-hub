"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { StudentResult } from "@/lib/content";

const num = (n: number) => String(Number(n));
const percent = (r: StudentResult) => Math.round((Number(r.marks_obtained) / Number(r.marks_total)) * 100);

/** Sliding row of student results. Moves by itself, pauses on hover or touch, and can be used with buttons or swipe. */
export default function ResultsSlider({ results }: { results: StudentResult[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  const move = useCallback((dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".result-card");
    const step = (card?.offsetWidth ?? 300) + 20;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    if (dir === 1 && atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
    else if (dir === -1 && el.scrollLeft <= 4) el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    else el.scrollBy({ left: dir * step, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (paused || results.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => move(1), 4500);
    return () => clearInterval(timer);
  }, [paused, results.length, move]);

  return (
    <div
      className="result-slider"
      role="region"
      aria-roledescription="carousel"
      aria-label="Recent student results"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
    >
      <div className="result-track" ref={track} tabIndex={0}>
        {results.map((r) => (
          <article className="result-card" key={r.id}>
            {r.image_url && <img src={r.image_url} alt={`Result in ${r.subject}`} loading="lazy" />}
            <div className="result-score">
              <b>{num(r.marks_obtained)}</b>
              <span>/ {num(r.marks_total)}</span>
              {r.grade && <span className="badge">{r.grade}</span>}
            </div>
            <div className="result-bar" aria-hidden="true"><i style={{ width: `${Math.min(100, percent(r))}%` }} /></div>
            <h3>{r.subject}</h3>
            {(r.course || r.term) && <p>{[r.course, r.term].filter(Boolean).join(" · ")}</p>}
            <small>{percent(r)}% · {r.student_name}</small>
          </article>
        ))}
      </div>
      {results.length > 1 && (
        <div className="slider-btns">
          <button type="button" onClick={() => move(-1)} aria-label="Previous result">‹</button>
          <button type="button" onClick={() => move(1)} aria-label="Next result">›</button>
        </div>
      )}
    </div>
  );
}
