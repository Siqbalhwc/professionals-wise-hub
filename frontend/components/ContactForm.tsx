"use client";

import { FormEvent, useState } from "react";
import { supabase } from "@/lib/supabase";

const TOPICS = [
  "Bookkeeping",
  "Excel support",
  "Power BI",
  "Financial data entry",
  "Database fix",
  "Tutoring or study material",
  "Something else",
];

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "ok" } | { kind: "error"; text: string };

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Hidden trap field: real people leave it empty.
    if (String(data.get("website") || "").length > 0) return;

    const payload = {
      name: String(data.get("name") || "").trim(),
      email: String(data.get("email") || "").trim(),
      topic: String(data.get("topic") || ""),
      message: String(data.get("message") || "").trim(),
    };
    if (!payload.name || !payload.email || !payload.message) {
      setStatus({ kind: "error", text: "Please fill in your name, email and message." });
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const api = process.env.NEXT_PUBLIC_API_BASE_URL;
      if (api) {
        const res = await fetch(`${api.replace(/\/$/, "")}/inquiries`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error("api");
      } else {
        const { error } = await supabase.from("inquiries").insert(payload);
        if (error) throw error;
      }
      form.reset();
      setStatus({ kind: "ok" });
    } catch {
      setStatus({
        kind: "error",
        text: "We could not send your message. Please try again, or call or WhatsApp us.",
      });
    }
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor="c-name">Your name</label>
        <input id="c-name" name="name" type="text" autoComplete="name" maxLength={120} required />
      </div>
      <div className="field">
        <label htmlFor="c-email">Email</label>
        <input id="c-email" name="email" type="email" autoComplete="email" maxLength={200} required />
      </div>
      <div className="field">
        <label htmlFor="c-topic">I need help with</label>
        <select id="c-topic" name="topic" defaultValue={TOPICS[0]}>
          {TOPICS.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="c-msg">Message</label>
        <textarea id="c-msg" name="message" rows={4} maxLength={5000} required />
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor="c-site">Leave this field empty</label>
        <input id="c-site" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <button className="btn btn-dark" type="submit" disabled={status.kind === "sending"}>
        {status.kind === "sending" ? "Sending..." : "Send enquiry"}
      </button>
      {status.kind === "ok" && (
        <div className="msg-ok" role="status">
          Thank you. Your message has been sent and we will reply soon.
        </div>
      )}
      {status.kind === "error" && (
        <div className="msg-err" role="alert">
          {status.text}
        </div>
      )}
    </form>
  );
}
