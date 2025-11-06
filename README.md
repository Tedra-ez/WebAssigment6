# Travel Guide & Recommendations — Assignment 6 Template

Multi‑page travel blog/web app demonstrating **arrays, loops, conditionals, DOM manipulation, events, functions**, and optional **LocalStorage + API**.

## Pages
- **index.html (Home)** — Destinations grid with search (keyup), region & sort filters (change), reset (click), modal view, favorites (LocalStorage), theme toggle.
- **itineraries.html** — 3‑day itinerary generator (arrays + loops + conditionals), save/load plans via LocalStorage, optional **Open‑Meteo** weather fetch using `fetch()`.
- **tips.html** — Travel tips list + form validation (required fields), user‑submitted tips saved in LocalStorage, favorites section.

## JavaScript Highlights
- Arrays: `DESTS[]` of destinations; activities bank per style.
- Loops: rendering cards, building itineraries.
- Conditionals: style selection, filters, sorting switches, form validation.
- ≥3 Event Listeners: keyup, change, click, submit.
- DOM Manipulation: create/append cards, modal content, lists, itinerary days.
- Functions: `renderDestinations`, `filterAndRender`, `openModal`, `addToFavorites`, `genPlan`, `renderPlan`, etc.
- Advanced: `localStorage` for theme, favorites, saved plans, and user tips. `fetch()` API example for weather (Open‑Meteo).

## Responsiveness
Bootstrap 5 + small custom CSS.

## Teamwork
Footer lists team members on every page:
> Yskak Zhanibek 

## Run
Open `index.html` in a modern browser.

## Defense Tips
- Add another event listener (e.g., region auto‑filter on change) live.
- Show LocalStorage persistence by saving favorites and plans, then reloading.
- Trigger weather fetch and explain error handling fallback.
- Explain arrays → DOM rendering and validation logic.
