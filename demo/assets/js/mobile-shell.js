// Shared navigation at every viewport width; existing feature handlers stay intact.
(() => {
  const nav = document.getElementById('nav');
  const header = document.querySelector('.mobile-brand');
  const logo = header.querySelector('.nowra-logo');
  logo.src = 'assets/img/ai-logo-diamond.svg';
  const destinations = [['Today', 'home'], ['Journey', 'openbook'], ['Coach', 'chat'],
    ['Calendar', 'cal'], ['Practice', 'pen']];
  nav.setAttribute('aria-label', 'Primary navigation');

  const lockup = document.createElement('div');
  lockup.className = 'mobile-brand-lockup';
  lockup.append(...header.childNodes);
  header.append(lockup);

  const menu = document.createElement('button');
  menu.id = 'mobile-more-toggle';
  menu.type = 'button';
  menu.setAttribute('aria-label', 'Open Extra tools menu');
  menu.setAttribute('aria-haspopup', 'dialog');
  menu.setAttribute('aria-controls', 'mobile-more-drawer');
  menu.setAttribute('aria-expanded', 'false');
  menu.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
  header.prepend(menu);

  const coachLogo = logo.cloneNode();
  coachLogo.src = 'assets/img/ai-logo-diamond.svg';
  coachLogo.className = 'ai-quick-logo';
  coachLogo.alt = '';
  coachLogo.setAttribute('aria-hidden', 'true');
  const coachLabel = document.createElement('span');
  coachLabel.className = 'ai-quick-label';
  coachLabel.textContent = 'Chat with NOWRA';
  aiQuick.replaceChildren(coachLogo, coachLabel);
  aiQuick.addEventListener('click', event => {
    // Selecting the current tab must not replace a message still being typed.
    if (page === 'Coach') { event.preventDefault(); event.stopPropagation(); }
  });

  const drawer = document.createElement('dialog');
  drawer.id = 'mobile-more-drawer';
  drawer.className = 'mobile-more-drawer';
  drawer.setAttribute('aria-labelledby', 'mobile-more-title');
  drawer.innerHTML = '<header class="mobile-more-head"><h2 id="mobile-more-title">Extra tools</h2><button type="button" data-menu-close aria-label="Close Extra tools menu" autofocus><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></header><nav class="mobile-more-content" aria-label="Extra tools"></nav>';
  document.body.append(drawer);
  const content = drawer.querySelector('.mobile-more-content');
  let previousPage = '', scrollPosition = null, restoreFocus = true;

  function cleanupDrawer() {
    document.documentElement.classList.remove('nowra-menu-open');
    document.body.classList.remove('nowra-menu-open');
    document.body.style.removeProperty('--menu-scroll-top');
    menu.setAttribute('aria-expanded', 'false');
    if (scrollPosition) {
      window.scrollTo(scrollPosition.x, scrollPosition.y);
      scrollPosition = null;
    }
    if (restoreFocus) menu.focus({preventScroll: true});
  }

  function closeDrawer(restore = true) {
    if (!drawer.open) return;
    restoreFocus = restore;
    drawer.close();
    cleanupDrawer();
  }

  function openDrawer() {
    if (drawer.open || document.querySelector('dialog[open]')
      || document.querySelector('#onboard:not([hidden])')) return;
    // Use the final More view, including any future changes to its available tools.
    content.innerHTML = V.More();
    content.querySelector(':scope > .head')?.remove();
    content.querySelector('.tool-search')?.remove();
    content.querySelector('.tool-empty')?.remove();
    content.querySelectorAll('[data-a^="go:"]').forEach(button => {
        const active = button.dataset.a === 'go:' + page;
        button.classList.toggle('on', active);
        if (active) button.setAttribute('aria-current', 'page');
    });
    previousPage = page;
    restoreFocus = true;
    scrollPosition = {x: window.scrollX, y: window.scrollY};
    document.body.style.setProperty('--menu-scroll-top', -scrollPosition.y + 'px');
    document.documentElement.classList.add('nowra-menu-open');
    document.body.classList.add('nowra-menu-open');
    menu.setAttribute('aria-expanded', 'true');
    drawer.showModal();
    drawer.querySelector('[data-menu-close]').focus({preventScroll: true});
  }

  menu.addEventListener('click', openDrawer);
  drawer.addEventListener('close', () => { if (!drawer.open) cleanupDrawer(); });
  drawer.addEventListener('cancel', event => { event.preventDefault(); closeDrawer(); });
  drawer.addEventListener('click', event => {
    // Native dialog backdrop clicks target the dialog itself, outside its bounds.
    if (event.target === drawer) {
      const bounds = drawer.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right
        || event.clientY < bounds.top || event.clientY > bounds.bottom) closeDrawer();
    } else if (event.target.closest('[data-menu-close]')) closeDrawer();
    else if (event.target.closest('[data-a^="go:"]')) {
      closeDrawer(false);
      // Existing delegated navigation handles the destination after this listener.
      queueMicrotask(() => {
        const heading = document.querySelector('#main h1, #main h2');
        if (heading) { heading.tabIndex = -1; heading.focus({preventScroll: true}); }
      });
    }
  });
  drawer.addEventListener('keydown', event => {
    if (event.key === 'Escape') { event.preventDefault(); closeDrawer(); return; }
    if (event.key !== 'Tab') return;
    const buttons = [...drawer.querySelectorAll('button, input, a[href]')]
      .filter(element => !element.disabled && !element.closest('[hidden]'));
    const first = buttons[0], last = buttons.at(-1);
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });

  function updateChrome() {
    aiQuick.hidden = false;
    menu.classList.toggle('on', ['More', 'Academic', 'Discover', 'Focus', 'Portfolio', 'Resume'].includes(page));
    if (page === 'Coach') aiQuick.setAttribute('aria-current', 'page');
    else aiQuick.removeAttribute('aria-current');
  }

  const originalSync = syncNowraNav;
  syncNowraNav = function(unread) {
    if (aiQuick.parentNode !== nav) nav.append(aiQuick);
    originalSync(unread, destinations);
    updateChrome();
  };
  const originalRender = render;
  render = function() {
    if (drawer.open && page !== previousPage) closeDrawer(false);
    originalRender();
    updateChrome();
  };

  function updateViewport() {
    const viewport = window.visualViewport;
    const offset = viewport && viewport.scale === 1
      ? Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop) : 0;
    document.documentElement.style.setProperty('--mobile-keyboard-offset', offset + 'px');
    const input = document.activeElement;
    if (offset && input?.matches('input, textarea, select') && !drawer.open
      && input.getBoundingClientRect().bottom > viewport.offsetTop + viewport.height - 112) {
      input.scrollIntoView({block: 'center', behavior: 'auto'});
    }
  }
  window.visualViewport?.addEventListener('resize', updateViewport);
  window.visualViewport?.addEventListener('scroll', updateViewport);
  window.addEventListener('resize', updateViewport);
  syncNowraNav(s.alerts.filter(alert => !alert.read).length);
  updateViewport();
})();
