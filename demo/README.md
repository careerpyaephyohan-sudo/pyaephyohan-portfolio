# NOWRA portfolio demo

A static copy of NOWRA v2.1 AURA's active frontend. Open `demo/index.html` from the portfolio's **Try Demo** button. Deploy the `demo/` directory alongside the portfolio HTML; no Python server, AI key, or build step is needed.

The demo starts with a blank profile, no saved records, and scripted Coach examples available on demand. Tasks, roadmap progress, study plans, quizzes, themes, and resume previews run locally. **Reset Demo** clears demo records and restores an empty workspace. On the first visit after this update, previously saved demo testing data is cleared once; later visitor changes survive reloads. Storage is isolated under `pph-nowra-demo:v1:`; no real NOWRA records are imported.

`demo-mode.js` loads before the copied frontend and supplies local service responses. API traffic is blocked by `connect-src 'none'`. `demo-ui.js` adds example prompts and response labels. The active frontend scripts use dedicated `nowraDemoStorage` and `nowraDemoSession` adapters, and copied asset paths are relative. The original app has not been changed.

To run the development checks with Node.js 22 or later: run `npm ci` and `npm test` from the portfolio directory. These tools are for verification only; the deployed site has no Node.js dependency.

When updating from the original app, retain the storage adapters, relative asset paths, demo-only consent bypass, and response labels. Verify the simulated service contracts against the updated frontend before publishing. Do not copy credentials, logs, databases, backups, or real user profiles.
