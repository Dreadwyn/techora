import { SEO_CONFIG } from '@config/seo';
import { absoluteUrl } from './urls';

export interface MetaInput {
  site: string;
  path: string;
  title: string;
  description?: string;
  image?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  canonical?: string;
}

export function buildMeta(input: MetaInput) {
  const fullTitle =
    input.title === 'Techora' || input.title.includes('Techora')
      ? input.title
      : SEO_CONFIG.titleTemplate.replace('%s', input.title);
  const description = input.description || SEO_CONFIG.defaultDescription;
  const canonicalUrl = input.canonical || absoluteUrl(input.site, input.path);
  const imageUrl = new URL(input.image || SEO_CONFIG.defaultImage, input.site).toString();

  return {
    fullTitle,
    description,
    canonicalUrl,
    imageUrl,
    type: input.type || 'website',
    publishedTime: input.publishedTime,
    modifiedTime: input.modifiedTime,
  };
}
