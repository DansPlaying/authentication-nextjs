export function mediaUrl(path?: string | null) {
  if (!path) return "";
  const base =
    process.env.STRAPI_URL ?? process.env.NEXT_PUBLIC_STRAPI_URL ?? "http://localhost:1337";
  return path.startsWith("http") ? path : `${base}${path}`;
}