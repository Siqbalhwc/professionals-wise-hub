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

export function formatDate(iso: string | null): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}
