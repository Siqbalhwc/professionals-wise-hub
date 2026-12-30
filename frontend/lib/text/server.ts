/** Reads the wording saved in the admin portal. Falls back to the built-in wording if anything fails. */
import { cache } from "react";
import { SERVICES, type Service } from "@/lib/services";
import { REGIONS, STUDENT_SERVICES, SUBJECTS, UNIVERSITIES } from "@/lib/study";
import { supabase, supabaseConfigured } from "@/lib/supabase";
import { regionText, serviceText, subjectText, universityText } from "./documents";
import { merge, splitList } from "./merge";

const loadSaved = cache(async (): Promise<Record<string, unknown>> => {
  if (!supabaseConfigured) return {};
  try {
    const { data, error } = await supabase.from("page_content").select("page,fields");
    if (error || !data) return {};
    return Object.fromEntries(data.map((r) => [r.page as string, r.fields]));
  } catch {
    return {};
  }
});

/** Wording for one fixed page or shared group, for example getText("home", HOME). */
export async function getText<T>(id: string, defaults: T): Promise<T> {
  return merge(defaults, (await loadSaved())[id]);
}

function mergedService(s: Service, saved: Record<string, unknown>): Service {
  const t = merge(serviceText(s), saved[`service:${s.slug}`]);
  const { heading, keywords, ...rest } = t;
  return { ...s, ...rest, h1: heading, keywords: splitList(keywords) };
}

/** Services, subjects, universities and countries with the admin's wording applied. */
export const getCatalog = cache(async () => {
  const saved = await loadSaved();
  return {
    studentServices: STUDENT_SERVICES.map((s) => mergedService(s, saved)),
    businessServices: SERVICES.map((s) => mergedService(s, saved)),
    subjects: SUBJECTS.map((s) => ({ slug: s.slug, ...merge(subjectText(s), saved[`subject:${s.slug}`]) })),
    universities: UNIVERSITIES.map((u) => ({ slug: u.slug, country: u.country, ...merge(universityText(u), saved[`university:${u.slug}`]) })),
    regions: REGIONS.map((r) => ({ slug: r.slug, country: r.name, ...merge(regionText(r), saved[`region:${r.slug}`]) })),
  };
});
