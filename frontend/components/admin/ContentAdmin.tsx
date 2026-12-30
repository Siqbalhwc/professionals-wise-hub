"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { supabase } from "@/lib/supabase";
import { uploadMedia } from "@/lib/upload";
import { suggestKeywords } from "@/lib/seo";
import { DOCUMENTS, type Doc } from "@/lib/text/documents";
import { LOCKED_KEYS, changes, isImage, isLockedValue, isUrl, merge } from "@/lib/text/merge";

type Path = (string | number)[];
type Notice = { ok: boolean; text: string } | null;

const LABELS: Record<string, string> = {
  metaTitle: "Google title (SEO title)", metaDescription: "Google description (meta description)", keywords: "Keywords (separate with commas)",
  faqs: "Questions and answers", q: "Question", a: "Answer", href: "Link", forWho: "Who it is for", includes: "What is included",
  receive: "What you receive", source: "Link to the university's course page",
};
const label = (k: string | number) =>
  typeof k === "number" ? `Item ${k + 1}` : LABELS[k] ?? k.replace(/([A-Z])/g, " $1").replace(/(\d+)/g, " $1").toLowerCase().replace(/^./, (c) => c.toUpperCase());

function setAt(obj: unknown, path: Path, value: string): unknown {
  if (path.length === 0) return value;
  const [head, ...rest] = path;
  const copy = (Array.isArray(obj) ? [...obj] : { ...(obj as object) }) as Record<string | number, unknown>;
  copy[head] = setAt(copy[head], rest, value);
  return copy;
}

/** All readable words of a page, used to suggest SEO wording. */
function words(value: unknown, key = ""): string[] {
  if (["metaTitle", "metaDescription", "keywords", "search"].includes(key) || LOCKED_KEYS.has(key)) return [];
  if (typeof value === "string") return isImage(value) || isUrl(value) || isLockedValue(value) ? [] : [value];
  if (value && typeof value === "object") return Object.entries(value).flatMap(([k, v]) => words(v, k));
  return [];
}

export default function ContentAdmin() {
  const [id, setId] = useState("home");
  const unsaved = useRef(false);

  function choose(next: string) {
    if (unsaved.current && !window.confirm("You have unsaved changes on this page. Leave without saving?")) return;
    unsaved.current = false;
    setId(next);
  }
  const groups = [...new Set(DOCUMENTS.map((d) => d.group))];
  const doc = DOCUMENTS.find((d) => d.id === id)!;

  return (
    <div className="stack" style={{ gap: 20, maxWidth: 880 }}>
      <h2 style={{ margin: 0, fontFamily: "var(--display)", fontSize: 24 }}>Page content</h2>
      <p className="hint" style={{ margin: 0 }}>
        Change headings, text and pictures. The layout stays the same. Empty a box and save to bring back the original wording.
        Blog posts, study resources, student results, tutors and contact details have their own tabs.
      </p>
      <div className="field">
        <label htmlFor="pc-page">Which page do you want to change?</label>
        <select id="pc-page" value={id} onChange={(e) => choose(e.target.value)}>
          {groups.map((g) => (
            <optgroup label={g} key={g}>
              {DOCUMENTS.filter((d) => d.group === g).map((d) => <option value={d.id} key={d.id}>{d.label}</option>)}
            </optgroup>
          ))}
        </select>
      </div>
      <Editor key={doc.id} doc={doc} onDirty={(d) => { unsaved.current = d; }} />
    </div>
  );
}

function Editor({ doc, onDirty }: { doc: Doc; onDirty: (dirty: boolean) => void }) {
  const [values, setValues] = useState<unknown>(null);
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);

  const load = useCallback(async () => {
    const { data, error } = await supabase.from("page_content").select("fields").eq("page", doc.id).maybeSingle();
    if (error) return setNotice({ ok: false, text: "Could not load. Run 004_page_content.sql in the Supabase SQL Editor first." });
    setValues(merge(doc.fields, data?.fields));
  }, [doc]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    onDirty(dirty);
  }, [dirty, onDirty]);

  // Warn before closing the browser tab with unsaved work.
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  function change(path: Path, value: string) {
    setValues((v: unknown) => setAt(v, path, value));
    setDirty(true);
    setNotice(null);
  }

  async function save() {
    setBusy(true);
    const fields = changes(doc.fields, values);
    const { error } = fields
      ? await supabase.from("page_content").upsert({ page: doc.id, fields, updated_at: new Date().toISOString() })
      : await supabase.from("page_content").delete().eq("page", doc.id);
    setBusy(false);
    if (error) return setNotice({ ok: false, text: "Could not save. Check that 004_page_content.sql has been run and that you are signed in as admin." });
    setDirty(false);
    setValues(merge(doc.fields, fields));
    setNotice({ ok: true, text: "Saved. The website will show the change within a minute or two." });
  }

  async function upload(path: Path, file: File) {
    setNotice(null);
    try {
      if (!file.type.startsWith("image/")) throw new Error("Choose a JPG, PNG, WebP or GIF picture.");
      change(path, await uploadMedia(file, "pages"));
    } catch (err) {
      setNotice({ ok: false, text: (err as Error).message });
    }
  }

  function suggest() {
    const all = values as Record<string, unknown>;
    const base = (all.search ? ["search"] : []) as Path;
    const current = (all.search ?? all) as Record<string, string>;
    const heading = String(all.heading ?? (all.hero as Record<string, string> | undefined)?.headline ?? current.metaTitle ?? doc.label);
    const keywords = suggestKeywords(heading, words(values).join(".\n")).join(", ");
    if (!keywords) return setNotice({ ok: false, text: "There is not enough text on this page to suggest keywords." });
    change([...base, "keywords"], keywords);
    setNotice({ ok: true, text: "Keywords suggested from this page's text. Check them, then press Save." });
  }

  if (values === null) return notice ? <div className="msg-err" role="alert">{notice.text}</div> : <p className="hint">Loading...</p>;

  const render = (def: unknown, value: unknown, path: Path): React.ReactNode => {
    const key = path[path.length - 1];
    if (typeof key === "string" && LOCKED_KEYS.has(key)) return null;
    const fieldId = `pc-${path.join("-")}`;

    if (def && typeof def === "object") {
      const entries = Object.keys(def).map((k) => (Array.isArray(def) ? Number(k) : k));
      const children = entries.map((k) =>
        render((def as Record<string | number, unknown>)[k], (value as Record<string | number, unknown>)[k], [...path, k]),
      );
      if (path.length === 0) return children;
      return (
        <fieldset key={fieldId} style={{ border: "1px solid var(--line)", borderRadius: 10, padding: 16, display: "flex", flexDirection: "column", gap: 14 }}>
          <legend style={{ fontWeight: 700, padding: "0 6px" }}>{key === "search" ? "Google search (SEO)" : label(key)}</legend>
          {children}
        </fieldset>
      );
    }

    const original = String(def);
    if (isLockedValue(original)) return null;
    const text = String(value ?? "");
    const limit = key === "metaTitle" ? 60 : key === "metaDescription" ? 160 : 0;
    return (
      <div className="field" key={fieldId}>
        <label htmlFor={fieldId}>{label(key)}{text !== original && <span className="hint"> · changed</span>}</label>
        {isImage(original) ? (
          <>
            {text && <img src={text} alt="" style={{ maxWidth: 240, maxHeight: 140, objectFit: "contain", alignSelf: "flex-start" }} />}
            <input id={fieldId} type="file" accept="image/jpeg,image/png,image/webp,image/gif" style={{ height: "auto", padding: 10 }}
              onChange={(e) => e.target.files?.[0] && upload(path, e.target.files[0])} />
          </>
        ) : text.length > 70 || original.length > 70 || key === "keywords" ? (
          <textarea id={fieldId} rows={3} value={text} onChange={(e) => change(path, e.target.value)} />
        ) : (
          <input id={fieldId} type="text" value={text} onChange={(e) => change(path, e.target.value)} />
        )}
        {limit > 0 && <span className="hint">{text.length} characters (aim for {limit} or fewer)</span>}
        {text !== original && (
          <button type="button" className="linklike" style={{ alignSelf: "flex-start" }} onClick={() => change(path, original)}>Use the original</button>
        )}
      </div>
    );
  };

  const fields = doc.fields as Record<string, unknown>;
  const hasKeywords = "keywords" in fields || "search" in fields;

  return (
    <div className="panel" style={{ maxWidth: "none" }}>
      <a href={doc.path} target="_blank" rel="noopener noreferrer">View this page</a>
      {hasKeywords && <button type="button" className="btn btn-line btn-sm" style={{ alignSelf: "flex-start" }} onClick={suggest}>Suggest keywords from the page text</button>}
      {render(doc.fields, values, [])}
      <div style={{ position: "sticky", bottom: 0, background: "#fff", padding: "12px 0", display: "flex", flexDirection: "column", gap: 10 }}>
        <button className="btn btn-dark" type="button" onClick={save} disabled={busy || !dirty} style={{ alignSelf: "flex-start" }}>
          {busy ? "Saving..." : "Save changes"}
        </button>
        {dirty && !notice && <span className="hint">You have unsaved changes. Remember to save.</span>}
        {notice && <div className={notice.ok ? "msg-ok" : "msg-err"} role="status">{notice.text}</div>}
      </div>
    </div>
  );
}
