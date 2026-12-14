// Keep the embedded planner aligned with its portfolio, including on file:// URLs.
// Direct parent.document access is unreliable for local files because browsers
// treat each file as an opaque origin, so the two pages exchange theme messages.
const embeddedInPortfolio = window.parent !== window;
let portfolioPreference = 'system';

function applyPortfolioTheme(message) {
  if (!message || !['light', 'dark'].includes(message.theme) || !['system', 'light', 'dark'].includes(message.preference)) return;
  portfolioPreference = message.preference;
  document.documentElement.dataset.theme = message.theme;
  document.documentElement.style.colorScheme = message.theme;
  const setting = document.querySelector('[data-appearance="theme-setting"]');
  if (setting) setting.value = portfolioPreference === 'system' ? 'auto' : portfolioPreference;
}

if (embeddedInPortfolio) {
  window.nowraPortfolioTheme = {
    get preference() { return portfolioPreference; },
    set(value) {
      if (['system', 'light', 'dark'].includes(value)) {
        window.parent.postMessage({ type: 'nowra-theme-set', preference: value }, '*');
      }
    }
  };
  window.addEventListener('message', event => {
    if (event.source === window.parent && event.data?.type === 'portfolio-theme') applyPortfolioTheme(event.data);
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('#demo-banner a')) return;
    event.preventDefault();
    window.parent.postMessage({ type: 'nowra-return-to-projects' }, '*');
  });
  window.parent.postMessage({ type: 'nowra-theme-request' }, '*');
} else {
  (() => {
    let mode = 'light';
    try {
      const account = nowraDemoSession.getItem('nowra-session') || '';
      const state = JSON.parse(nowraDemoStorage.getItem(account ? 'nowra-mobile:' + account : 'nowra-mobile-guest') || 'null');
      if (state?.v === 10 && ['light', 'dark', 'auto'].includes(state.theme)) mode = state.theme;
    } catch {}
    const theme = mode === 'dark' || (mode === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  })();
}
