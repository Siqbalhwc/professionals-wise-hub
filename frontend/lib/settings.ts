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
  hours: "",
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
    return { ...DEFAULT_SETTINGS, ...(data as unknown as Partial<SiteSettings>) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

/** Keeps only digits, for tel: and WhatsApp links. */
export function digitsOnly(value: string): string {
  return value.replace(/[^0-9]/g, "");
}
