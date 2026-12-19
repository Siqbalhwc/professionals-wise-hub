import { supabase, supabaseConfigured } from "./supabase";

export type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  cover_url: string;
  category: string;
  keywords: string[];
  seo_title: string;
  meta_description: string;
  status: "draft" | "published";
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

export type Resource = {
  id: string;
  title: string;
  description: string;
  subject: string;
  kind: "pdf" | "video" | "image" | "text" | "link";
  file_url: string;
  external_url: string;
  body: string;
  published: boolean;
  created_at: string;
};

const POST_SUMMARY = "id,slug,title,excerpt,cover_url,category,keywords,published_at,created_at,updated_at";

export async function getPosts(limit = 50): Promise<Post[]> {
  if (!supabaseConfigured) return [];
  try {
    const { data, error } = await supabase
      .from("posts")
      .select(POST_SUMMARY)
      .eq("status", "published")
      .order("published_at", { ascending: false })
      .limit(limit);
    if (error || !data) return [];
    return data as unknown as Post[];
  } catch {
    return [];
  }
}

export async function getPost(slug: string): Promise<Post | null> {
  if (!supabaseConfigured) return null;
  try {
    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .eq("slug", slug)
      .eq("status", "published")
      .maybeSingle();
    if (error || !data) return null;
    return data as unknown as Post;
  } catch {
    return null;
  }
}

export async function getResources(limit = 100): Promise<Resource[]> {
  if (!supabaseConfigured) return [];
  try {
    const { data, error } = await supabase
      .from("resources")
      .select("*")
      .eq("published", true)
      .order("created_at", { ascending: false })
      .limit(limit);
    if (error || !data) return [];
    return data as unknown as Resource[];
  } catch {
    return [];
  }
}

/* ---- Single study resource, with an address on our own site ---- */

const UUID_TAIL = /([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i;

function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 70);
}

/** The address of a resource on our own site, for example /study/pivot-tables-explained-3f2c... */
export function resourcePath(r: Pick<Resource, "id" | "title">): string {
  const words = slugify(r.title);
  return `/study/${words ? `${words}-` : ""}${r.id}`;
}

export function resourceIdFromSlug(slug: string): string | null {
  const m = slug.match(UUID_TAIL);
  return m ? m[1].toLowerCase() : null;
}

export async function getResource(id: string): Promise<Resource | null> {
  if (!supabaseConfigured) return null;
  try {
    const { data, error } = await supabase.from("resources").select("*").eq("id", id).eq("published", true).maybeSingle();
    if (error || !data) return null;
    return data as unknown as Resource;
  } catch {
    return null;
  }
}

/* ---- Student results (shown only with the student's permission) ---- */

export type StudentResult = {
  id: string;
  student_name: string;
  subject: string;
  course: string;
  term: string;
  marks_obtained: number;
  marks_total: number;
  grade: string;
  image_url: string;
  consent: boolean;
  published: boolean;
  sort_order: number;
  created_at: string;
};

export async function getStudentResults(limit = 12): Promise<StudentResult[]> {
  if (!supabaseConfigured) return [];
  try {
    const { data, error } = await supabase
      .from("student_results")
      .select("*")
      .eq("published", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false })
      .limit(limit);
    if (error || !data) return [];
    return data as unknown as StudentResult[];
  } catch {
    return [];
  }
}

/* ---- Tutors ("Who teaches you") ---- */

export type Tutor = {
  id: string;
  name: string;
  role: string;
  bio: string;
  credentials: string;
  subjects: string;
  photo_url: string;
  published: boolean;
  sort_order: number;
  created_at: string;
};

export async function getTutors(): Promise<Tutor[]> {
  if (!supabaseConfigured) return [];
  try {
    const { data, error } = await supabase
      .from("tutors")
      .select("*")
      .eq("published", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true })
      .limit(12);
    if (error || !data) return [];
    return data as unknown as Tutor[];
  } catch {
    return [];
  }
}

/* ---- Real counts for the home page stats (never invented) ---- */

export type SiteCounts = { resources: number; guides: number; results: number };

async function countRows(table: string, column: string, value: string | boolean): Promise<number> {
  try {
    const { count, error } = await supabase.from(table).select("id", { count: "exact", head: true }).eq(column, value);
    return error || count == null ? 0 : count;
  } catch {
    return 0;
  }
}

export async function getSiteCounts(): Promise<SiteCounts> {
  if (!supabaseConfigured) return { resources: 0, guides: 0, results: 0 };
  const [resources, guides, results] = await Promise.all([
    countRows("resources", "published", true),
    countRows("posts", "status", "published"),
    countRows("student_results", "published", true),
  ]);
  return { resources, guides, results };
}

export function formatDate(iso: string | null): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}
