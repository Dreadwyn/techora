export function initCopyButtons() {
  const bindCopy = (btn: HTMLButtonElement, getText: () => string) => {
    btn.addEventListener('click', async () => {
      const text = getText();
      if (!text) return;
      const original = btn.textContent || 'Copy';
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = 'Copied';
      } catch {
        btn.textContent = 'Failed';
      }
      setTimeout(() => {
        btn.textContent = original;
      }, 1600);
    });
  };

  document.querySelectorAll<HTMLButtonElement>('[data-copy-code]').forEach((btn) => {
    bindCopy(btn, () => {
      const wrapper = btn.closest('.code-block-wrapper, .diag-terminal');
      return wrapper?.querySelector('code')?.textContent ?? btn.dataset.command ?? '';
    });
  });

  // Wrap bare Markdown <pre><code> blocks in a clean header bar so copy never overlaps code
  document.querySelectorAll<HTMLElement>('.article-content pre').forEach((pre) => {
    if (pre.closest('.code-block-wrapper')) return;
    const code = pre.querySelector('code');
    if (!code) return;

    const lang = pre.getAttribute('data-language') || 'Command';
    const wrapper = document.createElement('div');
    wrapper.className = 'code-block-wrapper';

    const header = document.createElement('div');
    header.className = 'code-block-header';

    const label = document.createElement('span');
    label.textContent = lang;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy-btn';
    btn.textContent = 'Copy';
    btn.setAttribute('aria-label', 'Copy command to clipboard');
    bindCopy(btn, () => code.textContent ?? '');

    header.append(label, btn);
    pre.parentNode?.insertBefore(wrapper, pre);
    wrapper.append(header, pre);
  });
}

if (typeof window !== 'undefined') {
  initCopyButtons();
}
