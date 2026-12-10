# Mock Desk: notes for Antigravity / any coding agent

Single-file mock-test practice app for CAT, XAT, CMAT and GATE Biotechnology.
Source of truth: `www/index.html` (one HTML file, about 740 KB, plain JS, no build step).
Repo: https://github.com/drowsysorcerer69/CAT-mock-desk (Android via Capacitor 6 + GitHub Actions, Windows via Electron).

## Rules
- Edit `www/index.html` only. Bump `<meta name="app-build" content="YYYY-MM-DD.N">` (currently 2026-11-26.85) on every change, or the in-app updater will not pick it up.
- After editing, check every `<script>` block with `node --check` (extract them first) and run the Playwright tests in `tests/` (Chromium, dummy data).
- Do not use CDN versions without an exact pinned version.
- The user writes Hinglish. Keep UI text in plain English.

## Architecture
- UI is `app.innerHTML=...` render functions; clicks go through `acts[name]` via `data-act` delegation on `#app`. Overlays outside `#app` (zoomov panel) need their own document-level listener.
- `go(view,extra)`, global state `V`, data in `store` (papers, attempts, notes). Large keys live in IndexedDB (`KV`), small settings in localStorage.
- Exam registry `EXAMS` (CAT, XAT, CMAT, GATE): areas, marking, default timing mode, AI prompt, sample paper. `EXID` is the current exam (null shows the hub). Use `PAPS()` and `ATTS()` for exam-scoped lists; use `store.papers` / `store.attempts` only for writes, sync and id lookups.
- MSQ questions are `type:'mcq'` with `multi:true`; the answer is a bitmask (`ai`, `given`). Use `bon(v,k,q)` and `mlet(mask)` for display.
- Per-question AI answers live in `attempt.qai[questionId]`; read them with `qaiAll(A,x)` (merges all attempts of the same question) and render with `qaiBlock`/`qaiByKey`.
- In-app updater stores the new HTML compressed in localStorage (`ovr.lz`). The startup guard script in `<head>` handles rollback.
- The MBA tracker is embedded as base64 in `const SRC='...'` (an iframe `srcdoc`). Re-embed with `tools/` scripts: `tracker/tracker-v6-embedded.html` is the current tracker with My Plan and college-manager add-ons.
- A transition wrapper fades content out for acts listed in the set `SW`; any act listed there must replace the DOM.

## Delivery routine (what was done after each change)
1. Edit and test. 2. Copy to `android-app/www/index.html` and `win-app/app/index.html` in the repo. 3. Rebuild the APK (GitHub Actions) or use the in-app update. 4. Publish the web copy as the Artifact.

## Pending / ideas
- Android app name is set in `capacitor.config.json` (`appName`) and `strings.xml`; the HTML rename to "Mock Desk" is done.
- Native haptics need `DownloaderPlugin.java` and `scripts/add-downloader.js` from the repo, not included here.
- Not yet verified on a real Android or Windows device.
