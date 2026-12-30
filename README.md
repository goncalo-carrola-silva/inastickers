# Inastickers

A personal, non-commercial football sticker album that installs on a phone (PWA). All artwork in this repository is original.

- `index.html`: page, styles and background scene
- `app.js`: game rules, sticker art and screens
- `dados.js`: teams, players and ratings. Do not reorder: a sticker's position identifies it in saved collections
- `sw.js`, `pwa.js`, `manifest.webmanifest`: offline use and installation

Collections and imported pictures stay on each device and are never uploaded here.

To run it locally: `python3 -m http.server`, then open `http://localhost:8000`.
