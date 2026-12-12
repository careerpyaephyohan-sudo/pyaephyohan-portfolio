(() => {
  const prompts = ['Explain DNS', 'Preview a beginner Linux study plan', 'Review my learning progress'];
  let noticeTimer;
  function notice(message) {
    const el = document.getElementById('demo-notice');
    el.textContent = message; el.hidden = false;
    clearTimeout(noticeTimer); noticeTimer = setTimeout(() => { el.hidden = true; }, 7000);
  }
  document.getElementById('demo-reset').addEventListener('click', () => {
    if (confirm('Clear all demo data and start with an empty workspace?')) nowraDemoReset();
  });
  document.addEventListener('click', event => {
    const account = event.target.closest('#mobilelogout, #registerguest, #loginguest');
    if (account) { event.preventDefault(); event.stopImmediatePropagation(); notice('No account is needed for the demo. Use Reset Demo to clear your workspace.'); }
    const prompt = event.target.closest('[data-demo-prompt]');
    if (!prompt) return;
    const form = document.getElementById('chatform'), textarea = form?.querySelector('textarea');
    if (!textarea || form.querySelector('[data-coach-stop]')) return;
    textarea.value = prompts[Number(prompt.dataset.demoPrompt)];
    textarea.dispatchEvent(new Event('input', {bubbles: true}));
    form.requestSubmit();
  }, true);
  function decorate() {
    const main = document.getElementById('main');
    const explanations = {
      Academic: 'Demo mode: academic AI analysis is simulated. No academic details are sent to an external service.',
      AcademicOriginal: 'Demo mode: academic AI analysis is simulated. No academic details are sent to an external service.',
      AuraNotifications: 'Demo mode: email delivery and device notifications are unavailable. Explore the settings without enabling delivery.',
      AuraPreferences: 'Demo mode: reminder settings are saved only in this demo. No emails or device notifications are sent.'
    };
    const explanation = explanations[main.dataset.page];
    if (explanation && !document.getElementById('demo-service-note')) {
      const note = document.createElement('p'); note.id = 'demo-service-note'; note.className = 'card'; note.textContent = explanation;
      (main.querySelector('.w') || main).prepend(note);
    }
    const coach = document.querySelector('.coach-layout');
    if (!coach) return;
    if (!document.getElementById('demo-prompts')) {
      const panel = document.createElement('section'); panel.id = 'demo-prompts'; panel.className = 'demo-prompts'; panel.setAttribute('aria-label', 'Sample Coach prompts');
      const description = document.createElement('p'); description.textContent = 'Try a sample. Replies are simulated; no messages are sent to an AI service.'; panel.append(description);
      prompts.forEach((text, i) => { const button = document.createElement('button'); button.type = 'button'; button.dataset.demoPrompt = i; button.textContent = text; panel.append(button); });
      coach.before(panel);
    }
    document.querySelectorAll('.m.c').forEach(message => {
      if (message.querySelector('.demo-response-label')) return;
      const label = document.createElement('small'); label.className = 'demo-response-label'; label.textContent = 'DEMO · SIMULATED RESPONSE'; message.prepend(label);
    });
  }
  const observer = new MutationObserver(decorate); observer.observe(document.getElementById('main'), {childList: true, subtree: true}); decorate();
  if (window.nowraDemoVolatile) notice('Browser storage is unavailable. Demo changes will last only until this page is closed.');
  if ('ResizeObserver' in window) new ResizeObserver(() => {
    document.documentElement.style.setProperty('--demo-banner-height', document.getElementById('demo-banner').offsetHeight + 'px');
  }).observe(document.getElementById('demo-banner'));
})();
