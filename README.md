# Pyae Phyo Han — Systems Engineer

Static portfolio for [www.pyaephyohan.com](https://www.pyaephyohan.com), hosted with GitHub Pages. The site has no application runtime dependencies or build step. `VERSION` remains the internal version source (`2.0.0-dev.2`).

## Local review

Run `python3 -m http.server 4173 --bind 127.0.0.1` from the repository root, then open <http://127.0.0.1:4173>.

- The compact Asteroid Run game is the default entry experience; visitors can open the portfolio without starting a run.
- View Portfolio returns to the top of the portfolio.
- The profile terminal, theme control, keyboard command palette, section tabs, and résumé download work locally.
- NOWRA is a separate static application under `demo/`. AI responses are simulated; demo records remain local to the browser.
- The arcade and NOWRA can also be opened directly from their directories.

## Project map

- `index.html`, `assets/`: portfolio page, styles, theme, terminal, and interactions.
- `arcade/index.html`, `arcade/arcade.css`, `arcade/power-icons.*`: compact Canvas shooter and its four powers (Shield, Boost, Slow, Blast); `arcade/art/phantom-standard.svg` is used by the active ship preview.
- `demo/`: standalone NOWRA interactive demo.
- `resume/`, `output/pdf/`: editable résumé source and downloadable PDF.
- `checks/`: browser regression, responsive, and performance checks. Playwright is a local test tool only; it is not a site dependency.
- `VERSION`, `CHANGELOG.md`: internal version and release history.

## Validation

The repository is static HTML, CSS, and JavaScript: there is no package manifest, dependency install, build output, or server-side code. Browser checks can be run with the locally available Playwright setup described in `docs/QA.md`. Test output is written under the ignored `checks/output/` directory.

The original PPH branding and release history are preserved in Git, including the `v1.0.0` tag and `archive/v1.0.0` branch. Deployment retains the root `CNAME` configuration.
