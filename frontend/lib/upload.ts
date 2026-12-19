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

export const MAX_INQUIRY_FILE_MB = 10;

const INQUIRY_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
  "text/plain",
  "text/csv",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
];

/** Uploads a visitor's syllabus or marking guide to the PRIVATE "inquiry-files" bucket and returns its path. */
export async function uploadInquiryFile(file: File): Promise<string> {
  if (file.size > MAX_INQUIRY_FILE_MB * 1024 * 1024) {
    throw new Error(`That file is larger than ${MAX_INQUIRY_FILE_MB} MB. Please send a smaller file, or send the form without it.`);
  }
  if (!INQUIRY_TYPES.includes(file.type)) {
    throw new Error("That file type is not allowed. Use PDF, Word, Excel, JPG, PNG, WebP, CSV or TXT.");
  }
  const safeName = file.name.toLowerCase().replace(/[^a-z0-9.]+/g, "-").replace(/^-+|-+$/g, "") || "file";
  const path = `${crypto.randomUUID()}/${safeName}`;
  const { error } = await supabase.storage.from("inquiry-files").upload(path, file, { contentType: file.type, upsert: false });
  if (error) throw new Error("We could not upload your file. Please try again, or send the form without it.");
  return path;
}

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
