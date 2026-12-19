export function initSearchForm() {
  const forms = document.querySelectorAll<HTMLFormElement>('[data-search-form]');
  forms.forEach((form) => {
    form.addEventListener('submit', (e) => {
      const input = form.querySelector<HTMLInputElement>('input[name="q"]');
      const q = input?.value.trim() ?? '';
      if (!q) {
        e.preventDefault();
        input?.focus();
      }
    });
  });
}

if (typeof window !== 'undefined') {
  initSearchForm();
}
