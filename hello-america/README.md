# Mít du ký — illustrated web app starter

A Vietnamese-first, desktop-oriented web app design system and runnable prototype for a family planning its move to the United States. The four concept screens share one design system while remaining separate views. All artwork is supplied locally, with no network-dependent images, CDNs, secret keys, or build dependencies.

## Quick start

Requirements: Node.js 18+ and npm. (Tested using Node.js 24.24.0.) No `npm install` is needed.

```bash
cd hello-america
npm run dev
```

Open **http://localhost:3000**. Press Ctrl+C to stop.

Use a different port on Mac/Linux: `PORT=4000 npm run dev`. On PowerShell: `$env:PORT=4000; npm run dev`.

```bash
npm test          # assets, manifest, routes, HTTP and simulated UI interactions
npm run build     # static deployment output in dist/
```

Deploy the contents of `dist/` to a static host at its root URL. The repository uses plain ES modules, CSS and a tiny Node HTTP server intentionally: there are no framework or package installation dependencies. All URLs assume the site is served at a root path, not a nested subdirectory.

## Screens

- **Home** — illustrated journey start, a four-step roadmap, and the interactive SVG map of 50 states and DC. The nine researched states and 30 cities open city-local pages. The left panel stays hidden until a city is selected.
- **Explore America** — the same interactive map. Four Texas cities have individual artwork; the other locations deliberately reuse their state's illustration and are labeled as such.
- **City profile & comparison** — ACS 2024 and NOAA climate facts, geography notes, and official source links.
- **Career, education, everyday living, English and finance** — topic articles summarized from U.S. government pages, with source URLs.
- **Topic reader** — sourced article, optional manufacturing question, keep private, share or skip. No correctness score.
- **Backpack & future garden** — save resources and cities, complete personal goals and review progress in the current session.
- **Admin analytics** — admin sign-in keeps the family tabs and adds Phân tích. The analytics tab lists members; opening a member shows usage, each login session (login time, IP, location, screen time), then that member’s questions and answers.
- **Journey questions** — MiniMax, as Mít, asks one short question from the viewed page after a few stops, and only when the family pauses. `#quiz` lists saved questions and answers.
- **Graphics library** — click “Thư viện đồ họa” in the sidebar to preview, filter and download individual assets.

This is a **frontend starter, not a production immigration-information platform**. City and topic copy is summarized from official sources retrieved on 2026-12-26 and still needs local review before real-world use. The homepage map uses Natural Earth Admin 1 boundaries via the QGIS world map; city markers are approximate representative points, not address-level geocodes. See `src/map/SOURCES.md`. The app has no authenticated accounts, database, API key integration, real telemetry, production progress persistence, external iframe viewing, or live quiz generation. Shared/private responses exist only in the current browser session's in-memory state; refreshing resets them. A future backend must enforce permission and consent, especially for teenagers. External providers can prevent iframe embedding; the future resource viewer should support a normal link fallback.

## Repository map

```
hello-america/
  index.html
  package.json
  src/
    app.js              Router, pages and local demo interactions
    components.js       Shared buttons, cards, artwork, progress, mascot, layout
    styles.css          Design tokens, component styling, responsive behavior
    catalog.js          Editable topic and location catalog
    ui-kit/             Illustrated journey components, scoped CSS, and kit artwork
    assets.js           Stable artwork path mappings
    map/                Interactive SVG map, geometry, and Natural Earth source notes
  public/assets/
    brand/              Mít du ký wordmark (otter, map, compass)
    characters/         Mít transparent pose exports and reference crops
    icons/              Navigation, jobs, goals, quiz, mentor graphics
    scenes/             Landscape and full-width artwork, map illustration
    buildings/          Individual town landmark scene cutouts
    states/             Six state postcards
    cities/             Four Texas city postcards
    decorations/        Sidebar and mountains from reference screens
    atlases/            Clean generated source sprite sheets
    originals/          Four high-resolution concept screens
    manifest.json       Complete machine-readable asset catalog
    manifest.csv        Complete spreadsheet-friendly asset catalog
  docs/
    DESIGN-SYSTEM.md
    ASSETS.md
  scripts/
    server.mjs
    build.mjs
    app.test.mjs
    manifest.mjs
    slice-atlases.sh
    export-reference-crops.sh
```

## Use assets elsewhere

Everything in `public/assets/` can be copied to another frontend project. Use the PNGs individually instead of a screenshot background. Use `manifest.json` for indexed asset discovery. The source PNG atlases are retained to make further splitting possible. Some exact reference crops have colored or paper backgrounds; clean transparent character/icon exports are provided separately. The new art was generated to follow the existing reference design, not extracted from unavailable original layered artwork. It may differ in details. The original flattened concepts are included for visual comparison.

No external stock images were used. All graphics in this pack derive from the four project concept screens or new original generated artwork in the same visual direction.

## Verify

The included automated tests were passed at packaging time. These validate catalog counts, PNG signatures and dimensions, paths, HTTP endpoints, and simulated click flows including state selection, city comparison, question sharing, mentor display, asset filtering and goal completion. A live browser visual regression was not run in this environment, so review the UI in your local browser before production.
