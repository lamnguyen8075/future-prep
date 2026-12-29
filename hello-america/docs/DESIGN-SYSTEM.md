# Design system — Hello America!

## Principles
A warm watercolor travel-storybook, adult-friendly rather than a childish school game. The recurring companion Mây is a brown otter wearing a teal scarf and yellow travel bag. The art depicts places, activities and choices; the interface remains real selectable text and controls. All views share a cream paper background, forest-green navigation, readable dark text, illustrated iconography and rounded cards.

## Foundation

Defined as CSS custom properties in `src/styles.css`.

| Token | Value | Use |
|---|---|---|
| forest | #18483e | Navigation and brand |
| deep | #103c34 | Active text and primary actions |
| leaf | #2b745e | Interactive accents |
| cream | #faf5eb | App background |
| paper | #fffaf2 | Cards |
| ink | #203b37 | Main text |
| muted | #60736a | Secondary text |
| line | #d7d0c1 | Borders |
| sage | #e4efd6 | Positive, progress, living |
| honey | #fff0c7 | Careers/finance, warm accents |
| sky | #d8eff8 | Learning and information |
| lilac | #eee2f6 | Reflection/goals |
| peach | #fbe5d4 | Everyday or sunrise |
| rose | #f7e1e3 | Friendly secondary topic accents |
| radius | 19px | Large cards |
| sidebar | 247px | Desktop width |
| header | 74px | Desktop header |

Use system font fallbacks with Vietnamese glyph support. Headings use heavier weights. Avoid decorative text baked into new graphics. Keep one title per screen and short action labels.

## Shared components
- App shell: fixed-height sticky sidebar, sticky search and profile, main scrolling document.
- Buttons: primary forest, secondary paper, ghost, sky source action. Single focus ring.
- Cards: cream fill, subtle outline and soft shadow. Responsive 2–4 column grid.
- Artwork: semantic image path helpers; transparent illustrated icons; rectangular scenes.
- Topic tiles: visual, title and descriptive subtitle.
- Postcards: artwork separated from HTML city/state labels. Selected state has a green outline.
- Companion card: interchangeable Mây pose and simple contextual next action.
- Reader: heading, English keyword, original art, structured topic rows, verification note.
- Discovery moment: separate illustration and optional question. Choices use art + real HTML text. Private/share/skip are explicit; no implicit sharing.
- Progress: no leaderboard and no score. Goals are individually selectable.
- Mentor: sample metrics, bars, voluntary answers and discussion prompts.
- Asset gallery: filter, preview and individual download.

## Layouts

Desktop (1250px+): full sidebar and main content. Home uses an adventure-town landscape and companion rail. Explorer uses two main panels; reader uses core article and question rail. Mentor uses the same shell and modular cards.

Tablet: stack explorer and reader when two columns become too narrow. Mobile: sidebar becomes a toggleable drawer and the search remains visible. Grid reduces column count; interactive state labels remain real text. Focus styles, reduced motion preference, image alt text and voluntary choice accessibility are included.

## Content expansion

The template intentionally keeps city details unpopulated. Add reviewed datasets under a structured content layer rather than embedding facts into illustrations. Every published local record should include geography scope, source URL, retrieval date, units, caveats and its editorial status. The design should render the same component across every city without changing the layout. Use `catalog.js` as the starting point for chapters and topics. Build persistence, roles, data-sharing consent and content verification separately.
