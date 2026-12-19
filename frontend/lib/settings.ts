import { supabase, supabaseConfigured } from "./supabase";

export type SiteSettings = {
  phone: string;
  whatsapp: string;
  email: string;
  hours: string;
  linkedin: string;
  instagram: string;
  facebook: string;
  youtube: string;
};

export const DEFAULT_SETTINGS: SiteSettings = {
  phone: "+966 56 718 7889",
  whatsapp: "+966 56 718 7889",
  email: "",
  hours: "Online sessions by appointment",
  linkedin: "",
  instagram: "",
  facebook: "",
  youtube: "",
};

export const SETTING_KEYS = Object.keys(DEFAULT_SETTINGS) as (keyof SiteSettings)[];

/** Reads the settings from Supabase. Falls back to defaults if anything fails. */
export async function getSettings(): Promise<SiteSettings> {
  if (!supabaseConfigured) return DEFAULT_SETTINGS;
  try {
    const { data, error } = await supabase
      .from("site_settings")
      .select(SETTING_KEYS.join(","))
      .eq("id", 1)
      .maybeSingle();
    if (error || !data) return DEFAULT_SETTINGS;
    const merged = { ...DEFAULT_SETTINGS, ...(data as unknown as Partial<SiteSettings>) };
    // An empty hours box in the admin portal falls back to the neutral default, so the bar is never blank.
    if (!merged.hours || !merged.hours.trim()) merged.hours = DEFAULT_SETTINGS.hours;
    return merged;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

/** Keeps only digits, for tel: and WhatsApp links. */
export function digitsOnly(value: string): string {
  return value.replace(/[^0-9]/g, "");
}
