# MyHealth App: summary and handover (v6.15, 21-12-2026)

Read this first in any new chat. No medical data, phone numbers or keys belong in this file.

## What it is
A family health record app. Website on GitHub Pages: https://haseebmeerza.github.io/myhealthapp/
The Android APK loads that website, so web updates need no new APK. By Haseeb Mirza.

## Screens
- Bottom bar: Record, Search, **Home** (centre), Drs, Due Test. SOS button in the header.
- Home: SOS strip, latest vitals, add record (scan/upload/sync), diagnosis summary.
- Record: Summary (all reports), Analysis, Departments.
- Search: any test, medicine or report name, date-wise.
- Drs: doctor list, AI doctor search; Normal ranges and research page.
- Due Test: follow-up tests that are due.
- SOS card: medical card, contacts and QR.
- Reports open with a full-screen Enlarge view.

## Data
- Google Sheet and Drive through a Google Apps Script web app (actions: ping, list, add, upd, del, file, card).
  The script's code is **not in this repo**; it lives in the Google account.
- Google Gemini (free key) reads and sorts uploads.

## Files
- `index.html`, `css/`, `sw.js`, `manifest.json`, icons
- `js/app-01..07.js`: core. `app-07.js` holds `APPV`, `APPD` and the list of later layers.
- `js/app-08..17.js`: feature layers, loaded in order; later ones override earlier ones.
- `.github/workflows/pages.yml` publishes the site; `build-apk.yml` builds the APK from `apk/`.

## Rules for changes
1. Pull the latest repo first; other chats also push.
2. Claude pushes the changes itself so they go live; verify pushed files match.
3. Bump `APPV` and `APPD` on every change, plus the `?v=` number in the layer loader.
4. New layer: add it to the list in `app-07.js`. Push only changed files.
5. Workflow `.yml` files cannot be pushed by the connector; the owner uploads them.
6. Use the date printed on a report, never the upload date.
7. Only the app's own patient's records go in. Never reword the diagnosis name.
8. Free solutions only. Flat, small, aligned buttons; green theme; compact screens; dates dd-mm-yyyy.
9. Test on a phone-size screen: navigation, phone back button, no script errors.

## Open checks
- v6.15: try PDF enlarge and pinch zoom on a real phone.
