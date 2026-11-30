"use client";

import { FormEvent, useState } from "react";
import { supabase } from "@/lib/supabase";

const SERVICES = [
  "Accounting data entry",
  "Bookkeeping cleanup and accounting fixes",
  "Monthly bookkeeping",
  "Accounting software setup",
  "Tutoring or study material",
  "Something else",
];
const COUNTRIES = ["Canada", "United States", "Europe", "Other"];
const SOFTWARE = ["QuickBooks Online", "Xero", "Odoo", "Sage", "Zoho Books", "OneAccounts", "Excel", "Other or not sure"];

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
    const software = String(data.get("software") || "");
    const note = String(data.get("message") || "").trim();

    const payload = {
      name: String(data.get("name") || "").trim(),
      email: String(data.get("email") || "").trim(),
      topic: String(data.get("topic") || ""),
      message: `Country: ${country}\nSoftware: ${software}\n\n${note}`.slice(0, 5000),
    };
    if (!payload.name || !payload.email || !note) {
      setStatus({ kind: "error", text: "Please fill in your name, email and a short description." });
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
        <label htmlFor="c-topic">What do you need?</label>
        <select id="c-topic" name="topic" defaultValue={SERVICES[0]}>
          {SERVICES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="field-pair">
        <div className="field">
          <label htmlFor="c-country">Your country</label>
          <select id="c-country" name="country" defaultValue={COUNTRIES[0]}>
            {COUNTRIES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="c-software">Accounting software</label>
          <select id="c-software" name="software" defaultValue={SOFTWARE[0]}>
            {SOFTWARE.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="c-msg">Describe the work</label>
        <textarea
          id="c-msg"
          name="message"
          rows={4}
          maxLength={4500}
          placeholder="For example: 6 months of bank statements to reconcile in Xero, about 300 transactions a month."
          required
        />
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor="c-site">Leave this field empty</label>
        <input id="c-site" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <button className="btn btn-dark" type="submit" disabled={status.kind === "sending"}>
        {status.kind === "sending" ? "Sending..." : "Get a quote"}
      </button>
      <p className="hint" style={{ margin: 0 }}>
        Please do not include passwords or full account numbers. We will ask for documents once we agree the scope.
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
