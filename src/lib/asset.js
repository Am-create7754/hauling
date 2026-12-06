/**
 * Resolve a file in /public against the deploy base path, so the site works both
 * at a domain root ("/") and under a sub-path such as GitHub Pages ("/hauling/").
 */
const BASE = import.meta.env.BASE_URL

export function asset(path) {
  return BASE + path.replace(/^\//, '')
}
