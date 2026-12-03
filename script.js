(() => {
  const button = document.querySelector('.theme-toggle');
  if (!button) return;
  const saved = localStorage.getItem('bailey-theme');
  if (saved === 'light') document.body.classList.add('light');
  button.addEventListener('click', () => {
    document.body.classList.toggle('light');
    localStorage.setItem('bailey-theme', document.body.classList.contains('light') ? 'light' : 'dark');
  });
})();

(() => {
  const box = document.querySelector('.lightbox');
  if (!box) return;
  const img = box.querySelector('img');
  const cap = box.querySelector('.lightbox-caption');
  const close = () => { box.hidden = true; img.src = ''; document.body.style.overflow = ''; };
  document.querySelectorAll('img.zoomable').forEach((el) => {
    el.tabIndex = 0;
    const open = () => {
      img.src = el.currentSrc || el.src;
      img.alt = el.alt;
      const fc = el.closest('figure')?.querySelector('figcaption');
      cap.textContent = fc ? fc.textContent : el.alt;
      box.hidden = false;
      document.body.style.overflow = 'hidden';
    };
    el.addEventListener('click', open);
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  });
  box.addEventListener('click', close);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !box.hidden) close(); });
})();
