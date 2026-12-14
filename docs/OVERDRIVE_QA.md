# Asteroid Run: Overdrive — implementation and QA

Development only on `dev/v2.0.0`. No commits, pushes, merges, tag changes, or deployment occurred. Existing uncommitted portfolio work remains present. `main`, `archive/v1.0.0`, `v1.0.0`, and `release/v2.0.0` remain at `78baef29fced1072e02d57403030ec5950d8783a`. The pre-existing v2.0.0 tag conflict remains unchanged.

## Completed experience

- Original layered metallic SVG artwork: PHANTOM, VELOCITY, TITAN, each with Factory/Arctic/Eclipse finishes. Glass canopies, panel seams, vents, rivets, weapon housings, emissive accents, animated exhaust, banked movement, shields, and damage feedback.
- Three distinct handling/weapon profiles: balanced precision fighter; faster, lighter, rapid-fire interceptor with longer boost; slower four-cannon destroyer with reinforced hull/shield and a longer barrier.
- Hunter Drone, Armored Destroyer, Void Phantom, Alien Swarm, Missile Carrier, Omega Mothership. Distinct silhouettes, movement/attack patterns, charge cues, hit feedback, damage stages, and destruction signatures; boss has animated turrets, fan attacks, escorts, much larger artwork, and slow-motion destruction.
- Six environments: Deep Space, Asteroid Belt, Purple Nebula, Frozen Planet, Solar Storm, Alien Territory. Cached procedural nebulae/planets/asteroid textures, parallax stars, distant debris, frozen rings/moon, solar filaments, and alien structures.
- Launch interface, animated ship showcase, hangar, three modes, achievements, settings, mission HUD, pause, upgrade selection, debrief, and immediate restart. View Portfolio is always available before play.
- Twelve illustrated functional supplies: Energy Shield, Hyper Boost, Time Freeze, Triple Shot, EMP, Repair Kit, Homing Missile, Energy Magnet, Score Multiplier, Plasma Cannon, Quantum Shield, Overdrive Core.
- Ten actual, stackable upgrades. Three unique randomized choices after sectors; Common/Rare/Epic/Legendary weights 55/28/13/4. Rarity applies an effect one to four times, subject to safe caps. Capped firing interval, critical chance, projectile, and launcher upgrades leave the selection pool.
- Six-sector Campaign with bosses in sectors three and six; looping Endless mode; denser, tougher Survival mode.
- Interactive first-time training with optional skip, keyboard and touch controls, persistent records, earned cosmetic finishes, and optional native fullscreen with explicit refusal handling.
- Procedural optional Web Audio effects/ambience, off by default, with independent effects and music volume. No sampled audio or downloaded music.
- Low/Medium/High quality, high-DPI caches, reduced motion/effects, adaptive particle budgets, hidden-document pause, and explicit exit cleanup.
- Original game preserved as a playable Classic archive. Its CSS is byte-identical to the original; its HTML differs only in font/portfolio-return relative paths needed by the archive directory.

## Incremental testing

Tests run in installed headless Chrome 159 through Playwright on this macOS machine, against the actual local HTTP files. The direct `file://` path was also exercised. Results are generated in ignored `checks/output/`.

1. Artwork stage: `checks/arcade-art.cjs` decoded all 27 SVG assets successfully. Fleet contact sheet reviewed visually.
2. Combat stage: `checks/overdrive-combat.cjs`, 41 assertions passed. Covers hangar selection, defaults, tutorial skipping, keyboard movement, real laser collision, all six enemy attack patterns, all twelve supply state changes, all ability cooldowns, shield/hull impacts, pause, and active render measurements. No browser exceptions or HTTP asset failures.
3. Progression stage: `checks/overdrive-progression.cjs`, 35 assertions passed. Actual UI selections exercise every upgrade; stacked build behavior, 12,000 weighted rarity choices, all six campaign sectors, two boss kills, victory, earned skins, persistent achievements/scores, alternate modes, quality settings, audio channels/volumes, death/restart, and build reset.
4. Mechanics stage: `checks/overdrive-mechanics.cjs`, 17 assertions passed, verifies effects beyond state flags: triple projectile count, amplified plasma damage, Overdrive firing rate, missile steering toward targets, slowed enemy movement, increased boost movement, magnet attraction, doubled score, Quantum protection, regeneration, combo building, capped upgrade exclusion, and high-DPI active combat.
5. Responsive/lifecycle stage: `checks/overdrive-responsive.cjs`, 67 assertions passed. Five menu screens plus gameplay at nine viewport sizes; emulated touch/high-DPI, native-fullscreen refusal, reduced-motion idle rendering, focus-loss pause, cleanup, blocked storage, and local-file gameplay.
6. Portfolio regression: `checks/portfolio.cjs`, 52 assertions passed, checks the existing terminal, themes, NOWRA, navigation/palette/tabs, responsiveness, and the upgraded arcade integration, including the game’s own View Portfolio control.

**160 game assertions and 52 portfolio regression assertions passed**, in addition to successful decoding of all 27 original SVG assets. Native fullscreen refusal was handled; native fullscreen success was not verified.

Some progression and mechanics checks use explicit `?qa=1` fixture controls to accelerate time, place entities, or arrange upgrade choices. Collisions, upgrade application, persistence, and UI actions run through the actual game implementation. These are not full-length human balance/playthrough sessions.

## Responsive coverage

| Width × height | Home, hangar, modes, achievements, settings | Gameplay controls |
|---|---|---|
| 320 × 800 | No horizontal overflow | In viewport |
| 375 × 812 | No horizontal overflow | In viewport |
| 768 × 1024 | No horizontal overflow | In viewport |
| 1024 × 768 | No horizontal overflow | In viewport |
| 1440 × 900 | No horizontal overflow | In viewport |
| 1920 × 1080 | No horizontal overflow | In viewport |
| 2560 × 1440 | No horizontal overflow | In viewport |
| 3440 × 1440 | No horizontal overflow | In viewport |
| 812 × 375 | No horizontal overflow | In viewport |

Touch input was tested in a 375×812 emulated mobile context at DPR 2. Actual pointer events verified first-tap ability activation and clean pointer release. Screenshots were captured for all gameplay widths and mobile menu/hangar views; menu, hangar, combat, and mobile screenshots were visually inspected.

## Actual performance measurements

At 1440×900, High quality, DPR 1, a recorded combat run collected 531 active frame samples:

- Median frame interval: 16.7 ms; p95: 16.8 ms; mean: 16.64 ms, approximately 60.1 frames/second by the mean.
- Canvas render submission p95: 0.30 ms.
- Simulation p95: 0.10 ms.
- No adaptive particle reduction was needed during this sample.

A separate High-quality DPR 2 combat sample collected 360 frames:

- Median frame interval: 16.7 ms; p95: 16.8 ms.
- Canvas render submission p95: 0.70 ms.
- Simulation p95: 0.20 ms.

These are actual rAF/`performance.now()` measurements on this machine, not fake HUD statistics. Canvas timings measure CPU submission work, not standalone GPU completion. Headless Chrome samples and emulated mobile input do not establish performance on physical low-end phones. Raw reports retain exact measurements; hardware/load can change results between runs.

The 27 SVG sources total 73,139 bytes. Player sprites are cached at 768px, enemy sprites at 512px, item sprites at 128px. Background and asteroid textures are generated/cached once. DPR and effect budgets are bounded; bullets, particles, enemies, and pickups are culled. No game framework or new external runtime dependency was added.

## Bugs found and addressed during implementation

- Preview engine trails overlapped the home caption: reduced and repositioned the showcase.
- Enlarged cached sprites looked soft: increased source raster resolution while retaining smaller item caches.
- Notices kept static/reduced-motion menus rendering: notification timing is now separate from the render loop and is canceled on exit.
- Hidden/paused input could remain held: inputs reset on state transitions and focus loss; pointer capture is released cleanly.
- Capped upgrades could be offered without a useful benefit: capped upgrades now leave the choice pool.
- A host portfolio close button could overlap the game’s exit control: a same-origin ready message hands exit ownership to the loaded game. The host retains its fallback exit during loading or failures.
- Native fullscreen is denied in this controlled browser session (`TypeError: not granted`) despite reporting API support. The game reports the denial and stays playable; successful native fullscreen is not claimed.
- A test initially checked cross-frame exit before the asynchronous `postMessage` event was processed. It now waits for the actual dialog-close state, with one click and no implementation delay.
- Parallel browser test windows interfered with the deliberate focus-loss pause. Focus-sensitive progression checks were rerun in isolation successfully.

## Remaining limitations

- Native fullscreen success needs verification in an interactive browser that grants it. Refusal behavior was tested; no browser policy was bypassed.
- Chrome only: Safari/Firefox and physical touch-device performance remain untested.
- Sound synthesis, channel state, and volume settings were exercised; a human headphone/speaker mix review remains advisable. No professionally recorded score or sampled sound pack is claimed.
- Difficulty is implemented and automated progression passed. Extended human playtesting is still needed to tune long-run balance, especially high-sector Endless builds.
- The game is an original 2.5D Canvas/SVG implementation, not a 3D engine or an AAA asset pack. No external art/audio was falsely attributed.
- Saves are local to the current browser/origin. Storage denial is explained and play still works; cross-device saves are not implemented.
- Full screen-reader play of a real-time Canvas shooter is not provided. Menus, named controls, keyboard input, and reduced-motion/effects controls are available.
- No production deployment has been performed. The portfolio résumé asset and original release tag conflict remain separate outstanding release items from the earlier task.

## Files changed for this task

Modified: `arcade/index.html`, `arcade/arcade.css`, `index.html` (iframe title/fullscreen permission), `assets/v2.js` (safe arcade exit handoff), `checks/portfolio.cjs`, `README.md`, `CHANGELOG.md`, `docs/QA.md`, `docs/RELEASE.md`.

Added: `arcade/data.js`, `arcade/game.js`, `arcade/renderer.js`, `arcade/ui.js`, `arcade/README.md`, `arcade/ASSET_CREDITS.md`, 27 files under `arcade/art/`, `arcade/tools/build_art.py`, the two original game files under `arcade/legacy/`, five Overdrive browser scripts under `checks/`, and this report. Earlier uncommitted portfolio files remain intact.

Asset sources and license details: [arcade/ASSET_CREDITS.md](../arcade/ASSET_CREDITS.md). No third-party ship/texture/audio pack was introduced; the existing bundled DM Sans font remains under its preserved SIL OFL 1.1 notice.

## Review and proposed commits

Play http://127.0.0.1:4173/arcade/index.html or use the portfolio footer. Review `git diff` and all untracked game sources/art before approving any commit.

Suggested Conventional Commits:

- `feat(arcade): add Overdrive fleet combat and cinematic environments`
- `feat(arcade): add roguelite upgrades modes and persistent rewards`
- `fix(arcade): unify input lifecycle and embedded portfolio exit`
- `test(arcade): cover artwork combat progression and responsive play`
- `docs(arcade): record asset provenance QA and performance results`

No commit or publishing approval is assumed. Main, archive, tags, and the release branch remain untouched.
