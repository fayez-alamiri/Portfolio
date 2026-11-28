/**
 * Resolves public asset paths safely under Vite's configured `base` (e.g. '/Portfolio/' on GitHub Pages)
 * while leaving full external http(s) URLs untouched.
 */
export function assetUrl(path) {
  if (!path || typeof path !== 'string') return '';
  if (/^https?:\/\//i.test(path)) return path;
  const cleanPath = path.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${cleanPath}`;
}
