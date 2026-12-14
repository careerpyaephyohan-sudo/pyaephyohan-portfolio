# Local QA and implementation review

This report records the portfolio redesign baseline. The subsequent game upgrade and current arcade files are documented separately in [OVERDRIVE_QA.md](OVERDRIVE_QA.md); the original arcade is now preserved in `arcade/legacy/`.

Executed on macOS in headless installed Google Chrome through Playwright, December 13, 2026. The local HTTP preview uses port 4173. Tests run against the actual repository files, not a reconstructed mockup.

## Findings and fixes

1. **Theme conflicts:** the original page contained more than 100 inline style blocks and repeated root palettes. Later global rules forced light backgrounds and dark text with `!important`, while component-specific rules retained other colors. No coherent portfolio theme state or first-paint bootstrap existed in the inspected page. The active page now loads the theme controller before stylesheets and uses a critical root background so the stored theme is painted before the full styles load. Text, borders, surfaces, buttons, and icons share explicit transition durations. Embedded NOWRA reads that same controller; standalone NOWRA retains its original settings.
2. **Pointer and first-click reliability risks:** pointermove listeners applied transforms to hero links and cards, while hover CSS independently moved them. Multiple scripts managed arcade visibility and replay. These are concrete conflicting code paths identified during inspection; not every originally reported symptom was separately reproduced before redesign. The active page removes moving targets and uses one state owner per feature. The arcade uses a native dialog, and closed dialogs cannot intercept pointer events.
3. **Technology frame:** several late selectors assigned rounded borders to stack rows and tiles despite earlier unified-frame rules. Replacing those style layers produces one outer border and internal horizontal dividers, with no per-logo border.
4. **Tab routing:** hidden tab panels require activation before scrolling. One routing function now handles links, the palette, and browser history. Arrow/Home/End keys manage tab focus.
5. **Replay:** the original animation already used a cancellation token. That mechanism is preserved, extracted into its own asset, and connected to command entry so typing commands cannot compete with the animation. Rapid replay is tested.
6. **Fullscreen and demo embedding:** parent keyboard listeners cannot receive iframe key events directly. An explicit same-origin iframe keyboard listener handles Escape. Fullscreen makes background content inert and restores focus on close. Back to Portfolio in the embedded app returns to the parent section instead of loading the entire portfolio inside the app frame.
7. **Development regression caught by tests:** terminal command history initially shadowed the browser history object, breaking navigation. Renaming it to `commandHistory` fixed the regression; navigation and menu checks then passed.

## Executed browser checks

The latest interaction suite passed **100 of 100 checks** in headless Google Chrome. The contrast/theme/demo audit also completed with no detected contrast failures or JavaScript errors.

See ignored raw reports `checks/output/results.json` and `checks/output/audit.json`. Reproduction scripts are tracked under `checks/`.

- Development version fetched from `VERSION` and rendered in the footer.
- First-click theme change, ten rapid changes, persisted preference after reload, light and dark component colors, and embedded NOWRA theme agreement.
- System dark/light updates and functioning theme control when localStorage access throws.
- Original terminal typing sequence, repeated Replay cancellation, complete output in one box, Mac close/minimize/maximize controls, exact `exit` command, and Escape restore.
- Custom cursor moves without easing delay; the browser-native pointer is used across the NOWRA iframe so its embedded preview does not leave a lagging cursor or particle trail.
- The original v1.0.0 hero network background renders and reacts to pointer movement; particle density adapts for touch screens and the canvas is removed when reduced motion is requested.
- The original terminal sequence fits in one naturally sized box without internal scrolling at 375px and 1440px; the final ping line remains visible, and Replay still works.
- Maximized terminal keeps compact Mac traffic-light controls visible and functional.
- The maximized terminal hides the sticky navigation to prevent click interception; typing the exact command `exit` and pressing Enter closes it; other commands leave it open, Escape restores its regular size, and no command-input row is shown.
- View Portfolio reaches Projects; tab activation and arrow-key behavior; palette search, keyboard routing, both platform shortcuts, Escape, and focus restoration.
- Actual NOWRA app load; Learn, Plan, and Practice navigation; fullscreen on the first click; Escape from inside the iframe; Back to Portfolio returns to the parent.
- Original arcade Start Run, Pause, and close; no blocking dialog after close.
- Mobile menu first click and closing after section navigation.
- Reduced-motion CSS behavior.
- No JavaScript exceptions or HTTP error responses during the interaction suite.
- One main landmark and one h1; no duplicate IDs, broken local anchors, unnamed portfolio buttons, or portfolio images missing alt attributes.
- All original certification/education images load when their tabs become visible. Extracted image bytes independently match the original Git content.
- All three requested font families loaded during the audit.

Computed text contrast checks scan visible portfolio text against its nearest opaque ancestor background, using WCAG AA thresholds of 4.5:1 for normal text and 3:1 for large text. Both themes and the certification/education panels were checked. This is a targeted automated audit, not a complete WCAG conformance certification; it does not audit every original NOWRA screen or arcade canvas pixel.

## Responsive results

| Viewport width | Horizontal overflow | Main content width |
|---|---|---|
| 320 | None | 288 |
| 375 | None | 343 |
| 768 | None | 728 |
| 1024 | None | 960 |
| 1440 | None | 1376 |
| 1920 | None | 1440 |
| 2560 | None | 1440 |
| 3440 | None | 1440 |

Screenshots were captured at every width; 320px and 1440px renders were visually inspected, including the compact terminal header at 320px, including the embedded live app. Separate full-page light/dark screenshots were captured. Reports and screenshots are generated locally and ignored by Git.

## Preservation and performance

The original `index.html` was 714,253 bytes; the redesigned document is approximately 21KB. This reduction comes from removing accumulated inline CSS/JS and extracting original embedded images into cacheable files, not discarding professional records. This is a document-size measurement, not a Lighthouse score or a total transfer-size claim. No application runtime dependency was added. Fonts use Google Fonts with system fallbacks.

`main`, `archive/v1.0.0`, `v1.0.0`, and the pre-existing `v2.0.0` tag remain at `78baef29fced1072e02d57403030ec5950d8783a`. CNAME is unchanged. No commits, pushes, merges, tag changes, or deployments occurred.

## Remaining limitations

- The pre-existing `v2.0.0` tag must be resolved by an approved release decision. No tags were overwritten.
- GitHub/LinkedIn hrefs, accessible names, target behavior, and safe rel attributes are preserved. Attempts to open those public destinations with the web tool were blocked; destination availability is unverified.
- Tests ran in Chrome only, not Safari, Firefox, or physical touch devices. No screen-reader session or exhaustive audit of every original demo workflow was performed.
- Fullscreen is a responsive in-page expanded frame, not browser chrome fullscreen. Original application navigation and controls remain available.
- GitHub Pages settings could not be verified because the browser session is signed out; production settings were not changed.
- Production was not deployed. It remains behind the requested final approval.
- The arcade opens by default without starting a run. Visitors can enter the portfolio immediately through View Portfolio; the hero also keeps its View Portfolio action to reach Projects.

## Modified and new files

Modified: `index.html`, `README.md`, `demo/assets/js/application.js`, `demo/assets/js/theme-bootstrap.js`.

Added: `.gitignore`, `VERSION`, `CHANGELOG.md`, `assets/v2.css`, `assets/v2.js`, `assets/theme.js`, `assets/terminal.js`, `assets/terminal-window.js`, four `assets/original-image-*.png` assets, `checks/portfolio.cjs`, `checks/audit.cjs`, `docs/QA.md`, and `docs/RELEASE.md`.

See `docs/RELEASE.md` for proposed Conventional Commits, release notes, and the verified release blockers.
