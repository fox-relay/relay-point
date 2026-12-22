# Relay Point

The public release hub for **Fox Relay** — independent Android ROM builds and maintenance by **fiyuu** (`kitsunee02`).

Relay Point is a static website. It reads its public release catalogue from [`data/releases.json`](./data/releases.json); the catalogue is intentionally empty until a build has been verified and is ready to publish.

## Local development

Requirements: Node.js 22 (matches the `engines` field in `package.json`).

```bash
npm install --no-audit --no-fund
npm run build
```

The production-ready static site is written to `_site/`. For a quick local preview, serve `_site/` with any static HTTP server. Do not open `index.html` directly as a `file://` URL because the browser fetches `data/releases.json` over HTTP.

## Publishing a release

Add a release object to `data/releases.json`. Keep the file as a JSON array. The website only displays published entries from this file; it does not contain a browser-side editor or store release data in `localStorage`.

Example release record (replace every example value with verified release information before publishing):

```json
{
  "id": "rom-name-android-version-device-yyyymmdd",
  "romName": "ROM name",
  "version": "Build version",
  "codename": "device-codename",
  "deviceLabel": "Device name",
  "androidVersion": "Android 14",
  "variant": "Vanilla",
  "buildDate": "2026-12-08",
  "summary": "A concise summary of this build.",
  "description": "Release description and compatibility notes.",
  "changelog": ["First verified change", "Second verified change"],
  "notes": "Installation instructions and important warnings.",
  "filename": "rom-device-build.zip",
  "size": 1234567890,
  "downloads": [
    { "name": "Telegram", "url": "https://t.me/example/123" },
    { "name": "SourceForge", "url": "https://sourceforge.net/projects/example/files/rom.zip/download" },
    { "name": "Gofile", "url": "https://gofile.io/d/example" }
  ],
  "md5": "replace-with-the-actual-md5",
  "sha256": "replace-with-the-actual-sha256"
}
```

`id`, `romName` and `codename` are required for a release card. The other fields populate the release details and can be expanded as the OTA metadata contract is implemented. Never publish placeholder URLs, invented changelogs, or hashes that have not been calculated from the actual package.

**Download mirrors.** Use the `downloads` array to publish as many mirrors as you need. Each entry accepts a `url` and an optional `name`. When `name` is omitted, the site recognizes common hosts such as Telegram, SourceForge, Gofile, GitHub, Google Drive and MediaFire. It fetches the provider's favicon automatically; if the site does not expose one, a generic link icon is shown. For older release records, the single `downloadUrl` field remains supported as a fallback. Only HTTPS URLs are displayed.

### ROMs, modules and apps

Besides ROM builds, the catalogue can list **modules** and **apps**. Two optional fields control this:

| Field | Values | Default | Meaning |
| --- | --- | --- | --- |
| `type` | `"rom"`, `"module"`, `"app"` | `"rom"` | What the entry is. Modules and apps show a type badge, and "ROMs / Modules / Apps" filter buttons appear once more than one type is published. |
| `updateMode` | `"updatable"`, `"forget"` | `"updatable"` | What happens to older releases of the same project once a newer one is published (see below). |

For modules and apps, use `name` instead of `romName` (either works), and `codename` is optional because they are often not tied to one device. `androidVersion` and `variant` are optional too.

**Updating an entry.** Releases that belong together form a *series*. By default a series is the same `type` + name + `codename` + `androidVersion` + `variant`. To group entries differently (for example a module that spans several Android versions), give them the same `series` string. To publish an update, **add a new object** with a newer `buildDate` and leave the old one in the file. The site shows only the newest one as the card, and what happens to the rest depends on `updateMode` of the newest entry:

- `"updatable"` — older releases are hidden from the main page and listed under **Earlier Versions** in the newest build's popup, newest first. Each one opens with its own description, changelog, notes and download mirrors.
- `"forget"` — older releases are hidden completely. Use this when old builds should no longer be offered (for example a hotfix that replaces a broken build).

This works the same way for ROMs, modules and apps. Example module entry:

```json
{
  "id": "my-module-1-2-0",
  "type": "module",
  "updateMode": "updatable",
  "name": "Module name",
  "version": "1.2.0",
  "buildDate": "2026-12-08",
  "description": "What the module does.",
  "downloadUrl": "https://downloads.example.org/my-module-1.2.0.zip"
}
```

## Deploy with Vercel

This repository is configured for Vercel in [`vercel.json`](./vercel.json). Vercel installs the Node dependencies, runs `npm run build`, and serves the generated `_site/` directory.

1. Push this repository to GitHub: `https://github.com/fox-relay/relay-point`.
2. In Vercel, choose **Add New → Project** and import `fox-relay/relay-point`.
3. Keep the detected settings (or use these values):
   - Framework Preset: **Other**
   - Install Command: `npm install --no-audit --no-fund`
   - Build Command: `npm run build`
   - Output Directory: `_site`
   - Root Directory: `./`
4. Deploy. Future pushes to `main` will trigger deployments automatically.

No environment variables are required for the current static site. The release catalogue is public and lives in `data/releases.json`.

## Project links

- Organization: https://github.com/fox-relay
- Website source: https://github.com/fox-relay/relay-point
- Maintainer: https://github.com/kitsunee02
