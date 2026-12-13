/**
 * Prefix a file in `public/` with the Vite base path.
 * GitHub Pages serves the site from /naceur-el-ayeb-portfolio/,
 * so "/images/x.webp" must become "/naceur-el-ayeb-portfolio/images/x.webp".
 */
const base = import.meta.env.BASE_URL

export function asset(path: string): string {
  return `${base}${path.replace(/^\//, '')}`
}
