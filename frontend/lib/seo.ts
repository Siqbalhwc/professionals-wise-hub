/** SEO helpers for the admin blog editor. Runs in the browser; no outside service needed. */

const STOP = new Set(
  (
    "a about above after again against all also am an and any are as at be because been before being below between both but by " +
    "can could did do does doing down during each few for from further had has have having he her here hers him his how i if in " +
    "into is it its itself just me more most my no nor not now of off on once only or other our ours out over own same she should " +
    "so some such than that the their theirs them then there these they this those through to too under until up us very was we " +
    "were what when where which while who whom why will with would you your yours yourself get got make makes made use used using " +
    "one two three like many much even well way also may might must need new"
  ).split(" "),
);

export type SeoSuggestion = {
  keywords: string[];
  seoTitle: string;
  metaDescription: string;
  slug: string;
  excerpt: string;
  wordCount: number;
  readingMinutes: number;
};

export type SeoCheck = { ok: boolean; text: string };

/** Removes Markdown symbols so only readable words remain. */
export function plainText(markdown: string): string {
  return markdown
    .replace(/\r\n/g, "\n")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^>\s?/gm, "")
    .replace(/^[-*]\s+/gm, "")
    .replace(/^\d+[.)]\s+/gm, "")
    .replace(/[*`_]{1,3}/g, "")
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/[ \t]+/g, " ")
    .trim();
}

export function wordCount(markdown: string): number {
  const t = plainText(markdown);
  return t ? (t.match(/\S+/g) || []).length : 0;
}

export function slugify(text: string): string {
  let s = text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  if (s.length > 70) {
    s = s.slice(0, 70);
    const cut = s.lastIndexOf("-");
    if (cut > 30) s = s.slice(0, cut);
  }
  return s;
}

function cutAtWord(text: string, max: number): string {
  if (text.length <= max) return text;
  const slice = text.slice(0, max + 1);
  const cut = slice.lastIndexOf(" ");
  return (cut > max * 0.6 ? slice.slice(0, cut) : text.slice(0, max)).replace(/[\s,;:.\-]+$/, "");
}

function words(sentence: string): string[] {
  return sentence.toLowerCase().match(/[a-z][a-z0-9'’-]*/g) || [];
}

function isKeywordWord(w: string): boolean {
  return w.length >= 3 && !STOP.has(w);
}

function headingText(markdown: string): string {
  return (markdown.match(/^#{1,3}\s+.*$/gm) || []).join(" ").replace(/#/g, " ");
}

export function suggestKeywords(title: string, body: string, max = 8): string[] {
  const text = plainText(body);
  const priority = `${title} ${headingText(body)}`.toLowerCase();
  const sentences = text.split(/[.!?\n]+/).filter((s) => s.trim());

  const uni = new Map<string, number>();
  const bi = new Map<string, number>();
  for (const sentence of sentences) {
    const ws = words(sentence);
    for (let i = 0; i < ws.length; i++) {
      if (isKeywordWord(ws[i])) uni.set(ws[i], (uni.get(ws[i]) || 0) + 1);
      if (i + 1 < ws.length && isKeywordWord(ws[i]) && isKeywordWord(ws[i + 1])) {
        const key = `${ws[i]} ${ws[i + 1]}`;
        bi.set(key, (bi.get(key) || 0) + 1);
      }
    }
  }
  // The title counts too, so short posts still get sensible keywords.
  for (const sentence of [title]) {
    const ws = words(sentence);
    for (let i = 0; i < ws.length; i++) {
      if (isKeywordWord(ws[i])) uni.set(ws[i], (uni.get(ws[i]) || 0) + 2);
      if (i + 1 < ws.length && isKeywordWord(ws[i]) && isKeywordWord(ws[i + 1])) {
        const key = `${ws[i]} ${ws[i + 1]}`;
        bi.set(key, (bi.get(key) || 0) + 2);
      }
    }
  }

  const bigramScore = ([k, n]: [string, number]) => n * 2 + (priority.includes(k) ? 3 : 0);
  const unigramScore = ([k, n]: [string, number]) => n + (priority.includes(k) ? 2 : 0);

  const chosen: string[] = [];
  const bigrams = [...bi.entries()].filter(([, n]) => n >= 2).sort((a, b) => bigramScore(b) - bigramScore(a));
  for (const [k] of bigrams) {
    if (chosen.length >= 4) break;
    chosen.push(k);
  }
  const covered = new Set(chosen.flatMap((k) => k.split(" ")));
  const unigrams = [...uni.entries()]
    .filter(([k, n]) => n >= 2 && !covered.has(k))
    .sort((a, b) => unigramScore(b) - unigramScore(a));
  for (const [k] of unigrams) {
    if (chosen.length >= max) break;
    chosen.push(k);
  }
  if (chosen.length < 3) {
    for (const w of words(title).filter(isKeywordWord)) {
      if (chosen.length >= max) break;
      if (!chosen.some((c) => c.includes(w))) chosen.push(w);
    }
  }
  return chosen.slice(0, max);
}

export function suggestMetaDescription(title: string, body: string): string {
  const firstPara =
    plainText(body)
      .split(/\n+/)
      .map((p) => p.trim())
      .find((p) => p.length > 40) || title;
  const sentences = firstPara.match(/[^.!?]+[.!?]+(\s|$)|[^.!?]+$/g) || [firstPara];
  let out = "";
  for (const s of sentences) {
    const next = (out + " " + s.trim()).trim();
    if (next.length > 155) break;
    out = next;
  }
  if (out.length < 110 && firstPara.length > out.length) {
    // The first sentence alone is short: use more of the paragraph.
    out = cutAtWord(firstPara, 155);
    if (firstPara.length > out.length && !/[.!?]$/.test(out)) out += "...";
  }
  return out || cutAtWord(title, 155);
}

export function analyse(title: string, body: string): SeoSuggestion {
  const wc = wordCount(body);
  const meta = suggestMetaDescription(title, body);
  return {
    keywords: suggestKeywords(title, body),
    seoTitle: cutAtWord(title.trim(), 60),
    metaDescription: meta,
    slug: slugify(title),
    excerpt: cutAtWord(meta, 200),
    wordCount: wc,
    readingMinutes: Math.max(1, Math.round(wc / 200)),
  };
}

export function seoChecks(p: {
  title: string;
  slug: string;
  body: string;
  keywords: string[];
  seoTitle: string;
  metaDescription: string;
}): SeoCheck[] {
  const main = (p.keywords[0] || "").toLowerCase();
  const wc = wordCount(p.body);
  const t = (p.seoTitle || p.title).trim();
  return [
    { ok: t.length >= 30 && t.length <= 60, text: `SEO title is ${t.length} characters (aim for 30 to 60)` },
    {
      ok: p.metaDescription.length >= 110 && p.metaDescription.length <= 160,
      text: `Meta description is ${p.metaDescription.length} characters (aim for 110 to 160)`,
    },
    { ok: p.keywords.length >= 3, text: `${p.keywords.length} keywords chosen (aim for 3 or more)` },
    { ok: !!main && t.toLowerCase().includes(main.split(" ")[0]), text: "Main keyword appears in the SEO title" },
    { ok: !!main && p.metaDescription.toLowerCase().includes(main.split(" ")[0]), text: "Main keyword appears in the meta description" },
    { ok: wc >= 300, text: `${wc} words (articles of 300 or more rank better)` },
    { ok: /^#{1,3}\s+/m.test(p.body), text: "Has at least one heading (start a line with # or ##)" },
    { ok: p.slug.length > 0 && p.slug.length <= 60, text: "Web address (slug) is short and set" },
  ];
}
