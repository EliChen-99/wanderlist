# Wanderlist — Travel Planner

A static, installable, offline-first travel notebook. This repository contains **app source only**. Do not commit personal itineraries, exported JSON backups, PDF tickets, API keys, or account credentials here.

## Use
- Install on iPhone: open the published Pages URL in Safari, tap Share → Add to Home Screen, and open the installed app.
- Under Settings, select Prepare offline while connected. Test airplane mode.
- To transfer an existing Wanderlist workspace, export its JSON from Settings → Export backup. In the standalone app select Settings → Import backup and choose the file. Files are read locally; no server receives them.
- Make regular JSON backups. Local browser storage may be cleared by the browser or operating system. Different devices and the original synced app do not automatically sync.
- Create trips, edit days and events, save places, add them to plans, review social-post drafts, and export an itinerary.
- Swipe the date cards to browse days; tap a day or swipe across its itinerary to switch. Use Quick add to enter a place or address and time, reuse saved place details or review a new draft, and insert it into the selected day. New addresses require manual verification in Amap; the static app does not geocode automatically.
- Amap: search places, open map markers, and route between saved coordinates. The external Amap app or website provides live results. The offline schematic is not a geographic navigation map. Use GCJ-02 for Amap coordinates.
- Paste social post share text/captions to extract draft names and addresses. Verify manually. Link-only posts cannot be scraped by this static application.

## Deploy
This application has no build dependencies. In a GitHub repository, go to Settings → Pages → Build and deployment; choose Deploy from a branch, main, /(root), and Save. GitHub Pages serves the repository's root containing index.html, manifest.webmanifest and sw.js. Paths are relative so project Pages works. The public source is safe to publish: it has no personal trip data, credentials or backend. The former hosted, synced app remains separate.

To test locally, run python -m http.server 8000 in this folder and access http://localhost:8000/ in a browser. A secure origin (HTTPS or localhost) is required for service workers.

When updating the application, change the VERSION string in sw.js so installed clients receive the new cached shell.

## Privacy
No analytics, accounts, server-side trip storage, or automatic uploads. Trip data is stored locally in browser storage. Map and original-post links are explicitly opened by users and send the selected search or destination to the relevant service. Do not publish backup files on a public repository.
