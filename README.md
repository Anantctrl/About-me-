# ransome_coder — Tape Portfolio

An analog cassette-deck portfolio website built for **ransome_coder** ([github.com/Anantctrl](https://github.com/Anantctrl)), inspired by the warm Japanese TC-70 paper-zine aesthetic.

## Features

- **Interactive TC-70 Cassette Deck** — tactile transport buttons (`Previous`, `Play`, `Stop`, `Next`), animated tape swap eject/drop, spinning sprocket reels, glowing LED indicator, and live 3-digit counter
- **2×2 Tilted Cassette Rack** — 4 sides with hash routing (`#home`, `#projects`, `#activity`, `#other`) and keyboard arrow navigation
- **Verified GitHub Data** — populated directly from `https://github.com/Anantctrl` (all 9 public repositories, commit highlights, language breakdowns, and profile achievements)
- **Project Detail Sheets** — native `<dialog>` modals with README summaries, highlights, language distribution bars, and direct repository links
- **Real Track Audio Engine** — smooth crossfading, seamless looping, and synthesized mechanical switch clicks via Web Audio API

## Audio Credits

- **Tape A (Home):** *Extreme Trap Racing Music | Power* by Alex-Productions — https://onsound.eu/ (CC BY 3.0, promoted by https://www.chosic.com/free-music/all/)
- **Tape B (Projects):** *Study and Relax* by Kevin MacLeod — https://incompetech.com/ (CC BY 3.0, promoted by https://www.chosic.com/free-music/all/)
- **Tape C (Activity):** *Lofi Cocktail Bar* by Alex Morgan — https://pixabay.com/music/lofi-lofi-cocktail-bar-568153/ (Pixabay Content License)
- **Tape D (Other):** *City Life* by Artificial.Music — https://soundcloud.com/artificial-music/ (CC BY 3.0, promoted by https://www.chosic.com/free-music/all/)

## Run Locally

```bash
python -m http.server 8787
```

Then open `http://127.0.0.1:8787/`.

## Deploy on GitHub Pages

1. Push this repository to GitHub (e.g. `https://github.com/Anantctrl/anantctrl-tape` or `https://github.com/Anantctrl/Anantctrl.github.io`).
2. Go to **Settings → Pages → Build and deployment**.
3. Set **Source** to **Deploy from a branch**, select **main** / **`/ (root)`**, and click **Save**.
