/** Pages kept out of the sitemap because they are noindex. */
const EXCLUDED_PATHS = ["/search/", "/carols/"];

/** Sitemap filter: false for pages that should not be indexed. */
export function includeInSitemap(page: string): boolean {
  return !EXCLUDED_PATHS.includes(new URL(page).pathname);
}
