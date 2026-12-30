"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import EditRow from "@/components/admin/EditRow";
import { uploadMedia } from "@/lib/upload";
import type { StudentResult } from "@/lib/content";
import { SUBJECTS } from "@/lib/study";

export default function ResultsAdmin() {
  const [rows, setRows] = useState<StudentResult[] | null>(null);
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from("student_results")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });
    if (error) setNotice({ ok: false, text: "Could not load results. Run 003_results_tutors_files.sql in Supabase first." });
    else setRows(data as StudentResult[]);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const student_name = String(f.get("student_name") || "").trim();
    const subject = String(f.get("subject") || "").trim();
    const course = String(f.get("course") || "").trim();
    const term = String(f.get("term") || "").trim();
    const grade = String(f.get("grade") || "").trim();
    const marks_obtained = Number(f.get("marks_obtained"));
    const marks_total = Number(f.get("marks_total") || 100);
    const consent = f.get("consent") === "on";
    const file = f.get("image") as File | null;
    const hasFile = !!file && file.size > 0;

    if (!student_name) return setNotice({ ok: false, text: "Add the student name as it should appear, for example initials." });
    if (!subject) return setNotice({ ok: false, text: "Add the subject." });
    if (!Number.isFinite(marks_obtained) || String(f.get("marks_obtained") || "") === "")
      return setNotice({ ok: false, text: "Add the marks obtained." });
    if (!Number.isFinite(marks_total) || marks_total <= 0) return setNotice({ ok: false, text: "Marks out of must be more than 0." });
    if (marks_obtained < 0 || marks_obtained > marks_total) return setNotice({ ok: false, text: "Marks obtained must be between 0 and the total." });
    if (!consent) return setNotice({ ok: false, text: "Tick the permission box. Only show a result the student has agreed to." });

    setBusy(true);
    setNotice(null);
    try {
      let image_url = "";
      if (hasFile) {
        if (!(file as File).type.startsWith("image/")) throw new Error("The picture must be a JPG, PNG or WebP image.");
        image_url = await uploadMedia(file as File, "results");
      }
      const first = rows && rows.length > 0 ? Math.min(...rows.map((r) => r.sort_order)) - 1 : 0;
      const { error } = await supabase.from("student_results").insert({
        student_name, subject, course, term, grade, marks_obtained, marks_total, image_url,
        consent: true, published: true, sort_order: first,
      });
      if (error) throw new Error("Could not save the result. Check that 003_results_tutors_files.sql has been run.");
      form.reset();
      setNotice({ ok: true, text: "Added. It slides on the home page within a minute." });
      load();
    } catch (err) {
      setNotice({ ok: false, text: (err as Error).message });
    }
    setBusy(false);
  }

  async function togglePublished(r: StudentResult) {
    await supabase.from("student_results").update({ published: !r.published }).eq("id", r.id);
    load();
  }

  async function showFirst(r: StudentResult) {
    const min = rows ? Math.min(...rows.map((x) => x.sort_order)) : 0;
    await supabase.from("student_results").update({ sort_order: min - 1 }).eq("id", r.id);
    load();
  }

  async function remove(r: StudentResult) {
    const { error } = await supabase.from("student_results").delete().eq("id", r.id);
    if (error) return setNotice({ ok: false, text: "Could not delete it." });
    load();
  }

  return (
    <div className="stack" style={{ gap: 24, maxWidth: 880 }}>
      <h2 style={{ margin: 0, fontFamily: "var(--display)", fontSize: 24 }}>Student results</h2>
      <p className="hint" style={{ margin: 0 }}>
        Post only real marks, and only with the student&apos;s permission. Use initials or a first name. If you add a picture, hide the full name,
        student number and anything private first. The section on the home page stays hidden until you add the first result.
      </p>

      <form className="panel" style={{ maxWidth: "none" }} onSubmit={onSubmit}>
        <span className="sub">Add a result</span>
        <div className="field-pair">
          <div className="field">
            <label htmlFor="sr-name">Student name as shown</label>
            <input id="sr-name" name="student_name" type="text" maxLength={60} placeholder="For example: S. A." />
          </div>
          <div className="field">
            <label htmlFor="sr-subject">Subject</label>
            <input id="sr-subject" name="subject" type="text" list="sr-subjects" maxLength={120} placeholder="For example: Financial accounting" />
            <datalist id="sr-subjects">{SUBJECTS.map((s) => <option key={s.slug} value={s.name} />)}</datalist>
          </div>
        </div>
        <div className="field-pair">
          <div className="field">
            <label htmlFor="sr-obt">Marks obtained</label>
            <input id="sr-obt" name="marks_obtained" type="number" step="0.01" min="0" />
          </div>
          <div className="field">
            <label htmlFor="sr-tot">Marks out of</label>
            <input id="sr-tot" name="marks_total" type="number" step="0.01" min="1" defaultValue={100} />
          </div>
          <div className="field">
            <label htmlFor="sr-grade">Grade (optional)</label>
            <input id="sr-grade" name="grade" type="text" maxLength={12} placeholder="A-" />
          </div>
        </div>
        <div className="field-pair">
          <div className="field">
            <label htmlFor="sr-course">Course (optional)</label>
            <input id="sr-course" name="course" type="text" maxLength={120} placeholder="For example: Managerial accounting" />
          </div>
          <div className="field">
            <label htmlFor="sr-term">Term (optional)</label>
            <input id="sr-term" name="term" type="text" maxLength={60} placeholder="Fall 2026" />
          </div>
        </div>
        <div className="field">
          <label htmlFor="sr-img">Picture of the result (optional, JPG, PNG or WebP)</label>
          <input id="sr-img" name="image" type="file" accept="image/jpeg,image/png,image/webp" style={{ height: "auto", padding: 10 }} />
        </div>
        <label className="chk" style={{ alignItems: "flex-start" }}>
          <input name="consent" type="checkbox" style={{ marginTop: 4 }} />
          <span>
            The student has agreed that this result may be shown on the website, and their name and any picture are shortened or hidden as they asked.
          </span>
        </label>
        <button className="btn btn-dark" type="submit" disabled={busy}>{busy ? "Saving..." : "Add result"}</button>
        {notice && <div className={notice.ok ? "msg-ok" : "msg-err"} role="status">{notice.text}</div>}
      </form>

      <div className="stack" style={{ gap: 12 }}>
        <span className="sub">All results</span>
        {rows && rows.length === 0 && <p className="hint">Nothing here yet. Add your first result above.</p>}
        {rows?.map((r) => (
          <article className="inq" key={r.id} style={{ opacity: r.published ? 1 : 0.6 }}>
            <div className="inq-top">
              <span className="who">{r.student_name} · {r.subject}</span>
              <span>{Number(r.marks_obtained)} / {Number(r.marks_total)}{r.grade ? ` · ${r.grade}` : ""}</span>
            </div>
            {(r.course || r.term) && <div className="hint">{[r.course, r.term].filter(Boolean).join(" · ")}</div>}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              <EditRow table="student_results" row={r} onSaved={load} fields={[
                { key: "student_name", label: "Student name (initials or first name)", required: true, max: 60 },
                { key: "subject", label: "Subject", required: true, max: 120 },
                { key: "course", label: "Course", max: 120 },
                { key: "term", label: "Term", max: 60 },
                { key: "marks_obtained", label: "Marks obtained", number: true, required: true },
                { key: "marks_total", label: "Out of", number: true, required: true },
                { key: "grade", label: "Grade", max: 12 },
              ]} />
              <button className="btn btn-line btn-sm" onClick={() => togglePublished(r)}>{r.published ? "Hide from site" : "Show on site"}</button>
              <button className="btn btn-line btn-sm" onClick={() => showFirst(r)}>Show first</button>
              <button className="btn btn-line btn-sm" onClick={() => remove(r)}>Delete</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
