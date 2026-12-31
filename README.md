# TaiwanLex Acceptance Desk — zh-TW QA

Audit Taiwan Traditional Chinese (zh-TW) manuscripts inside your vault: flag mainland terms with Taiwan replacements and English notes, apply one-click Taiwan fixes, check a Taiwan-readiness score, and look up 40 built-in idiom English glosses. Fully offline, no account or API key.

![TaiwanLex Acceptance Desk](images/cover.png)

## Features
- Sidebar view: paste copy or load the active note, Audit, Apply Taiwan fixes, Copy fixed text
- Commands: audit active note, apply fixes to active note, idiom lookup
- 40 original mainland-term rules (e.g. 軟件→軟體, 視頻→影片, 地鐵→捷運) with English explanations
- Ambiguous replacements are left untouched for human review

## Installation

### From the Obsidian Community Plugins directory
1. Open **Settings → Community plugins** and turn off **Restricted mode** if it is on.
2. Click **Browse**, search for this plugin by name, then click **Install** and **Enable**.

### Manual installation
1. Download `main.js`, `manifest.json`, and `styles.css` from the latest GitHub Release of this repository.
2. Create the folder `<your-vault>/.obsidian/plugins/taiwanlex-acceptance-desk/` and put the three files in it.
3. Restart Obsidian (or reload plugins), then enable the plugin under **Settings → Community plugins**.

### Build from source
```bash
npm install
npm run build   # bundles src/main.ts to main.js with esbuild
npm test        # engine tests (obsidian module stubbed)
```
Release assets are built and attested by GitHub Actions (`.github/workflows/release.yml`) using GitHub artifact attestations, so you can verify provenance with `gh attestation verify`.

## Usage

1. Click the **spell-check ribbon icon**, or run the command **TaiwanLex Acceptance Desk: Open TaiwanLex Acceptance Desk**, to open the sidebar.
2. Paste zh-TW copy into the text area, or click **Load active note** to load the current note.
3. Click **Audit** to see the Taiwan-readiness score, each flagged mainland term with its Taiwan replacement and an English note, and any built-in idiom glosses found in the text.
4. Click **Apply Taiwan fixes** to replace unambiguous terms in the text area, then **Copy fixed text** to copy the result. Ambiguous replacements (shown with a slash) are never applied automatically — review them yourself.
5. Commands (Command Palette): **Audit active note for mainland terms**, **Apply Taiwan fixes to active note** (edits the note in place — check the result afterwards), and **Idiom lookup** for the 40 built-in English idiom glosses.

Example: auditing `這個軟件的視頻質量很好，地鐵也方便。` flags 軟件→軟體， 視頻→影片， 質量→品質， 地鐵→捷運.

## Privacy
Fully offline. The plugin makes no network requests, needs no account or API key, and stores no data outside your vault. Text you audit never leaves your device. The clipboard is only written when you click **Copy fixed text**; the plugin never reads the clipboard.

## Limits
Pre-screen QA aid only; human final acceptance required. This free plugin bundles only the original 40-rule / 40-gloss layer — no dictionary full text. The full TaiwanLex Acceptance Desk (complete dictionary layer, CSV glossary, hosted API) is US$499/month, Publisher/School US$999/month, Launch/Eval US$1,999/month, with a 14-day paid pilot credited to month one and no auto-renew: https://danielverse87.gumroad.com/l/taiwanlex-acceptance-desk

No endorsement by any authority is claimed. Support: danielenglish19960118@gmail.com
