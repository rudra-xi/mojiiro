export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Build a CSS font-family stack from a primary family name. */
export function fontStack(
  family: string,
  fallback: string[] = ["system-ui", "sans-serif"],
): string {
  const quoted = family.includes(" ") ? `"${family}"` : family;
  return [quoted, ...fallback].join(", ");
}
