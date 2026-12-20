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

/** Публичный slug: русские файлы лежат как "<slug>-ru.md", а в URL суффикс убирается. */
export function publicSlug(slug: string): string {
  return slug.replace(/^ru\//, '').replace(/-ru$/, '');
}

export function guideHref(slug: string, locale: 'en' | 'ru'): string {
  return locale === 'ru' ? ensureTrailingSlash(`/ru/guides/${publicSlug(slug)}`) : guideUrl(slug);
}

export function categoryHref(slug: string, locale: 'en' | 'ru'): string {
  return locale === 'ru' ? ensureTrailingSlash(`/ru/category/${slug}`) : categoryUrl(slug);
}

/** Ссылки EN <-> RU для статьи. */
export function guideAlternates(
  guide: { slug: string; data: { locale: string } },
  all: { slug: string; data: { locale: string } }[]
) {
  const enSlug = guide.data.locale === 'ru' ? publicSlug(guide.slug) : guide.slug;
  const ruSlug = `${enSlug}-ru`;
  const hasEn = all.some((g) => g.slug === enSlug && g.data.locale === 'en');
  const hasRu = all.some((g) => g.slug === ruSlug && g.data.locale === 'ru');
  return {
    en: hasEn ? guideUrl(enSlug) : undefined,
    ru: hasRu ? guideHref(ruSlug, 'ru') : undefined,
  };
}
