export interface NavLink {
  label: string;
  labelRu: string;
  href: string;
}

export const HEADER_NAV: NavLink[] = [
  { label: 'Windows', labelRu: 'Windows', href: '/category/windows/' },
  { label: 'Hardware', labelRu: 'Железо', href: '/category/hardware/' },
  { label: 'Internet', labelRu: 'Интернет', href: '/category/internet/' },
  { label: 'Security', labelRu: 'Безопасность', href: '/category/security/' },
  { label: 'About', labelRu: 'О проекте', href: '/about/' },
];

export const FOOTER_LEGAL_NAV: NavLink[] = [
  { label: 'Privacy Policy', labelRu: 'Политика конфиденциальности', href: '/privacy-policy/' },
  { label: 'Terms of Use', labelRu: 'Условия использования', href: '/terms/' },
  { label: 'Disclaimer', labelRu: 'Отказ от ответственности', href: '/disclaimer/' },
  { label: 'Cookie Policy', labelRu: 'Политика cookies', href: '/cookie-policy/' },
];

export const FOOTER_EDITORIAL_NAV: NavLink[] = [
  { label: 'About Us', labelRu: 'О нас', href: '/about/' },
  { label: 'Editorial Policy', labelRu: 'Редакционная политика', href: '/editorial-policy/' },
  { label: 'Corrections Policy', labelRu: 'Политика исправлений', href: '/corrections-policy/' },
  { label: 'Contact', labelRu: 'Контакты', href: '/contact/' },
  { label: 'RSS Feed', labelRu: 'RSS-лента', href: '/rss.xml' },
];
