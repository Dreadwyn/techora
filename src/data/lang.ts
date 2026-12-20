// Страницы, у которых есть русская версия (/ru/...).
const RU_PREFIXES = ['/category/', '/search', '/rss.xml'];

export function normalize(path: string): string {
  return path.startsWith('/') ? path : `/${path}`;
}

export function hasRu(path: string): boolean {
  const p = normalize(path);
  return p === '/' || RU_PREFIXES.some((prefix) => p.startsWith(prefix));
}

/** Ссылка внутри текущего языка: на RU только если у страницы есть русская версия. */
export function localizedHref(href: string, isRu: boolean): string {
  return isRu && hasRu(href) ? `/ru${normalize(href)}` : href;
}

/** Куда ведут кнопки EN / RU с текущей страницы. */
export function languageLinks(currentPath: string) {
  const isRu = currentPath === '/ru' || currentPath.startsWith('/ru/');
  const enPath = isRu ? currentPath.replace(/^\/ru/, '') || '/' : currentPath;
  const ruPath = isRu ? currentPath : hasRu(enPath) ? `/ru${enPath}` : '/ru/';
  return { isRu, en: enPath, ru: ruPath };
}
