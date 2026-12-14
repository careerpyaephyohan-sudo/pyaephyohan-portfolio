(() => {
  const system = matchMedia('(prefers-color-scheme: dark)');
  let preference = 'system';
  try { preference = localStorage.getItem('portfolio-theme') || 'system'; } catch {}
  if (!['dark', 'light', 'system'].includes(preference)) preference = 'system';
  function apply() {
    document.documentElement.dataset.theme = preference === 'system' ? (system.matches ? 'dark' : 'light') : preference;
    document.documentElement.style.colorScheme = document.documentElement.dataset.theme;
    const dark = document.documentElement.dataset.theme === 'dark';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0A1323' : '#F3F7FC');
    const favicon = document.getElementById('site-favicon');
    if (favicon) favicon.href = dark ? 'assets/brand-mark-dark.svg' : 'assets/brand-mark.svg';
    window.dispatchEvent(new Event('portfolio-theme-change'));
  }
  window.portfolioTheme = {set(value) { preference = value; try {localStorage.setItem('portfolio-theme', value);} catch {} apply(); }, get preference() {return preference;}};
  system.addEventListener('change', () => {if (preference === 'system') apply();});
  apply();
})();
