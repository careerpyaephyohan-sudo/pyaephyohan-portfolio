# Changelog

This project follows Semantic Versioning. Unreleased work is a development preview, not the stable production release.

## Repository cleanup — 2026-12-14 (version unchanged)

- Removed inactive Overdrive logic, unused prototype artwork and tests, and the duplicate archived arcade copy. Kept the SVG still referenced by the active ship preview. The original release remains recoverable from the protected `v1.0.0` tag and `archive/v1.0.0` branch.
- Removed seven unreferenced portfolio CSS/JavaScript files. Kept the active arcade, its four powers and VFX, the portfolio assets, NOWRA demo, résumé, and browser QA tools.
- Replaced obsolete setup and game documentation with accurate static-site and current mini-game instructions.
- Tightened the four capability summaries and retained their CPU, code, cloud, and shield outline icons.
- Refocused the portfolio identity on Systems Engineer, shortened the About copy, and aligned the four capability summaries with project work and established experience.
- Consolidated light/dark color tokens around the approved glacier-blue and midnight-navy palette; reduced duplicate theme overrides and retained the existing lightweight interactive Canvas network.
- Converted the 16px Linux capability mark from a 193,922-byte SVG to a visually checked 128px WebP (4,488 bytes), preserving its square proportions and reducing transfer cost.
- Earlier development-preview notes below describe an inactive Overdrive prototype and do not describe the current compact Arcade build.
- Preserved the existing `VERSION`, production branch, tags, CNAME, and original v1.0.0 recovery references.

## [2.0.0-dev.2] — Development preview

### Added

- Asteroid Run: Overdrive: three playable ships with distinct handling/weapons, six enemy archetypes, two campaign boss fights, six procedural environments, and 27 original SVG illustrations.
- Cinematic launch menu, ship hangar, cosmetic unlocks, compact HUD, twelve functional supply items, ten stackable roguelite upgrades with weighted rarity, and Campaign/Endless/Survival modes.
- Interactive skippable tutorial, persistent achievements/high scores, touch controls, optional native fullscreen, opt-in procedural audio with separate volume controls, and Low/Medium/High graphics settings.
- Reduced-motion/effects controls, adaptive particle budgets, high-DPI sprite caches, lifecycle cleanup, and game-specific browser suites.
- Playable Classic arcade archive and asset provenance report.

- Two-column DevOps introduction and original interactive terminal, stacking on smaller screens.
- Searchable Cmd+K / Ctrl+K command palette with keyboard selection, Escape, focus restoration, navigation, Resume download, and theme settings.
- Original NOWRA app embedded in a responsive device frame with fullscreen and Escape support, including keyboard events inside the iframe.
- Theme preference persistence, system preference tracking, early initialization, and shared embedded demo theme state.
- `VERSION` source and development footer indicator; documented release procedure and browser checks.

### Changed

- Reworked Asteroid Run's Shield, Boost, Slow, and Blast controls with original SVG cockpit icons, ability-specific color identity, responsive charge/timer states, unlimited standard shooting, and a connected dark control console that stays dark in both portfolio themes.
- Refined the arcade score HUD, touch controls, expanded controls disclosure, and responsive ability layout; added live timer/progress feedback and pressed-state semantics while preserving the existing timed abilities.
- Refined the portfolio around the headline “Software Development & DevOps” and the concise tagline “Building software. Automating infrastructure. Delivering reliable systems.” Updated page metadata to match.
- Removed the prior hero WebGL sculpture, fallback art, and renderer. The compact hero now relies on its responsive 2D constellation, with sparse light pulses flowing along connected lines; preserved the theme-aware cursor ring, soft tracking light, and comet trail.
- Replaced viewport-scaling background motion with restrained opacity breathing and clipped ambient effects so mobile layouts stay within the screen width.
- Restored the original v1.0.0 PPH wordmark styling from Git history; synchronized light/dark PPH favicons with the saved theme and kept the mobile nav compact.
- Added a 42-word About summary, reduced each experience to two or three factual bullets, and removed duplicate labels and the illustrative NOWRA planner-flow graphic to give the live demo more room.
- Consolidated NOWRA’s feature list into one concise project summary, retained the simulated-AI disclosure, grouped infrastructure tools under DevOps & Cloud, and shortened the contact heading.
- Replaced the technology-logo wall with four concise capability groups and a plain-text tool list; marked developing focus, project work, and professional experience separately.
- Replaced the prior circuit-signal navigation symbol and name with the original PPH wordmark from v1.0.0 history. The site favicon now matches PPH in both themes.
- Refined portfolio typography and component sizing with responsive type scales, centralized color/spacing/radius tokens, compact technology badges, and quieter borders and shadows.
- Rebalanced the NOWRA showcase around its live demo; updated the supplied project summary, feature list, and separate Gemini/Ollama labels while retaining the simulated-AI disclosure.
- Tightened the contact section and arcade menu/HUD hierarchy for more consistent spacing and readable controls across screen sizes.
- Restored the original v1.0.0 Asteroid Run arcade interface and Canvas game as requested; the v2 portfolio continues to use the existing original-arcade launcher.
- Updated Myanmar Info Tech and NTT Data Myanmar responsibilities to the owner-provided descriptions without changing roles, dates, or locations.
- Reworked the NOWRA project spotlight with a stronger case-study hierarchy and an explicitly illustrative four-step planner flow while preserving the live embedded demo.
- Added a one-page Resume PDF, editable HTML source, and hero/footer/command-palette download links.
- Removed the illustrative infrastructure architecture section and its interactive component descriptions at the portfolio owner's request.
- Midnight Navy, Ice Blue, Frost White, and Terminal Green branding with Space Grotesk, Inter, and JetBrains Mono.
- Consistent 1440px content limit, fluid type, balanced spacing, accessible controls, and responsive navigation.
- Technology stack uses one 14px outer frame, 1px border, thin dividers, preserved logos at 36px, and a mobile grid.
- Refined experience cards, certifications, and education while preserving all original records.
- Original certification/education images moved from embedded HTML to byte-identical cacheable image files.
- Original arcade remains playable from the footer dialog; entry to the portfolio no longer requires dismissing a game.
- Removed the old page's stacked inline style layers, particle canvases, pointer-driven control movement, and repeated intro state handlers from the active page.
- Restored a restrained v1-inspired cursor point/comet trail and slow aurora/grid background; effects pause when idle or when the tab is hidden and respect reduced-motion/touch preferences.
- Refined the original arcade's color roles, button borders, type scale, focus states and small-screen control layout without replacing its game.
- Refined the restored arcade launch screen and compact HUD, with layered pickup glows, animated active ability feedback, and a reduced-motion fallback.
- Replaced persistent white education/certificate tiles in dark mode with theme-aware surfaces and an ice-blue CUNY mark that retains the supplied logo artwork.
- Improved Resume PDF typography, spacing, section hierarchy, and restrained navy/ice-blue page styling while keeping it a single page.
- Restored the v1 atmospheric background language with theme-aware violet/blue light, a restrained grid and halftone, and a slow scanline; tuned contrast separately for light and dark themes and reduced effects on touch/reduced-motion devices.
- Made Asteroid Run the default landing screen without auto-starting gameplay; added a smooth modal entrance and reliable return-to-hero navigation from desktop, mobile, and standalone arcade entry.
- Centered the arcade identity and removed the unnecessary `~ $ / Type help / Enter` row beneath the animated portfolio terminal while preserving its original scripted sequence and Replay control.
- Matched CUNY wordmark sizing across themes by using the same 150 × 55 fit box and image crop in light and dark mode; the dark theme now changes only the logo treatment.
- Added subtle cursor-responsive parallax depth to the existing hero systems network using its lightweight Canvas renderer; no 3D library or WebGL dependency is needed.
- Made the existing power pickup a collectible Blast charge and bound Blast to button/key 4, while retaining unlimited normal fire by click, tap, hold, or Space.
- Replaced the generic game pickup marks with compact geometry matching the Shield, Boost, Slow, and Blast icon silhouettes; collection adds a short item-colored absorption burst, charge notification, icon response, and optional brief sound.
- Refined the Shield field with layered hexagonal boundaries and impact ripples, eased Boost acceleration, added violet Slow waves/afterimages, and tuned the red Blast cone and shockwaves to match the damage area. Effects are delta-time based, capped, lighter on touch devices, and reduced for motion-sensitive users.
- Fixed the maximized terminal control hover cascade so the close/minimize/restore glyphs remain visible on pointer hover and keyboard focus.
- Kept the hero View Portfolio action and resized the terminal body to show its complete animated identity, work, certification, and ping output in one box without internal scrolling.
- Made Close, Minimize, and Restore controls clearly visible in the maximized terminal; all three remain usable while the window is expanded.
- Hid the sticky portfolio navigation while the terminal is maximized and added an inline command entry: submitting the exact `exit` command closes the terminal, while other input leaves it open without restoring the removed command-input row.

### Fixed

- Replaced the arcade's mismatched button colors with the requested glacier-blue/navy theme tokens, synchronized the embedded and standalone arcade with the saved/system theme, and matched its PPH favicon to the active theme.
- Capped the idle arcade canvas at a lower frame rate while retaining full-rate gameplay, paused active play and rendering when the document is hidden, and canceled timers/frames on exit.
- Paused the portfolio's animated hero canvas while the arcade modal covers it or when the hero scrolls out of view; it resumes when the hero is visible again.
- Raised the light-theme PPH status mark contrast above the accessibility audit threshold.
- Updated the footer to the requested 2026 tagline and removed visible version/development/release status without changing the internal version file.
- Restored the original v1.0.0 PPH wordmark from Git history, removed the navigation name and circuit-signal symbol, and added matching PPH favicons that follow light/dark theme changes.

- Kept the mobile header on one row with compact theme/menu icons, hid the desktop keyboard hint on mobile, and scoped capability SVGs to 30px on narrow/tablet layouts.
- Conflicting hardcoded light theme overrides and inconsistent text/background declarations replaced by theme variables.
- Navigating to Projects from View Portfolio now targets the actual section.
- Tab destinations activate hidden panels before scrolling, including command palette navigation and browser history.
- Removed competing intro visibility owners and noninteractive overlays from the page.
- The host arcade close control yields to Overdrive’s own exit control once ready, avoiding overlapping buttons while retaining an exit during initial loading.
- Terminal Replay retains token-based cancellation so rapid replay clicks cannot duplicate active output sequences.
- Fullscreen background interaction is disabled, Escape returns focus, and demo Back to Portfolio returns to the parent rather than nesting another portfolio in the iframe.
- Local storage failures do not prevent theme switching.
- Four fixed-width arcade ability controls no longer overflow narrow phone layouts; arcade hover/pressed states keep buttons stationary so the first click remains accurate.
- The parent arcade loading escape control now yields focus and space to the game’s own “View Portfolio” control after load, preventing a title overlap.
- Corrected the arcade HUD flex layout so the score, speed, and best panels stay compact instead of stretching down the gameplay area.
- View Portfolio now clears section fragments and resets document and same-origin embedded scroll positions to the hero, including after repeated arcade visits.
- Arcade exit now stops its animation frame, gameplay, optional soundtrack timer, and audio context.

### Preserved

- Original terminal command sequence and typing behavior, window controls, original NOWRA application, and compact Asteroid Run gameplay.
- Employment, education, certifications and their original images; technology logos, GitHub, LinkedIn, and email links.
- CNAME, static GitHub Pages compatibility, all Git history, v1.0.0, and archive/v1.0.0.

## [1.0.0] — Original stable release

Preserved at `78baef29fced1072e02d57403030ec5950d8783a` by both `v1.0.0` and `archive/v1.0.0`. Exact original release date was not inferred.

- Reduced first-paint theme flashes with a synchronous palette bootstrap, moved font loading out of CSS imports, and tightened the terminal header on very narrow screens, made the custom cursor track immediately, and hand cursor rendering back to the browser over the interactive NOWRA iframe to prevent lag and visual trails. restored the v1.0.0 hero constellation network with pointer-reactive lighting and connections, reduced particle density on coarse-pointer devices, and disabled it for reduced-motion preferences. Visible download labels now use “Resume.”
