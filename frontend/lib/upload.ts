import { supabase } from "./supabase";

export const MAX_UPLOAD_MB = 50;

const ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "application/pdf",
  "video/mp4",
  "video/webm",
  "text/plain",
];

/** Uploads one file to the public "media" bucket and returns its public address. */
export async function uploadMedia(file: File, folder: string): Promise<string> {
  if (file.size > MAX_UPLOAD_MB * 1024 * 1024) {
    throw new Error(`That file is larger than ${MAX_UPLOAD_MB} MB. For long videos, upload to YouTube and paste the link instead.`);
  }
  if (!ALLOWED_TYPES.includes(file.type)) {
    throw new Error("That file type is not allowed. Use JPG, PNG, WebP, GIF, PDF, MP4, WebM or TXT.");
  }
  const safeName = file.name.toLowerCase().replace(/[^a-z0-9.]+/g, "-").replace(/^-+|-+$/g, "") || "file";
  const path = `${folder}/${Date.now()}-${safeName}`;
  const { error } = await supabase.storage.from("media").upload(path, file, {
    contentType: file.type,
    upsert: false,
  });
  if (error) throw new Error("Upload failed. Check that the storage setup SQL (002_content.sql) has been run.");
  return supabase.storage.from("media").getPublicUrl(path).data.publicUrl;
}
