"use client";

import { FormEvent, useState } from "react";
import { supabase } from "@/lib/supabase";
import { MAX_INQUIRY_FILE_MB, uploadInquiryFile } from "@/lib/upload";

const SERVICES = [
  "Assignment guidance",
  "Research paper or essay guidance",
  "One-to-one tutoring",
  "Exam preparation",
  "Academic consultation",
  "Excel, Power BI or SQL project guidance",
  "Accounting data entry",
  "Bookkeeping cleanup and accounting fixes",
  "Monthly bookkeeping",
  "Accounting software setup",
  "Something else",
];
const COUNTRIES = ["Canada", "United States", "Europe", "Other"];

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "ok" } | { kind: "error"; text: string };

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Hidden trap field: real people leave it empty.
    if (String(data.get("website") || "").length > 0) return;

    const country = String(data.get("country") || "");
    const course = String(data.get("course") || "").trim();
    const deadline = String(data.get("deadline") || "");
    const note = String(data.get("message") || "").trim();

    const file = data.get("attachment") as File | null;
    const hasFile = !!file && file.size > 0;

    const payload = {
      name: String(data.get("name") || "").trim(),
      email: String(data.get("email") || "").trim(),
      topic: String(data.get("topic") || ""),
      message: `Country: ${country}\nCourse or software: ${course}\nDeadline: ${deadline}\n\n${note}`.slice(0, 4800),
    };
    if (!payload.name || !payload.email || !note) {
      setStatus({ kind: "error", text: "Please fill in your name, email and a short description." });
      return;
    }

    setStatus({ kind: "sending" });
    try {
      if (hasFile) {
        try {
          const path = await uploadInquiryFile(file as File);
          payload.message += `\n\nAttachment: ${path}`;
        } catch (err) {
          setStatus({ kind: "error", text: (err as Error).message });
          return;
        }
      }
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
      <div className="field-pair">
        <div className="field">
          <label htmlFor="c-name">Your name</label>
          <input id="c-name" name="name" type="text" autoComplete="name" maxLength={120} required />
        </div>
        <div className="field">
          <label htmlFor="c-email">Email</label>
          <input id="c-email" name="email" type="email" autoComplete="email" maxLength={200} required />
        </div>
      </div>
      <div className="field-pair">
        <div className="field">
          <label htmlFor="c-topic">What do you need?</label>
          <select id="c-topic" name="topic" defaultValue={SERVICES[0]}>
            {SERVICES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="c-country">Your country</label>
          <select id="c-country" name="country" defaultValue={COUNTRIES[0]}>
            {COUNTRIES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="field-pair">
        <div className="field">
          <label htmlFor="c-course">University and course code, or software</label>
          <input id="c-course" name="course" type="text" maxLength={150} placeholder="For example: McGill MGCR 211, or Xero" />
        </div>
        <div className="field">
          <label htmlFor="c-deadline">Deadline (optional)</label>
          <input id="c-deadline" name="deadline" type="date" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="c-msg">What do you need help with?</label>
        <textarea
          id="c-msg"
          name="message"
          rows={3}
          maxLength={4500}
          placeholder="For example: I do not understand cash flow statements and my assignment is due next week."
          required
        />
      </div>
      <div className="field">
        <label htmlFor="c-file">Syllabus or marking guide (optional)</label>
        <input
          id="c-file"
          name="attachment"
          type="file"
          accept=".pdf,.docx,.xlsx,.csv,.txt,.jpg,.jpeg,.png,.webp"
          style={{ height: "auto", padding: 10 }}
        />
        <span className="hint">PDF, Word, Excel or image, up to {MAX_INQUIRY_FILE_MB} MB. Only you and our team can open it.</span>
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor="c-site">Leave this field empty</label>
        <input id="c-site" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <button className="btn btn-dark" type="submit" disabled={status.kind === "sending"}>
        {status.kind === "sending" ? "Sending..." : "Get a free quote"}
      </button>
      <p className="hint" style={{ margin: 0 }}>
        Please do not include passwords, account numbers or files that show them. We never need your student login.
      </p>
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
