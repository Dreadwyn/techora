export type SupportedLocale = 'en' | 'ru';

export const UI_STRINGS: Record<SupportedLocale, Record<string, string>> = {
  en: {
    search: 'Search',
    quickAnswer: 'Quick answer',
    onThisPage: 'On this page',
    beforeYouBegin: 'Before you begin',
    relatedGuides: 'Related guides',
    wasHelpful: 'Was this guide helpful?',
    yes: 'Yes',
    no: 'No',
    thanksFeedback: 'Thanks for your feedback!',
    copy: 'Copy',
    copied: 'Copied!',
    categories: 'Categories',
    popularGuides: 'Popular guides',
    latestGuides: 'Latest publications',
    commonProblems: 'Common problems solved',
    editorialNote: 'Editorial standards',
    minRead: 'min read',
    updated: 'Updated',
    toggleTheme: 'Toggle color theme',
    skipToContent: 'Skip to content',
    adminRequired: 'Admin rights required',
    riskLevel: 'Risk level',
    verifiedOn: 'Verified on',
  },
  ru: {
    search: 'Поиск',
    quickAnswer: 'Краткий ответ',
    onThisPage: 'Содержание статьи',
    beforeYouBegin: 'Перед началом',
    relatedGuides: 'Похожие инструкции',
    wasHelpful: 'Была ли эта инструкция полезной?',
    yes: 'Да',
    no: 'Нет',
    thanksFeedback: 'Спасибо за отзыв!',
    copy: 'Копировать',
    copied: 'Скопировано!',
    categories: 'Категории',
    popularGuides: 'Популярные инструкции',
    latestGuides: 'Последние публикации',
    commonProblems: 'Решения частых проблем',
    editorialNote: 'Стандарты редакции',
    minRead: 'мин чтения',
    updated: 'Обновлено',
    toggleTheme: 'Переключить тему',
    skipToContent: 'Перейти к содержанию',
    adminRequired: 'Права администратора',
    riskLevel: 'Уровень риска',
    verifiedOn: 'Проверено на',
  },
};

export function t(locale: SupportedLocale, key: string): string {
  return UI_STRINGS[locale]?.[key] ?? UI_STRINGS.en[key] ?? key;
}

export function localizedPath(path: string, locale: SupportedLocale = 'en'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return locale === 'en' ? clean : `/${locale}${clean}`;
}
