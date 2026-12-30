"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import EditRow from "@/components/admin/EditRow";
import { uploadMedia } from "@/lib/upload";
import type { Tutor } from "@/lib/content";

export default function TutorsAdmin() {
  const [rows, setRows] = useState<Tutor[] | null>(null);
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from("tutors")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true });
    if (error) setNotice({ ok: false, text: "Could not load tutors. Run 003_results_tutors_files.sql in Supabase first." });
    else setRows(data as Tutor[]);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const name = String(f.get("name") || "").trim();
    const role = String(f.get("role") || "").trim();
    const subjects = String(f.get("subjects") || "").trim();
    const bio = String(f.get("bio") || "").trim();
    const credentials = String(f.get("credentials") || "").trim();
    const file = f.get("photo") as File | null;
    const hasFile = !!file && file.size > 0;

    if (!name) return setNotice({ ok: false, text: "Add the tutor's name." });
    if (!bio && !credentials) return setNotice({ ok: false, text: "Add a short bio or at least one qualification." });

    setBusy(true);
    setNotice(null);
    try {
      let photo_url = "";
      if (hasFile) {
        if (!(file as File).type.startsWith("image/")) throw new Error("The photo must be a JPG, PNG or WebP image.");
        photo_url = await uploadMedia(file as File, "tutors");
      }
      const last = rows && rows.length > 0 ? Math.max(...rows.map((r) => r.sort_order)) + 1 : 0;
      const { error } = await supabase.from("tutors").insert({
        name, role, subjects, bio, credentials, photo_url, published: true, sort_order: last,
      });
      if (error) throw new Error("Could not save the tutor. Check that 003_results_tutors_files.sql has been run.");
      form.reset();
      setNotice({ ok: true, text: "Added. It shows on the home page within a minute." });
      load();
    } catch (err) {
      setNotice({ ok: false, text: (err as Error).message });
    }
    setBusy(false);
  }

  async function togglePublished(t: Tutor) {
    await supabase.from("tutors").update({ published: !t.published }).eq("id", t.id);
    load();
  }

  async function remove(t: Tutor) {
    const { error } = await supabase.from("tutors").delete().eq("id", t.id);
    if (error) return setNotice({ ok: false, text: "Could not delete it." });
    load();
  }

  return (
    <div className="stack" style={{ gap: 24, maxWidth: 880 }}>
      <h2 style={{ margin: 0, fontFamily: "var(--display)", fontSize: 24 }}>Tutors</h2>
      <p className="hint" style={{ margin: 0 }}>
        Add only true details: the real name, qualifications and experience of a person who teaches. Never add a made-up person or a degree they do not hold.
        Profiles appear in the &ldquo;Who teaches you&rdquo; section on the home page.
      </p>

      <form className="panel" style={{ maxWidth: "none" }} onSubmit={onSubmit}>
        <span className="sub">Add a tutor</span>
        <div className="field-pair">
          <div className="field">
            <label htmlFor="t-name">Name</label>
            <input id="t-name" name="name" type="text" maxLength={80} />
          </div>
          <div className="field">
            <label htmlFor="t-role">Title (optional)</label>
            <input id="t-role" name="role" type="text" maxLength={120} placeholder="For example: Accounting and Excel tutor" />
          </div>
        </div>
        <div className="field">
          <label htmlFor="t-subjects">Subjects taught (optional)</label>
          <input id="t-subjects" name="subjects" type="text" maxLength={300} placeholder="Accounting, Excel, Power BI, SQL" />
        </div>
        <div className="field">
          <label htmlFor="t-bio">Short bio</label>
          <textarea id="t-bio" name="bio" rows={4} maxLength={1200} />
        </div>
        <div className="field">
          <label htmlFor="t-cred">Qualifications and experience (one per line)</label>
          <textarea id="t-cred" name="credentials" rows={4} maxLength={1200} />
        </div>
        <div className="field">
          <label htmlFor="t-photo">Photo (optional, JPG, PNG or WebP)</label>
          <input id="t-photo" name="photo" type="file" accept="image/jpeg,image/png,image/webp" style={{ height: "auto", padding: 10 }} />
        </div>
        <button className="btn btn-dark" type="submit" disabled={busy}>{busy ? "Saving..." : "Add tutor"}</button>
        {notice && <div className={notice.ok ? "msg-ok" : "msg-err"} role="status">{notice.text}</div>}
      </form>

      <div className="stack" style={{ gap: 12 }}>
        <span className="sub">All tutors</span>
        {rows && rows.length === 0 && <p className="hint">Nothing here yet. Add your first tutor above.</p>}
        {rows?.map((t) => (
          <article className="inq" key={t.id} style={{ opacity: t.published ? 1 : 0.6 }}>
            <div className="inq-top">
              <span className="who">{t.name}</span>
              <span>{t.role}</span>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              <EditRow table="tutors" row={t} onSaved={load} fields={[
                { key: "name", label: "Name", required: true, max: 80 },
                { key: "role", label: "Title", max: 120 },
                { key: "subjects", label: "Subjects taught", max: 300 },
                { key: "bio", label: "Short bio", long: true, max: 1200 },
                { key: "credentials", label: "Qualifications and experience", long: true, max: 1200 },
              ]} />
              <button className="btn btn-line btn-sm" onClick={() => togglePublished(t)}>{t.published ? "Hide from site" : "Show on site"}</button>
              <button className="btn btn-line btn-sm" onClick={() => remove(t)}>Delete</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
