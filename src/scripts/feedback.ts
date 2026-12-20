export function initFeedback() {
  const widget = document.querySelector<HTMLElement>('[data-feedback-widget]');
  if (!widget) return;

  const guideId = widget.dataset.guideId || 'unknown';
  const key = `techora-feedback-${guideId}`;
  const statusEl = widget.querySelector<HTMLElement>('[data-feedback-status]');
  const buttons = widget.querySelectorAll<HTMLButtonElement>('[data-feedback-vote]');

  const showThanks = () => {
    if (statusEl) statusEl.textContent = widget.dataset.thanks || 'Thanks for your feedback!';
    buttons.forEach((b) => {
      b.disabled = true;
    });
  };

  if (localStorage.getItem(key)) {
    showThanks();
    return;
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const vote = btn.dataset.feedbackVote || 'yes';
      localStorage.setItem(key, vote);
      showThanks();
    });
  });
}

if (typeof window !== 'undefined') {
  initFeedback();
}
