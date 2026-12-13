# Neon Games

Static website for **Neon Games** — open-source fan remakes of 80s classics.
Live: https://hubby72.github.io/Neon-Games/

- Pure HTML/CSS/vanilla JS, no build step. Served by GitHub Pages from the repo root (branch `main`, folder `/`).
- Always use **relative paths** (the site lives under `/Neon-Games/`).
- Games: **Neon Irata** (v1.0) and **Neon Asteroids** (v1.0), one page per game, one GitHub Release per game (`neon-irata-v1.0`, `neon-asteroids-v1.0`).
- New game: copy `neon-irata/` to `<game>/`, add a card in `index.html`, add DE strings in `assets/js/i18n.js`.

## Wiring up later
- **giscus comments:** enable Discussions, create category "Neon Irata", get IDs at https://giscus.app and fill `data-repo-id` / `data-category-id` in `neon-irata/index.html`.
- **No-login form:** paste a Web3Forms access key into `<input name="access_key">` in `neon-irata/index.html`. Without a key, the form opens a pre-filled GitHub issue.
- **Labels:** create labels `neon-irata`, `neon-asteroids`, `feedback`, `bug` in the repo so the issue templates can apply them.

Code: MIT License (see LICENSE). Non-commercial fan project, not affiliated with the original rights holders.
