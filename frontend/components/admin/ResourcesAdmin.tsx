"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import EditRow from "@/components/admin/EditRow";
import { MAX_UPLOAD_MB, uploadMedia } from "@/lib/upload";
import type { Resource } from "@/lib/content";
import { kindLabel } from "@/components/ResourceCard";

const KINDS: Resource["kind"][] = ["pdf", "video", "image", "text", "link"];
const SUBJECTS = [
  "Financial accounting",
  "Managerial accounting",
  "Excel for finance",
  "Business statistics",
  "Data analysis with Power BI",
  "Databases and SQL",
];

export default function ResourcesAdmin() {
  const [rows, setRows] = useState<Resource[] | null>(null);
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const [kind, setKind] = useState<Resource["kind"]>("pdf");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const { data, error } = await supabase.from("resources").select("*").order("created_at", { ascending: false });
    if (error) setNotice({ ok: false, text: "Could not load resources. Run 002_content.sql in Supabase first." });
    else setRows(data as Resource[]);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const title = String(f.get("title") || "").trim();
    const description = String(f.get("description") || "").trim();
    const subject = String(f.get("subject") || "").trim();
    const externalUrl = String(f.get("external_url") || "").trim();
    const body = String(f.get("body") || "");
    const file = f.get("file") as File | null;
    const hasFile = !!file && file.size > 0;

    if (!title) return setNotice({ ok: false, text: "Please add a title." });
    if (externalUrl && !/^https:\/\//i.test(externalUrl)) return setNotice({ ok: false, text: "Links must start with https://" });
    if ((kind === "pdf" || kind === "image") && !hasFile && !externalUrl)
      return setNotice({ ok: false, text: "Choose a file to upload, or paste a link." });
    if (kind === "video" && !hasFile && !externalUrl)
      return setNotice({ ok: false, text: "Upload a video file, or paste a YouTube link." });
    if (kind === "link" && !externalUrl) return setNotice({ ok: false, text: "Paste the link." });
    if (kind === "text" && !body.trim()) return setNotice({ ok: false, text: "Paste the notes text." });

    setBusy(true);
    setNotice(null);
    try {
      let fileUrl = "";
      if (hasFile && kind !== "link" && kind !== "text") fileUrl = await uploadMedia(file as File, kind);
      const { error } = await supabase.from("resources").insert({
        title,
        description,
        subject,
        kind,
        file_url: fileUrl,
        external_url: externalUrl,
        body: kind === "text" ? body : "",
        published: true,
      });
      if (error) throw new Error("Could not save the resource.");
      form.reset();
      setNotice({ ok: true, text: "Added. It appears in the Study Hub within a minute." });
      load();
    } catch (err) {
      setNotice({ ok: false, text: (err as Error).message });
    }
    setBusy(false);
  }

  async function togglePublished(r: Resource) {
    await supabase.from("resources").update({ published: !r.published }).eq("id", r.id);
    load();
  }

  async function remove(r: Resource) {
    const { error } = await supabase.from("resources").delete().eq("id", r.id);
    if (error) return setNotice({ ok: false, text: "Could not delete it." });
    load();
  }

  return (
    <div className="stack" style={{ gap: 24, maxWidth: 880 }}>
      <h2 style={{ margin: 0, fontFamily: "var(--display)", fontSize: 24 }}>Study resources</h2>

      <form className="panel" style={{ maxWidth: "none" }} onSubmit={onSubmit}>
        <span className="sub">Add a resource</span>
        <div className="field">
          <label htmlFor="r-kind">Type</label>
          <select id="r-kind" value={kind} onChange={(e) => setKind(e.target.value as Resource["kind"])}>
            {KINDS.map((k) => (
              <option key={k} value={k}>{kindLabel(k)}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="r-title">Title</label>
          <input id="r-title" name="title" type="text" maxLength={200} />
        </div>
        <div className="field">
          <label htmlFor="r-subject">Subject</label>
          <input id="r-subject" name="subject" type="text" list="r-subjects" maxLength={120} />
          <datalist id="r-subjects">{SUBJECTS.map((s) => <option key={s} value={s} />)}</datalist>
        </div>
        <div className="field">
          <label htmlFor="r-desc">Short description</label>
          <textarea id="r-desc" name="description" rows={2} maxLength={600} />
        </div>
        {(kind === "pdf" || kind === "image" || kind === "video") && (
          <div className="field">
            <label htmlFor="r-file">
              Upload a file (up to {MAX_UPLOAD_MB} MB){" "}
              {kind === "pdf" ? "PDF" : kind === "image" ? "JPG, PNG, WebP or GIF" : "MP4 or WebM"}
            </label>
            <input
              id="r-file"
              name="file"
              type="file"
              accept={kind === "pdf" ? "application/pdf" : kind === "image" ? "image/jpeg,image/png,image/webp,image/gif" : "video/mp4,video/webm"}
              style={{ height: "auto", padding: 10 }}
            />
          </div>
        )}
        {(kind === "video" || kind === "link" || kind === "pdf" || kind === "image") && (
          <div className="field">
            <label htmlFor="r-url">
              {kind === "video" ? "Or paste a YouTube link (best for long videos)" : kind === "link" ? "Link" : "Or paste a link instead of uploading"}
            </label>
            <input id="r-url" name="external_url" type="text" placeholder="https://" />
          </div>
        )}
        {kind === "text" && (
          <div className="field">
            <label htmlFor="r-body">Notes text</label>
            <textarea id="r-body" name="body" rows={8} />
          </div>
        )}
        <button className="btn btn-dark" type="submit" disabled={busy}>{busy ? "Uploading..." : "Add resource"}</button>
        {notice && <div className={notice.ok ? "msg-ok" : "msg-err"} role="status">{notice.text}</div>}
      </form>

      <div className="stack" style={{ gap: 12 }}>
        <span className="sub">All resources</span>
        {rows && rows.length === 0 && <p className="hint">Nothing here yet. Add your first resource above.</p>}
        {rows?.map((r) => (
          <article className="inq" key={r.id} style={{ opacity: r.published ? 1 : 0.6 }}>
            <div className="inq-top">
              <span className="who">{r.title}</span>
              <span>{kindLabel(r.kind)}{r.subject ? ` · ${r.subject}` : ""}</span>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              <EditRow table="resources" row={r} onSaved={load} fields={[
                { key: "title", label: "Title", required: true, max: 200 },
                { key: "subject", label: "Subject", max: 120 },
                { key: "description", label: "Short description", long: true, max: 600 },
                ...(r.kind === "text" ? [{ key: "body", label: "Notes text", long: true, required: true }] : []),
              ]} />
              <button className="btn btn-line btn-sm" onClick={() => togglePublished(r)}>{r.published ? "Hide from site" : "Show on site"}</button>
              <button className="btn btn-line btn-sm" onClick={() => remove(r)}>Delete</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
