export type AdSlotPosition = 'after-intro' | 'mid-article' | 'before-faq' | 'sidebar';

export interface AdSlotConfig {
  id: AdSlotPosition;
  label: string;
  minHeightPx: number;
  maxWidthPx?: number;
}

export const ADS_CONFIG = {
  enabled: (import.meta.env.PUBLIC_ADSENSE_ENABLED ?? 'false') === 'true',
  client: import.meta.env.PUBLIC_ADSENSE_CLIENT ?? '',
  slots: {
    'after-intro': { id: 'after-intro', label: 'Advertisement', minHeightPx: 100 },
    'mid-article': { id: 'mid-article', label: 'Advertisement', minHeightPx: 250 },
    'before-faq': { id: 'before-faq', label: 'Advertisement', minHeightPx: 120 },
    sidebar: { id: 'sidebar', label: 'Advertisement', minHeightPx: 250, maxWidthPx: 300 },
  } satisfies Record<AdSlotPosition, AdSlotConfig>,
};
