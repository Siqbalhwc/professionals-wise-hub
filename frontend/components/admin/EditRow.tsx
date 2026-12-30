"use client";

import { FormEvent, useState } from "react";
import { supabase } from "@/lib/supabase";

export type EditField = { key: string; label: string; long?: boolean; required?: boolean; number?: boolean; max?: number };

/** "Edit" button for an item that has already been added: change its words without deleting it. */
export default function EditRow({ table, row, fields, onSaved }: { table: string; row: { id: string }; fields: EditField[]; onSaved: () => void }) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const current = row as unknown as Record<string, unknown>;

  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const update: Record<string, string | number> = {};
    for (const f of fields) {
      const value = String(data.get(f.key) ?? "").trim();
      if (f.required && !value) return setError(`Please fill in: ${f.label}.`);
      update[f.key] = f.number ? Number(value) : value;
    }
    setBusy(true);
    setError("");
    const result = await supabase.from(table).update(update).eq("id", row.id).select("id");
    setBusy(false);
    if (result.error || !result.data?.length) return setError("Could not save. Check the values and try again.");
    setOpen(false);
    onSaved();
  }

  if (!open) return <button type="button" className="btn btn-line btn-sm" onClick={() => setOpen(true)}>Edit</button>;

  return (
    <form onSubmit={save} style={{ flexBasis: "100%", display: "flex", flexDirection: "column", gap: 12 }}>
      {fields.map((f) => {
        const id = `e-${row.id}-${f.key}`;
        const value = String(current[f.key] ?? "");
        return (
          <div className="field" key={f.key}>
            <label htmlFor={id}>{f.label}</label>
            {f.long ? (
              <textarea id={id} name={f.key} rows={4} defaultValue={value} maxLength={f.max} />
            ) : (
              <input id={id} name={f.key} type={f.number ? "number" : "text"} step={f.number ? "any" : undefined} defaultValue={value} maxLength={f.max} />
            )}
          </div>
        );
      })}
      <div style={{ display: "flex", gap: 8 }}>
        <button className="btn btn-dark btn-sm" type="submit" disabled={busy}>{busy ? "Saving..." : "Save"}</button>
        <button className="btn btn-line btn-sm" type="button" onClick={() => setOpen(false)}>Cancel</button>
      </div>
      {error && <div className="msg-err" role="alert">{error}</div>}
    </form>
  );
}
