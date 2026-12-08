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
  "downloadUrl": "https://downloads.example.org/rom-device-build.zip",
  "md5": "replace-with-the-actual-md5",
  "sha256": "replace-with-the-actual-sha256"
}
```

`id`, `romName` and `codename` are required for a release card. The other fields populate the release details and can be expanded as the OTA metadata contract is implemented. Never publish placeholder URLs, invented changelogs, or hashes that have not been calculated from the actual package.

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
