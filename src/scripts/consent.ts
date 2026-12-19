const CONSENT_KEY = 'techora-cookie-consent';

export function initConsent() {
  const banner = document.querySelector<HTMLElement>('[data-cookie-banner]');
  if (!banner) return;

  const saved = localStorage.getItem(CONSENT_KEY);
  if (!saved) {
    banner.classList.add('visible');
  }

  banner.querySelectorAll<HTMLButtonElement>('[data-consent-choice]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const choice = btn.dataset.consentChoice || 'essential';
      localStorage.setItem(CONSENT_KEY, choice);
      banner.classList.remove('visible');
    });
  });
}

if (typeof window !== 'undefined') {
  initConsent();
}
