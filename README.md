# Pyae Phyo Han — DevOps Portfolio

Development preview for the upcoming v2.0.0 major release. Build. Automate. Deploy. Scale.

Static HTML, CSS, and JavaScript, compatible with GitHub Pages and the existing custom domain. No build step or application backend is required. NOWRA and the original v1.0.0 Asteroid Run remain interactive applications. See [arcade/README.md](arcade/README.md).

## Local review

Run `python3 -m http.server 4173 --bind 127.0.0.1` from this directory and open http://127.0.0.1:4173. Use HTTP rather than opening the HTML directly so `VERSION` and the same-origin demo integrations work.

- Test Light/Dark in the navigation; use the command palette for System theme.
- Watch the original scripted profile terminal; Replay restarts its typing sequence.
- Use Cmd+K or Ctrl+K to search destinations and theme settings.
- Explore the embedded NOWRA app, or open Try Demo for the standalone original application. Fullscreen expands the embedded frame; Escape also closes it from inside the app.
- The footer opens the original compact Asteroid Run game in an accessible dialog. Its View Portfolio action returns to the page. The portfolio loads directly; playing the arcade is optional.
- Download the one-page Resume PDF from the hero, footer, or command palette. The editable HTML source and renderer are in `resume/`.
- Experience, Certifications, and Education support keyboard tabs and direct hashes.

## Versioning

`VERSION` is the single source for the footer release version. Current prerelease: `2.0.0-dev.2`. Major releases cover redesigns/breaking changes; minor releases add functionality; patch releases fix defects. Production remains the original v1.0.0 code until an approved release. See [CHANGELOG.md](CHANGELOG.md).

## Repository safety

Work only on `dev/v2.0.0`. The original `v1.0.0` tag and `archive/v1.0.0` both resolve to `78baef29fced1072e02d57403030ec5950d8783a`. Local production, development, and release branch refs started at that same commit.

An existing `v2.0.0` tag also points to that original commit. It was present before development and has not been changed. Resolve this conflict explicitly before naming the final release; do not overwrite or delete it automatically.

The owner authorized release preparation through `release/v2.0.0`. Approval is still required before merging to `main`, creating the stable release tag, or deploying. Existing tags must not be overwritten. `main`, the archive branch, and CNAME remain unchanged during preparation. The original arcade is preserved under `arcade/legacy/`.

## Files

- `index.html`: semantic page and original professional content.
- `assets/v2.css`: responsive layout, typography, component styles, and centralized theme tokens.
- `assets/theme.js`: early theme initialization and shared theme controller.
- `assets/v2.js`: navigation, safe terminal input, palette, fullscreen, and arcade dialog integration.
- `assets/terminal.js`, `assets/terminal-window.js`: extracted original terminal animation and window controls.
- `assets/original-image-*`: original certification and education images extracted without changing bytes.
- `demo/`: original NOWRA app, with an embedded-only shared theme integration.
- `arcade/`: original v1.0.0 Canvas space shooter, restored from the preserved release tag.
- Overdrive development files remain in the working tree but are not loaded by the active game page.

## Validation

`checks/portfolio.cjs` exercises browser interactions and all eight requested viewport widths. `checks/audit.cjs` checks computed text contrast, semantic structure, theme fallbacks, and original demo navigation. Install Playwright in a separate development environment and set `PLAYWRIGHT_MODULE` to its package path. The scripts currently default to the pre-existing local Playwright installation and macOS Chrome path. No test dependencies are needed by the website. Output goes to ignored `checks/output/`.

See [docs/QA.md](docs/QA.md) for executed results and limitations, [docs/RELEASE.md](docs/RELEASE.md) for proposed release notes and the approval workflow.

## Open items

The Resume uses details already shown on the portfolio. Review its education dates and role descriptions before external submission if any details have changed.

The three requested fonts load through Google Fonts with local system fallbacks. If that service is blocked, the layout remains usable with fallback fonts. The original NOWRA demo uses simulated AI and local browser data; it requires no credentials.

Historical Overdrive prototype testing, measured frame timing, responsive results, and limitations: [docs/OVERDRIVE_QA.md](docs/OVERDRIVE_QA.md).
