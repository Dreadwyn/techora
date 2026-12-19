export function initCopyButtons() {
  document.querySelectorAll<HTMLButtonElement>('[data-copy-code]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const wrapper = btn.closest('.code-block-wrapper');
      const codeEl = wrapper?.querySelector('code');
      const text = codeEl?.textContent ?? btn.dataset.command ?? '';
      if (!text) return;

      try {
        await navigator.clipboard.writeText(text);
        const original = btn.textContent || 'Copy';
        btn.textContent = 'Copied!';
        setTimeout(() => {
          btn.textContent = original;
        }, 1800);
      } catch {
        btn.textContent = 'Select & copy';
      }
    });
  });

  // Auto-enhance Markdown <pre><code> blocks with a safe copy button
  document.querySelectorAll<HTMLElement>('.article-content pre').forEach((pre) => {
    if (pre.closest('.code-block-wrapper')) return;
    const code = pre.querySelector('code');
    if (!code) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy-btn';
    btn.textContent = 'Copy';
    btn.setAttribute('aria-label', 'Copy command to clipboard');
    btn.style.float = 'right';
    btn.style.marginBottom = '0.35rem';
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(code.textContent ?? '');
        btn.textContent = 'Copied!';
        setTimeout(() => {
          btn.textContent = 'Copy';
        }, 1800);
      } catch {
        btn.textContent = 'Failed';
      }
    });
    pre.prepend(btn);
  });
}

if (typeof window !== 'undefined') {
  initCopyButtons();
}
