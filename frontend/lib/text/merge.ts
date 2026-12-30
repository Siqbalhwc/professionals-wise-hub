/** Puts saved admin wording on top of the built-in wording. The shape (structure) always comes from the built-in copy. */

/** Keys that control structure or links. They are never editable. */
export const LOCKED_KEYS = new Set(["slug", "icon", "href", "subject", "country", "service"]);

export const isImage = (v: string) => /^\/.*\.(svg|png|jpe?g|webp)$/i.test(v);
export const isUrl = (v: string) => /^https?:\/\//i.test(v);
/** Internal page addresses are part of the structure. */
export const isLockedValue = (v: string) => v.startsWith("/") && !isImage(v);

export type Saved = string | { [key: string]: Saved };

export function merge<T>(def: T, saved: unknown, key = ""): T {
  if (LOCKED_KEYS.has(key)) return def;
  if (typeof def === "string") {
    if (typeof saved !== "string" || !saved.trim() || isLockedValue(def)) return def;
    if ((isUrl(def) || isImage(def)) && !/^(https:\/\/|\/)\S+$/i.test(saved.trim())) return def;
    return saved as T;
  }
  if (typeof def === "number") {
    const n = typeof saved === "string" && saved.trim() ? Number(saved) : NaN;
    return (Number.isFinite(n) ? n : def) as T;
  }
  const from = (saved && typeof saved === "object" ? saved : {}) as Record<string, unknown>;
  if (Array.isArray(def)) return def.map((d, i) => merge(d, from[i])) as T;
  if (def && typeof def === "object") {
    return Object.fromEntries(Object.entries(def).map(([k, v]) => [k, merge(v, from[k], k)])) as T;
  }
  return def;
}

/** Keeps only what differs from the built-in wording, so later code improvements still show. */
export function changes(def: unknown, current: unknown): Saved | undefined {
  if (typeof def === "string" || typeof def === "number") {
    const value = String(current ?? "").trim();
    return value && value !== String(def) ? value : undefined;
  }
  if (def && typeof def === "object") {
    const out: Record<string, Saved> = {};
    for (const [k, v] of Object.entries(def)) {
      const c = changes(v, (current as Record<string, unknown> | undefined)?.[k]);
      if (c !== undefined) out[k] = c;
    }
    return Object.keys(out).length ? out : undefined;
  }
  return undefined;
}

export const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (m, k) => (k in values ? String(values[k]) : m));

export const splitList = (text: string) => text.split(",").map((s) => s.trim()).filter(Boolean);
