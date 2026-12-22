export const POSTS_PER_PAGE = 9
// the content column in Appwrite holds 16,383 characters
export const MAX_CONTENT_CHARS = 16000
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024
export const IMAGE_TYPES = ["image/png", "image/jpeg", "image/gif", "image/webp"]

export function slugify(text = "") {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

// Appwrite ids are at most 36 chars and must start with a letter or digit.
// The random tail lets two posts share a title.
export function makePostId(title) {
  const slug = slugify(title).slice(0, 29).replace(/-+$/, "") || "post"
  const tail = Math.random().toString(36).slice(2, 8).padEnd(6, "0")
  return `${slug}-${tail}`
}

export function plainText(html = "") {
  return html
    .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim()
}

export function excerpt(html, max = 140) {
  const text = plainText(html)
  if (text.length <= max) return text
  return text.slice(0, max).replace(/\s+\S*$/, "") + "…"
}

export function readMinutes(html) {
  const words = plainText(html).split(" ").filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}

export function formatDate(iso) {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ""
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
}

export function checkImage(file) {
  if (!file) return "Please choose a cover image."
  if (!IMAGE_TYPES.includes(file.type)) return "Cover must be a PNG, JPG, GIF or WebP image."
  if (file.size > MAX_IMAGE_BYTES) return "Cover image must be 5 MB or smaller."
  return ""
}
