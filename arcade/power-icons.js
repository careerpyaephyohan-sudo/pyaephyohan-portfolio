// Small, purpose-built SVG glyphs for the four arcade abilities.
(() => {
  const icons = {
    'power-shield': `
      <path class="power-shell" d="M20 3 32 9.5v11.2L20 36 8 20.7V9.5Z"/>
      <path class="power-layer" d="M20 8.2 27.5 12v8.2L20 29.8l-7.5-9.6V12Z"/>
      <path class="power-core" d="M20 13 24.5 15.4v4.1L20 25.8l-4.5-6.3v-4.1Z"/>
      <path class="power-trace" d="m14.5 11.8 5.5-3 5.5 3"/>
      <path class="power-trace" d="m11.2 18.2 2.1 2.7"/>`,
    'power-boost': `
      <path class="boost-shadow" d="m8 19 12-13 12 13h-5L20 11.5 13 19Z"/>
      <path class="boost-chevron" d="m8 18 12-13 12 13h-5L20 10.5 13 18Z"/>
      <path class="boost-shadow" d="m8 33 12-13 12 13h-5L20 25.5 13 33Z"/>
      <path class="boost-chevron boost-chevron-lower" d="m8 32 12-13 12 13h-5L20 24.5 13 32Z"/>
      <path class="power-trace" d="M17 15h6"/>`,
    'power-slow': `
      <path class="power-shell" d="M9 5h22v4l-8 10 8 10v6H9v-6l8-10L9 9Z"/>
      <path class="power-layer" d="M13 9h14l-7 8Z"/>
      <path class="power-layer" d="M13 31h14l-7-8Z"/>
      <path class="slow-core" d="m20 17 3 3-3 3-3-3Z"/>
      <path class="slow-indicator" d="M5 12h3m24 16h3"/>
      <path class="slow-indicator" d="M6 26h2m24-14h2"/>`,
    'power-blast': `
      <path class="power-shell" d="M20 3 32 9v12L20 36 8 21V9Z"/>
      <path class="power-core" d="m20 8 3.2 8.3 8.2 3.7-8.2 3.2L20 32l-3.2-8.8-8.2-3.2 8.2-3.7Z"/>
      <path class="plasma-trace" d="M20 4v4m14 12h-4M20 36v-4M6 20h4M10 10l3 3m14 14 3 3m0-20-3 3m-14 14-3 3"/>`
  };

  Object.entries(icons).forEach(([id, artwork]) => {
    const svg = document.querySelector(`#${id} svg`);
    if (!svg) return;
    svg.classList.add('power-glyph');
    svg.setAttribute('viewBox', '0 0 40 40');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    svg.removeAttribute('stroke');
    svg.removeAttribute('stroke-width');
    svg.removeAttribute('fill');
    svg.innerHTML = artwork;
  });
})();
