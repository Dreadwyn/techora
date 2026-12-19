import { SECURITY_CONFIG } from '@config/security';

export function isSafeUrl(raw: string): boolean {
  if (raw.startsWith('/') || raw.startsWith('#')) return true;
  try {
    const parsed = new URL(raw);
    return SECURITY_CONFIG.allowedProtocols.includes(parsed.protocol);
  } catch {
    return false;
  }
}

export function isNonEmptyString(val: unknown): val is string {
  return typeof val === 'string' && val.trim().length > 0;
}
