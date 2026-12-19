export function ensureTrailingSlash(url: string): string {
  if (!url) return '/';
  if (url.endsWith('/') || url.includes('?') || url.includes('#') || url.endsWith('.xml')) {
    return url;
  }
  return `${url}/`;
}

export function guideUrl(slug: string): string {
  return ensureTrailingSlash(`/guides/${slug}`);
}

export function categoryUrl(slug: string): string {
  return ensureTrailingSlash(`/category/${slug}`);
}

export function authorUrl(slug: string): string {
  return ensureTrailingSlash(`/authors/${slug}`);
}

export function absoluteUrl(site: string, path: string): string {
  return new URL(ensureTrailingSlash(path), site).toString();
}
