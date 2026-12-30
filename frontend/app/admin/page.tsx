"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase, supabaseConfigured } from "@/lib/supabase";
import { DEFAULT_SETTINGS, SETTING_KEYS, type SiteSettings } from "@/lib/settings";
import ContentAdmin from "@/components/admin/ContentAdmin";
import PostsAdmin from "@/components/admin/PostsAdmin";
import ResourcesAdmin from "@/components/admin/ResourcesAdmin";
import ResultsAdmin from "@/components/admin/ResultsAdmin";
import TutorsAdmin from "@/components/admin/TutorsAdmin";

type Inquiry = {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  created_at: string;
  handled: boolean;
};

const DETAIL_FIELDS: { key: keyof SiteSettings; label: string; hint: string }[] = [
  { key: "phone", label: "Phone number", hint: "+966 56 718 7889" },
  { key: "whatsapp", label: "WhatsApp number", hint: "+966 56 718 7889" },
  { key: "email", label: "Email address", hint: "name@yourdomain.com" },
  { key: "hours", label: "Working hours (shown in the top bar, contact section and footer)", hint: "Mon to Sat, 10:00 to 20:00 Pakistan time (PKT)" },
];

const SOCIAL_FIELDS: { key: keyof SiteSettings; label: string; hint: string }[] = [
  { key: "linkedin", label: "LinkedIn page link", hint: "https://www.linkedin.com/in/your-name" },
  { key: "instagram", label: "Instagram profile link", hint: "https://www.instagram.com/your-name" },
  { key: "facebook", label: "Facebook page link", hint: "https://www.facebook.com/your-page" },
  { key: "youtube", label: "YouTube channel link", hint: "https://www.youtube.com/@your-channel" },
];

function validate(v: SiteSettings): string | null {
  for (const key of ["phone", "whatsapp"] as const) {
    if (v[key] && !/^[0-9+()\-\s]{5,30}$/.test(v[key])) {
      return `${key === "phone" ? "Phone" : "WhatsApp"} number can only contain digits, spaces, + ( ) and -.`;
    }
  }
  if (v.email && !/^\S+@\S+\.\S+$/.test(v.email)) return "Email address does not look right.";
  for (const f of SOCIAL_FIELDS) {
    const val = v[f.key];
    if (val && !/^https:\/\/\S+$/i.test(val)) return `${f.label} must start with https://`;
  }
  return null;
}

export default function AdminPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setReady(true);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  if (!supabaseConfigured) {
    return (
      <main className="wrap login">
        <div className="panel">
          <h2>Setup needed</h2>
          <p className="hint">
            The Supabase address and key are missing. Add them to <code>frontend/.env.local</code> and restart the site.
          </p>
        </div>
      </main>
    );
  }
  if (!ready) return null;
  return session ? <Dashboard session={session} /> : <Login />;
}

function Login() {
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [busy, setBusy] = useState(false);

  async function forgot() {
    const email = (document.getElementById("a-email") as HTMLInputElement | null)?.value.trim();
    setInfo("");
    if (!email) return setError("Type your email above first, then click Forgot password.");
    setError("");
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/admin/reset`,
    });
    if (error) setError("Could not send the reset email. Please try again in a few minutes.");
    else setInfo("If that email belongs to the admin, a reset link is on its way. Check your inbox and spam folder.");
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    setInfo("");
    const { error } = await supabase.auth.signInWithPassword({
      email: String(data.get("email") || ""),
      password: String(data.get("password") || ""),
    });
    setBusy(false);
    if (error) setError("Email or password is not correct.");
  }

  return (
    <main className="wrap login">
      <form className="panel" onSubmit={onSubmit}>
        <span className="sub">Admin</span>
        <h2>Sign in</h2>
        <div className="field">
          <label htmlFor="a-email">Email</label>
          <input id="a-email" name="email" type="email" autoComplete="username" required />
        </div>
        <div className="field">
          <label htmlFor="a-pass">Password</label>
          <input id="a-pass" name="password" type="password" autoComplete="current-password" required />
        </div>
        <button className="btn btn-dark" type="submit" disabled={busy}>
          {busy ? "Signing in..." : "Sign in"}
        </button>
        <button className="linklike" type="button" onClick={forgot}>Forgot password?</button>
        {error && <div className="msg-err" role="alert">{error}</div>}
        {info && <div className="msg-ok" role="status">{info}</div>}
      </form>
    </main>
  );
}

function Dashboard({ session }: { session: Session }) {
  const [tab, setTab] = useState<"content" | "contact" | "posts" | "resources" | "results" | "tutors" | "enquiries">("content");

  return (
    <>
      <div className="admin-bar">
        <div className="wrap">
          <div>
            <strong style={{ fontFamily: "var(--display)", fontSize: 20 }}>Wise Hub</strong>
            <span className="tagadmin">Admin</span>
          </div>
          <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
            <span style={{ fontSize: 14, color: "var(--on-deep)" }}>{session.user.email}</span>
            <button type="button" onClick={() => supabase.auth.signOut()}>Sign out</button>
          </div>
        </div>
      </div>
      <main className="wrap admin-main">
        <div className="tabs" role="tablist">
          <button className="tab" role="tab" aria-selected={tab === "content"} onClick={() => setTab("content")}>
            Page content
          </button>
          <button className="tab" role="tab" aria-selected={tab === "posts"} onClick={() => setTab("posts")}>
            Blog posts
          </button>
          <button className="tab" role="tab" aria-selected={tab === "resources"} onClick={() => setTab("resources")}>
            Study resources
          </button>
          <button className="tab" role="tab" aria-selected={tab === "results"} onClick={() => setTab("results")}>
            Student results
          </button>
          <button className="tab" role="tab" aria-selected={tab === "tutors"} onClick={() => setTab("tutors")}>
            Tutors
          </button>
          <button className="tab" role="tab" aria-selected={tab === "contact"} onClick={() => setTab("contact")}>
            Contact and social
          </button>
          <button className="tab" role="tab" aria-selected={tab === "enquiries"} onClick={() => setTab("enquiries")}>
            Enquiries
          </button>
        </div>
        {tab === "content" && <ContentAdmin />}
        {tab === "posts" && <PostsAdmin />}
        {tab === "resources" && <ResourcesAdmin />}
        {tab === "results" && <ResultsAdmin />}
        {tab === "tutors" && <TutorsAdmin />}
        {tab === "contact" && <ContactSettings />}
        {tab === "enquiries" && <Enquiries />}
      </main>
    </>
  );
}

function ContactSettings() {
  const [values, setValues] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [loaded, setLoaded] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    supabase
      .from("site_settings")
      .select(SETTING_KEYS.join(","))
      .eq("id", 1)
      .maybeSingle()
      .then(({ data }) => {
        if (data) setValues({ ...DEFAULT_SETTINGS, ...(data as unknown as Partial<SiteSettings>) });
        setLoaded(true);
      });
  }, []);

  function change(key: keyof SiteSettings, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
    setDirty(true);
    setMessage(null);
  }

  async function save() {
    const trimmed = Object.fromEntries(SETTING_KEYS.map((k) => [k, values[k].trim()])) as SiteSettings;
    const problem = validate(trimmed);
    if (problem) return setMessage({ ok: false, text: problem });

    setBusy(true);
    const { data, error } = await supabase
      .from("site_settings")
      .update({ ...trimmed, updated_at: new Date().toISOString() })
      .eq("id", 1)
      .select("id");
    setBusy(false);

    if (error || !data || data.length === 0) {
      return setMessage({
        ok: false,
        text: "Could not save. Check that this account is marked as admin in the profiles table.",
      });
    }
    setValues(trimmed);
    setDirty(false);
    setMessage({ ok: true, text: "Saved. The website will show these details within a minute." });
  }

  const renderField = (f: { key: keyof SiteSettings; label: string; hint: string }) => (
    <div className="field" key={f.key}>
      <label htmlFor={`s-${f.key}`}>{f.label}</label>
      <input
        id={`s-${f.key}`}
        type="text"
        value={values[f.key]}
        placeholder={f.hint}
        onChange={(e) => change(f.key, e.target.value)}
      />
    </div>
  );

  return (
    <div className="panel">
      <h2>Contact and social links</h2>
      <p className="hint">Change these once and the website header, contact section and footer update. Leave a field empty to hide it.</p>
      {!loaded ? (
        <p className="hint">Loading...</p>
      ) : (
        <>
          <span className="sub">Professional details</span>
          {DETAIL_FIELDS.map(renderField)}
          <span className="sub">Social profiles</span>
          {SOCIAL_FIELDS.map(renderField)}
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
            <button className="btn btn-dark" type="button" onClick={save} disabled={busy || !dirty}>
              {busy ? "Saving..." : "Save changes"}
            </button>
            {dirty && !message && <span className="hint">You have unsaved changes.</span>}
          </div>
          {message && (
            <div className={message.ok ? "msg-ok" : "msg-err"} role="status">{message.text}</div>
          )}
        </>
      )}
    </div>
  );
}

function Enquiries() {
  const [items, setItems] = useState<Inquiry[] | null>(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from("inquiries")
      .select("id,name,email,topic,message,created_at,handled")
      .order("created_at", { ascending: false })
      .limit(200);
    if (error) setError("Could not load enquiries.");
    else setItems(data as Inquiry[]);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function toggle(item: Inquiry) {
    await supabase.from("inquiries").update({ handled: !item.handled }).eq("id", item.id);
    load();
  }

  // The quote form adds a line like "Attachment: <id>/<file name>" when a student attaches a file.
  const attachmentOf = (message: string) => message.match(/^Attachment: ([0-9a-f-]{36}\/\S+)$/m)?.[1] ?? null;

  async function openAttachment(path: string) {
    const { data, error } = await supabase.storage.from("inquiry-files").createSignedUrl(path, 300);
    if (error || !data) return setError("Could not open the attachment. Check that 003_results_tutors_files.sql has been run.");
    setError("");
    window.open(data.signedUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="stack" style={{ maxWidth: 720, gap: 16 }}>
      <h2 style={{ margin: 0, fontFamily: "var(--display)", fontSize: 24 }}>Enquiries</h2>
      {error && <div className="msg-err" role="alert">{error}</div>}
      {items && items.length === 0 && <p className="hint">No enquiries yet. Messages from the contact form appear here.</p>}
      {items?.map((i) => (
        <article className="inq" key={i.id} style={{ opacity: i.handled ? 0.6 : 1 }}>
          <div className="inq-top">
            <span className="who">{i.name} · <a href={`mailto:${i.email}`}>{i.email}</a></span>
            <span>{new Date(i.created_at).toLocaleString()}</span>
          </div>
          <div className="hint">{i.topic}</div>
          <p>{i.message}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {attachmentOf(i.message) && (
              <button className="btn btn-dark" style={{ minHeight: 40, padding: "0 16px", fontSize: 14 }} onClick={() => openAttachment(attachmentOf(i.message)!)}>
                Open attached file
              </button>
            )}
            <button className="btn btn-line" style={{ minHeight: 40, padding: "0 16px", fontSize: 14 }} onClick={() => toggle(i)}>
              {i.handled ? "Mark as new" : "Mark as handled"}
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
