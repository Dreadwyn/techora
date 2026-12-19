export function initTocAndProgress() {
  const bar = document.querySelector<HTMLElement>('[data-reading-progress]');
  const article = document.querySelector<HTMLElement>('.article-content');

  if (bar && article) {
    const updateProgress = () => {
      const rect = article.getBoundingClientRect();
      const total = Math.max(1, article.offsetHeight - window.innerHeight * 0.6);
      const scrolled = Math.min(total, Math.max(0, -rect.top));
      bar.style.width = `${Math.round((scrolled / total) * 100)}%`;
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  const tocLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.toc-list a'));
  if (!tocLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        if (!id) return;
        tocLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      });
    },
    { rootMargin: '-80px 0px -70% 0px', threshold: 0.1 }
  );

  document.querySelectorAll('.article-content h2[id], .article-content h3[id]').forEach((h) => {
    observer.observe(h);
  });
}

if (typeof window !== 'undefined') {
  initTocAndProgress();
}
