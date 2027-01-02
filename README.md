# Inastickers

A personal, non-commercial football sticker album that installs on a phone (PWA). All readable artwork in this repository is original.

- `index.html`: page, styles and background scene
- `app.js`: game rules, sticker art and screens
- `dados.js`: teams, players and ratings (ratings set each sticker's rarity and decide matches; they are only shown in My Team and Match). Do not reorder: a sticker's position identifies it in saved collections
- `taticas.js`: each team's formation and real starting eleven. Pitch positions from [InazumaEleven_API](https://github.com/Zpidero/InazumaEleven_API), team formations and lineups from the [Inazuma Eleven Wiki](https://inazuma-eleven.fandom.com) (CC BY-SA)
- `superstars.js`: the 96 Superstars (six pages of 16) and what each one needs. They never come in packs: the player hands in spares of each of that player's stickers (2 each with more than 3 stickers, 3 each with 2 or 3, 5 with only one; other names of the same player count, like Xene and Hunter for Xavier), wins with any of them on 5 different days per sticker and, for some, owns other Superstars. Do not renumber: ids are saved in collections (`S.sp`, `S.sv`)
- `temas.js`: one theme per team page: crest colours, scenery, building, weather and pitch. All drawings are original SVG; colours and settings follow the crests and home grounds described in the [Inazuma Eleven Wiki](https://inazuma-eleven.fandom.com)
- `nuvem.js`: Firebase sign-in and storage, bundled from `fonte/nuvem.js` with `npx esbuild fonte/nuvem.js --bundle --minify --format=iife --outfile=nuvem.js` (needs `npm i firebase`). Optional Google sign-in keeps one copy of the progress per account in Firestore, at `progresso/{uid}`
- `fonte/firestore.rules`: Firestore security rules. Paste them in the Firebase console (Firestore Database, Rules) whenever they change
- Friends connect through invite codes that last 7 days. They see each other's name, avatar, progress and the spares each one puts on the market (`perfis/{uid}`). Trades live in `trocas/{uidA_uidB}`, one offer at a time and the same number of stickers on each side: the other friend accepts, declines or makes a counter-offer
- `fotos/`: album pictures, encrypted (AES-GCM, key derived from a password with PBKDF2). Each device asks for the password once
- `sw.js`, `pwa.js`, `manifest.webmanifest`: offline use and installation

My Team keeps up to 10 squads (11 starters, 5 substitutes, one tactic each) made of glued stickers only; they are saved with the collection and its backup code.

Rewards live in `S.g`, saved with the collection: three packs a day (up to 20 saved), a generation pack for each new level, completed page and seventh day in a row, three weekly challenges (completed by finishing a match with a team that meets them) and 47 medals. Matches are simulated in the browser against the team of the day, which depends only on the date.

Collections and pictures imported on a device stay on each device and are never uploaded here.

To run it locally: `python3 -m http.server`, then open `http://localhost:8000`.

When publishing, bump the version in both `sw.js` (`CACHE`) and the `?v=` of the scripts in `index.html`, so a device never mixes old and new files.

Matches keep per-player numbers in `J.st` (goals, assists, chances, shots, passes, duels, interceptions, saves, fouls) and team totals in `J.tm`. `partes()` lists what each one adds to the 1 to 10 rating, tuned so every position shines about as often and `mvp()` picks the man of the match from both teams. Totals for medals live in `S.g.c`, `S.g.mv` and `S.g.pf`.
