/**
 * Prepends the basePath to a public image path.
 *
 * Next.js <Image> with `unoptimized: true` does NOT auto-prepend basePath,
 * so we do it manually. In local dev (NEXT_PUBLIC_BASE_PATH is unset / empty)
 * the path is returned unchanged.
 */
export function img(src: string): string {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  // Avoid double-prepending
  if (base && !src.startsWith(base)) {
    return `${base}${src}`;
  }
  return src;
}
