export const SITE = {
  name: 'Techora',
  subtitle: 'KNOWLEDGE BASE · COMPUTER HELP',
  tagline: 'Clear technology guides. Real solutions. No unnecessary complexity.',
  url: import.meta.env.SITE_URL || 'https://techora.example',
  contactEmail: import.meta.env.PUBLIC_CONTACT_EMAIL || 'contact@techora.example',
  defaultLocale: 'en' as const,
  supportedLocales: ['en', 'ru'] as const,
  ga4Id: import.meta.env.PUBLIC_GA4_ID || '',
};
