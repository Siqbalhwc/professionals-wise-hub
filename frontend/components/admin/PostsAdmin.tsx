"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabase";
import { analyse, seoChecks, slugify, wordCount } from "@/lib/seo";
import { uploadMedia } from "@/lib/upload";
import { Markdown } from "@/components/Markdown";

type Row = {
  id: string;
  slug: string;
  title: string;
  status: "draft" | "published";
  published_at: string | null;
  updated_at: string;
};

type Draft = {
  id?: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  cover_url: string;
  category: string;
  keywords: string;
  seo_title: string;
  meta_description: string;
  status: "draft" | "published";
  published_at: string | null;
};

const EMPTY: Draft = {
  slug: "",
  title: "",
  excerpt: "",
  body: "",
  cover_url: "",
  category: "",
  keywords: "",
  seo_title: "",
  meta_description: "",
  status: "draft",
  published_at: null,
};

const CATEGORIES = ["Bookkeeping", "Excel", "Power BI", "Databases", "Study guides", "News"];

const splitKeywords = (s: string) =>
  s
    .split(",")
    .map((k) => k.trim())
    .filter(Boolean)
    .slice(0, 15);

export default function PostsAdmin() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from("posts")
      .select("id,slug,title,status,published_at,updated_at")
      .order("updated_at", { ascending: false });
    if (error) setNotice({ ok: false, text: "Could not load posts. Run 002_content.sql in Supabase first." });
    else setRows(data as Row[]);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function edit(id: string) {
    const { data, error } = await supabase.from("posts").select("*").eq("id", id).single();
    if (error || !data) return setNotice({ ok: false, text: "Could not open that post." });
    setNotice(null);
    setDraft({ ...data, keywords: (data.keywords || []).join(", ") } as Draft);
  }

  async function remove(id: string) {
    const { error } = await supabase.from("posts").delete().eq("id", id);
    if (error) return setNotice({ ok: false, text: "Could not delete the post." });
    setNotice({ ok: true, text: "Post deleted." });
    load();
  }

  if (draft) {
    return (
      <Editor
        initial={draft}
        onClose={(msg) => {
          setDraft(null);
          if (msg) setNotice({ ok: true, text: msg });
          load();
        }}
      />
    );
  }

  return (
    <div className="stack" style={{ gap: 16, maxWidth: 880 }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
        <h2 style={{ margin: 0, fontFamily: "var(--display)", fontSize: 24 }}>Blog posts</h2>
        <button className="btn btn-dark" onClick={() => { setNotice(null); setDraft(EMPTY); }}>
          New post
        </button>
      </div>
      {notice && <div className={notice.ok ? "msg-ok" : "msg-err"} role="status">{notice.text}</div>}
      {rows && rows.length === 0 && <p className="hint">No posts yet. Click New post and paste your first article.</p>}
      {rows?.map((r) => (
        <ListRow key={r.id} row={r} onEdit={() => edit(r.id)} onDelete={() => remove(r.id)} />
      ))}
    </div>
  );
}

function ListRow({ row, onEdit, onDelete }: { row: Row; onEdit: () => void; onDelete: () => void }) {
  const [confirm, setConfirm] = useState(false);
  return (
    <article className="inq">
      <div className="inq-top">
        <span className="who">{row.title}</span>
        <span className={row.status === "published" ? "pill-ok" : "pill-draft"}>
          {row.status === "published" ? "Published" : "Draft"}
        </span>
      </div>
      <div className="hint">/blog/{row.slug} · updated {new Date(row.updated_at).toLocaleDateString()}</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        <button className="btn btn-line btn-sm" onClick={onEdit}>Edit</button>
        {row.status === "published" && (
          <a className="btn btn-line btn-sm" href={`/blog/${row.slug}`} target="_blank" rel="noopener noreferrer">View</a>
        )}
        {confirm ? (
          <>
            <button className="btn btn-danger btn-sm" onClick={onDelete}>Yes, delete</button>
            <button className="btn btn-line btn-sm" onClick={() => setConfirm(false)}>Cancel</button>
          </>
        ) : (
          <button className="btn btn-line btn-sm" onClick={() => setConfirm(true)}>Delete</button>
        )}
      </div>
    </article>
  );
}

function Editor({ initial, onClose }: { initial: Draft; onClose: (message?: string) => void }) {
  const [d, setD] = useState<Draft>(initial);
  const [slugTouched, setSlugTouched] = useState(Boolean(initial.id));
  const [preview, setPreview] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const set = (patch: Partial<Draft>) => {
    setD((prev) => ({ ...prev, ...patch }));
    setMsg(null);
  };

  const checks = useMemo(
    () =>
      seoChecks({
        title: d.title,
        slug: d.slug,
        body: d.body,
        keywords: splitKeywords(d.keywords),
        seoTitle: d.seo_title,
        metaDescription: d.meta_description,
      }),
    [d],
  );
  const words = useMemo(() => wordCount(d.body), [d.body]);

  function suggest() {
    if (!d.body.trim()) return setMsg({ ok: false, text: "Paste your article text first, then click the button." });
    const r = analyse(d.title, d.body);
    setD((prev) => ({
      ...prev,
      keywords: r.keywords.join(", "),
      seo_title: r.seoTitle,
      meta_description: r.metaDescription,
      excerpt: prev.excerpt || r.excerpt,
      slug: slugTouched ? prev.slug : r.slug,
    }));
    setMsg({ ok: true, text: "SEO suggestions filled in below. Read them, change anything you like, then save." });
  }

  async function uploadCover(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    try {
      const url = await uploadMedia(file, "covers");
      set({ cover_url: url });
    } catch (e) {
      setMsg({ ok: false, text: (e as Error).message });
    }
    setBusy(false);
  }

  async function save(status: "draft" | "published") {
    if (!d.title.trim()) return setMsg({ ok: false, text: "Please add a title." });
    const slug = d.slug.trim() || slugify(d.title);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug))
      return setMsg({ ok: false, text: "The web address can only use lowercase letters, numbers and single hyphens." });
    if (status === "published" && !d.body.trim()) return setMsg({ ok: false, text: "Add the article text before publishing." });
    if (d.cover_url && !/^https:\/\//i.test(d.cover_url)) return setMsg({ ok: false, text: "The cover image link must start with https://" });

    const payload = {
      slug,
      title: d.title.trim(),
      excerpt: d.excerpt.trim().slice(0, 400),
      body: d.body,
      cover_url: d.cover_url.trim(),
      category: d.category.trim(),
      keywords: splitKeywords(d.keywords),
      seo_title: d.seo_title.trim(),
      meta_description: d.meta_description.trim().slice(0, 320),
      status,
      published_at: status === "published" ? d.published_at || new Date().toISOString() : d.published_at,
      updated_at: new Date().toISOString(),
    };

    setBusy(true);
    const { error } = d.id
      ? await supabase.from("posts").update(payload).eq("id", d.id)
      : await supabase.from("posts").insert(payload);
    setBusy(false);

    if (error) {
      return setMsg({
        ok: false,
        text: error.code === "23505" ? "That web address is already used by another post. Change the slug." : "Could not save the post.",
      });
    }
    onClose(status === "published" ? "Published. The article appears on the site within a minute." : "Draft saved.");
  }

  return (
    <div className="editor">
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
        <h2 style={{ margin: 0, fontFamily: "var(--display)", fontSize: 24 }}>{d.id ? "Edit post" : "New post"}</h2>
        <button className="btn btn-line btn-sm" onClick={() => onClose()}>Back to all posts</button>
      </div>

      <div className="panel" style={{ maxWidth: "none" }}>
        <div className="field">
          <label htmlFor="p-title">Title</label>
          <input
            id="p-title"
            type="text"
            value={d.title}
            maxLength={200}
            onChange={(e) => set({ title: e.target.value, ...(slugTouched ? {} : { slug: slugify(e.target.value) }) })}
          />
        </div>
        <div className="field">
          <label htmlFor="p-cat">Category</label>
          <input id="p-cat" type="text" list="p-cats" value={d.category} maxLength={80} onChange={(e) => set({ category: e.target.value })} />
          <datalist id="p-cats">{CATEGORIES.map((c) => <option key={c} value={c} />)}</datalist>
        </div>
        <div className="field">
          <label htmlFor="p-body">Article text</label>
          <p className="hint" style={{ margin: 0 }}>
            Paste your article here. Start a line with # for a heading or ## for a smaller one, - for bullet points, and use **bold** for emphasis. {words} words.
          </p>
          <div style={{ display: "flex", gap: 8 }}>
            <button type="button" className={preview ? "btn btn-line btn-sm" : "btn btn-dark btn-sm"} onClick={() => setPreview(false)}>Write</button>
            <button type="button" className={preview ? "btn btn-dark btn-sm" : "btn btn-line btn-sm"} onClick={() => setPreview(true)}>Preview</button>
          </div>
          {preview ? (
            <div className="preview-box"><Markdown source={d.body || "Nothing to preview yet."} /></div>
          ) : (
            <textarea id="p-body" rows={16} value={d.body} onChange={(e) => set({ body: e.target.value })} />
          )}
        </div>
        <div className="field">
          <label htmlFor="p-cover">Cover image</label>
          <input id="p-cover" type="text" value={d.cover_url} placeholder="https://... or upload below" onChange={(e) => set({ cover_url: e.target.value })} />
          <input
            id="p-cover-file"
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            aria-label="Upload a cover image"
            disabled={busy}
            onChange={(e) => uploadCover(e.target.files?.[0])}
            style={{ height: "auto", padding: 10 }}
          />
          {d.cover_url && <img src={d.cover_url} alt="" style={{ maxWidth: 240, borderRadius: 8 }} />}
        </div>
      </div>

      <div className="panel" style={{ maxWidth: "none" }}>
        <span className="sub">SEO</span>
        <button type="button" className="btn btn-gold" onClick={suggest}>Analyse my text and suggest SEO</button>
        <div className="field">
          <label htmlFor="p-keys">Keywords (separate with commas)</label>
          <input id="p-keys" type="text" value={d.keywords} onChange={(e) => set({ keywords: e.target.value })} />
        </div>
        <div className="field">
          <label htmlFor="p-seot">SEO title ({d.seo_title.length}/60)</label>
          <input id="p-seot" type="text" value={d.seo_title} maxLength={120} onChange={(e) => set({ seo_title: e.target.value })} />
        </div>
        <div className="field">
          <label htmlFor="p-meta">Meta description ({d.meta_description.length}/160)</label>
          <textarea id="p-meta" rows={3} value={d.meta_description} maxLength={320} onChange={(e) => set({ meta_description: e.target.value })} />
        </div>
        <div className="field">
          <label htmlFor="p-exc">Short summary shown on the blog list</label>
          <textarea id="p-exc" rows={2} value={d.excerpt} maxLength={400} onChange={(e) => set({ excerpt: e.target.value })} />
        </div>
        <div className="field">
          <label htmlFor="p-slug">Web address</label>
          <div className="slug-row">
            <span className="hint">/blog/</span>
            <input
              id="p-slug"
              type="text"
              value={d.slug}
              maxLength={120}
              onChange={(e) => { setSlugTouched(true); set({ slug: e.target.value.toLowerCase() }); }}
            />
          </div>
        </div>
        <div className="seo-list" aria-label="SEO checklist">
          {checks.map((c) => (
            <div key={c.text} className={c.ok ? "chk ok" : "chk warn"}>
              <span aria-hidden="true">{c.ok ? "✓" : "!"}</span>
              <span>{c.text}</span>
            </div>
          ))}
        </div>
        <div className="hint">Google shows the first 50 to 60 characters of the SEO title and about 155 of the description.</div>
      </div>

      {msg && <div className={msg.ok ? "msg-ok" : "msg-err"} role="status">{msg.text}</div>}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        <button className="btn btn-dark" disabled={busy} onClick={() => save("published")}>
          {d.status === "published" ? "Save and keep published" : "Publish"}
        </button>
        <button className="btn btn-line" disabled={busy} onClick={() => save("draft")}>Save as draft</button>
      </div>
    </div>
  );
}
