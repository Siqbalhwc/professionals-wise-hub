"use client";

import { FormEvent, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function ResetPage() {
  const [ready, setReady] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    // The email link signs you in temporarily so a new password can be set.
    supabase.auth.getSession().then(({ data }) => setReady(Boolean(data.session)));
    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY" || session) setReady(true);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const pw = String(f.get("password") || "");
    const again = String(f.get("again") || "");
    if (pw.length < 12) return setError("Use at least 12 characters.");
    if (pw !== again) return setError("The two passwords do not match.");
    setBusy(true);
    setError("");
    const { error } = await supabase.auth.updateUser({ password: pw });
    setBusy(false);
    if (error) setError("Could not change the password. Open the link from your email again.");
    else setDone(true);
  }

  return (
    <main className="wrap login">
      <div className="panel">
        <span className="sub">Admin</span>
        <h2>Set a new password</h2>
        {done ? (
          <>
            <div className="msg-ok" role="status">Password changed.</div>
            <a className="btn btn-dark" href="/admin">Go to the admin</a>
          </>
        ) : !ready ? (
          <p className="hint">
            Open this page from the link in the reset email. If the link has expired, go back to the sign-in page and click
            Forgot password again.
          </p>
        ) : (
          <form className="stack" style={{ gap: 18 }} onSubmit={onSubmit}>
            <div className="field">
              <label htmlFor="n-pass">New password</label>
              <input id="n-pass" name="password" type="password" autoComplete="new-password" minLength={12} required />
            </div>
            <div className="field">
              <label htmlFor="n-again">Type it again</label>
              <input id="n-again" name="again" type="password" autoComplete="new-password" minLength={12} required />
            </div>
            <button className="btn btn-dark" type="submit" disabled={busy}>{busy ? "Saving..." : "Save password"}</button>
            {error && <div className="msg-err" role="alert">{error}</div>}
          </form>
        )}
      </div>
    </main>
  );
}
