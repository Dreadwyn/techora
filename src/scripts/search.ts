export function initSearchEnhancements() {
  const forms = document.querySelectorAll<HTMLFormElement>('[data-search-form]');
  forms.forEach((form) => {
    form.addEventListener('submit', (e) => {
      const input = form.querySelector<HTMLInputElement>('input[name="q"]');
      if (input && !input.value.trim()) {
        e.preventDefault();
        input.focus();
      }
    });
  });

  // Focus search input with "/" or Cmd/Ctrl+K outside text fields
  document.addEventListener('keydown', (e) => {
    const target = e.target as HTMLElement | null;
    const isEditable =
      target &&
      (target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.isContentEditable);
    if (isEditable) return;

    const isSlash = e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey;
    const isCmdK = e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey);
    if (!isSlash && !isCmdK) return;

    const input = document.querySelector<HTMLInputElement>('#site-search-input, .pagefind-ui__search-input');
    if (input) {
      e.preventDefault();
      input.focus();
      input.select();
    } else if (isCmdK) {
      e.preventDefault();
      window.location.href = '/search/';
    }
  });
}

if (typeof window !== 'undefined') {
  initSearchEnhancements();
}
