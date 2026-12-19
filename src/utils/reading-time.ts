import { SETTINGS } from '@data/settings';

export function calculateReadingTime(markdown: string): number {
  const plainText = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/[#>*_~\[\]()]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!plainText) return 1;
  const words = plainText.split(' ').length;
  return Math.max(1, Math.ceil(words / SETTINGS.wordsPerMinute));
}
