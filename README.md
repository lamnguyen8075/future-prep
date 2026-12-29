# Journey — Hello America!

Progress tracker for the Vietnamese-first family guide prototype. Update the status column as each screen or content item moves forward.

## Run locally

```bash
cd hello-america
npm install
npm run dev
```

Open **http://127.0.0.1:3000**. `npm install` adds the MongoDB driver. `npm run dev` watches `src/`, `index.html`, and assets, then reloads the open browser tab after each save.

Local prototype accounts:

- Admin: `admin@helloamerica.local` / `hello-america`
- Sample family: `family@helloamerica.local` / `hello-america`
- Family: `tien@helloamerica.com` / `Bubu09!`
- Family: `tuanle@helloamerica.com` / `Lanle`
- Family: `lanle@helloamerica.com` / `Tuanle`
- Family: `tuan@helloamerica.com` / `Tuanle`

Families can also create an account on `#login`. Admin sign-in uses the same family tabs, plus `#monitor` to list members and open each member’s usage and quiz answers. Copy `hello-america/.env.example` to `hello-america/.env` for `MINIMAX_API_KEY`, `MONGODB_URI`, and `MONGODB_DB`; the MiniMax key and Mongo URI stay on the server.

```bash
npm test
npm run build
```

## Status key

| Status | Meaning |
|---|---|
| Done | Prototype screen or asset is in place and usable |
| Partial | UI exists, but content, art, or behavior is incomplete |
| Placeholder | Layout only; facts or articles are not filled in |
| Not started | Not in the current prototype |

## Screens

| Screen | Route | Status | Notes |
|---|---|---|---|
| Home | `#home` | Done | Illustrated journey start, roadmap, and the interactive US map without a city search box; state and city thumbnails use iconic Wikimedia Commons photos; `#states` opens the same page |
| City profile | `#city:ST:City` | Partial | Iconic city photo, ACS 2024 rent, home value, and income shown once; one card with a display-only step track, stage logos, and order 1 to 5; sticky Quay lại bar; city pages keep the catalog state, so San Jose stays California |
| City comparison | `#compare` | Done | Removed; families open a city directly from the map |
| Career | `#section:ST:City:career` | Partial | Three colored groups, Easy, Medium, and Hard, each with a vertical scroller of about 20 public Indeed, LinkedIn, and Craigslist posts per city |
| Education | `#section:ST:City:education` | Partial | School counts plus a short example list; search still finds a named school |
| Everyday living | `#section:ST:City:living` | Partial | Full-width page with weather in °C, USDA food total, Vietnamese family meal costs, a few grocery examples, commute boxes, four health starting points, and a scrollable list of 2-bedroom rentals |
| City housing | `#housing:ST:City` | Partial | At least 10 two-bedroom listings under $2,000 in a scroller when that many public posts exist, two local aid names, CrimeGrade, and Quay lại cuộc sống |
| Used cars | `#cars:ST:City` | Partial | Same Craigslist car posts as the living commute box, with price and location, and Quay lại cuộc sống |
| English | `#section:ST:City:english` | Partial | Online programs families can start now, plus a short local list for after arrival |
| Chi phí sinh hoạt | `#section:ST:City:finance` | Partial | Family-of-4 first-time, monthly, and yearly totals at the top, with jump links, expandable line items, and USDA food amounts for each person |
| School detail | `#school:ST:City:level:id` | Partial | Short school facts, two aid programs, and Quay lại danh sách trường |
| Manufacturing reader | `#resource` | Partial | BLS-sourced article, optional question, private/share/skip |
| Backpack | `#backpack` | Done | Removed; the app no longer asks families to save cities, schools, or articles |
| Knowledge garden | `#journey` | Partial | Garden, timeline, and page count for the journey; progress stays for the browser session |
| Admin analytics | `#monitor` | Partial | Admin-only member list; click a member to see usage charts, then that member’s questions and answers |
| Sign in | `#login` | Done | Family and admin accounts; session cookie; profile button opens the account |
| Journey questions | `#quiz` | Partial | Log of saved questions and answers; Mây asks a short question only at a pause after a few pages |
| Graphics library | `#assets` | Done | Filter, preview, and download local assets |

## Topic content

Each topic article is a Vietnamese summary of official pages, with source URLs and retrieval date 2026-12-26. School names come from NCES CCD 2024–25 and IPEDS 2024. Career pages list public Indeed, LinkedIn, Craigslist, and government job posts in three groups, Easy, Medium, and Hard, with posted pay or a labeled BLS May 2025 estimate, plus the job description. Job openings are not invented.

### Career

| Item | Status | Notes |
|---|---|---|
| Tin tuyển dụng theo thành phố | Partial | 30 actual cities; Easy, Medium, and Hard groups in green, gold, and peach, each with a scroller and about 20 posts per city, with salary, description, and original post link |
| Công việc trong nhà máy | Partial | BLS OOH assemblers; median $45,450 in May 2025 |
| Hãng gà / chế biến thực phẩm | Partial | CareerOneStop/BLS OEWS, BLS food processing, OSHA poultry |
| Kho vận và giao hàng | Partial | BLS hand laborers; median $38,220 in May 2025 |
| Siêu thị và bán lẻ | Partial | BLS retail sales and cashiers |
| Việc làm tại trường học | Partial | BLS teacher assistants and janitors |

### Education

| Item | Status | Notes |
|---|---|---|
| High school | Partial | Short city examples from CCD; school pages show district contacts |
| Community college | Partial | A few IPEDS/Scorecard campuses, plus FAFSA and Pell as the first aid names |
| University | Partial | IPEDS/Scorecard campuses, FAFSA deadline 30 Jun 2027, state aid |
| Học nghề | Partial | CCD career schools and IPEDS less-than-2-year or private career colleges |

### Everyday living

| Item | Status | Notes |
|---|---|---|
| Nhà ở | Partial | ACS rent and home value, statewide EIA electric bill, a few PHA names, a scrollable list of at least 10 listings with at least 2 bedrooms under $2,000 when public posts exist, and a CrimeGrade letter |
| Đi chợ | Partial | USDA Moderate-Cost plan $1,468.60 for 2 adults and 2 teens, a Vietnamese family meal estimate with dinner, weekly, monthly, and annual costs, plus four grocery examples with logos or a cart fallback |
| Di chuyển | Partial | Public, stacked new-car and used-car estimates for loan payment, fuel, and insurance with monthly and annual totals, plus scrolling car posts |
| Thời tiết | Partial | NWS current temperature plus NOAA spring, summer, autumn, and winter averages in four season columns; Celsius uses a decimal point such as 20.2°C |
| Y tế và bảo hiểm | Partial | Four starting names only: Marketplace, state Medicaid, Medicare, and community health centers |

### English

| Item | Status | Notes |
|---|---|---|
| Học trực tuyến | Partial | USA Learns, USAGov, and National Literacy Directory, so families can start before arrival |
| Học tại chỗ | Partial | Two community college or adult-school ESL examples per city |
| Thư viện và trung tâm cộng đồng | Partial | Two public library or community-center English examples by city |

### Chi phí sinh hoạt

| Item | Status | Notes |
|---|---|---|
| Hộ 4 người | Partial | Totals for first-time, monthly, and yearly costs sit at the top; monthly food $1,468.60 expands into USDA amounts for 2 adults and 2 teens |

## Places

Every profile now shows ACS 2024 5-year rent, home value, and income. ACS 2021–2025 5-year estimates are scheduled for 21 Jan 2027. Artwork status is separate from fact-checking.

Geography is labeled on each profile: ACS place for single cities, metro/CSA for hyphenated names, Gwinnett County for Atlanta–Gwinnett, and two places listed separately for Westminster–Garden Grove.

| State | Status | Cities | City art |
|---|---|---|---|
| Texas | Partial | Houston, Dallas–Fort Worth, Austin, San Antonio | Iconic city photos; facts sourced |
| North Carolina | Partial | Charlotte, Greensboro–High Point, Raleigh–Durham, Winston-Salem | Iconic city photos; facts sourced |
| South Carolina | Partial | Greenville–Spartanburg, Rock Hill, Columbia, Charleston | Iconic city photos; facts sourced |
| Georgia | Partial | Atlanta–Gwinnett County, Gainesville, Savannah | Iconic city photos; facts sourced |
| California | Partial | Westminster–Garden Grove, San Jose, Sacramento, Fresno | Iconic city photos; facts sourced |
| Tennessee | Partial | Nashville, Chattanooga, Memphis | Iconic city photos; facts sourced |

## Design and UI

| Item | Status | Notes |
|---|---|---|
| Local UI server | Done | `npm run dev` on port 3000 |
| Shared design system | Done | Tokens, cards, buttons, sidebar, search |
| Local artwork pack | Done | 114 PNGs in `hello-america/public/assets/` and `hello-america-graphics/` |
| Vietnamese diacritics | Done | Headings and buttons use weight 700 so dấu stay in one font |
| Font-size overflow check | Done | One Be Vietnam Pro scale across screens; crawled job, car, rental, and school names use the same listing style |
| Desktop and mobile layout | Partial | Sidebar becomes a drawer under 780px; visual review still needed |
| Nunito webfont | Not started | CSS asks for Nunito, then falls back to Avenir Next / system fonts |

## Product gaps

| Item | Status | Notes |
|---|---|---|
| Fact-checked local information | Partial | City facts from Census ACS 2024 and NOAA; schools from NCES; housing aid from HUD PHAs; listings from Zillow/Redfin; safety from CrimeGrade; Life snapshots from NWS, OSM, USDA, AAA, EIA, and transit agencies |
| Map geometry | Done | Natural Earth Admin 1 via QGIS `world_map.gpkg`; see https://www.naturalearthdata.com/about/terms-of-use/ and `hello-america/src/map/SOURCES.md`; city markers are approximate |
| Source URL and retrieval date | Partial | City and article pages list official links and 2026-12-26 |
| Accounts and consent | Partial | Family and admin sign-in; optional analytics consent; tracking stays off until the signed-in family agrees |
| Persistence | Partial | MongoDB keeps users, sessions, profiles with metrics, analytics events, and quiz questions/answers; journey knowledge still stays in the browser session |
| Admin analytics | Partial | `#monitor` lists family members, then shows that member’s consented usage and saved quiz questions and answers |
| MiniMax | Partial | Server loads `MINIMAX_API_KEY` from `.env`; `/api/ai/status` reports only whether the key is configured; Mây asks from the viewed page at a calm pause, and `#quiz` keeps the answer log |
| External resource viewer | Not started | Needs a normal-link fallback if a site blocks iframes |

## How to update this file

1. Change the status for the screen, topic, or place you just worked on.
2. Add a one-line note with what changed.
3. Move an item to **Done** only after the UI, content, and source note are all in place.

## Log

| Date | Item | Change |
|---|---|---|
| 2026-12-26 | Local UI | Started the prototype at http://127.0.0.1:3000 |
| 2026-12-26 | Font size | Checked career cards and nearby screens for overflow |
| 2026-12-26 | Vietnamese dấu | Fixed mixed-font marks by using weight 700 instead of 750/800 |
| 2026-12-26 | Official content | Filled 22 city profiles and 22 topic articles from Census, NOAA, BLS, and other government pages, with source links |
| 2026-12-26 | City-first map | Homepage is the US map; city pages list local schools, aid programs, and student-work sources |
| 2026-12-26 | Side panel | Left navigation appears only after a city is selected |
| 2026-12-26 | Interactive map | Replaced the illustrated PNG map with the SVG map of 50 states and DC |
| 2026-12-26 | City housing | Added city-level rental assistance, 2BR listings under $2,000, and official 2024 safety for each catalog place |
| 2026-12-26 | Everyday living | Put weather, grocery, commute, health, and housing on the Life page; CrimeGrade replaced FBI safety; listings and Craigslist cars now show thumbnails |
| 2026-12-26 | City jobs | Career page lists public city job posts with salary and description; small-business content removed |
| 2026-12-27 | Live reload | Dev server watches source files and reloads the open browser tab after each save |
| 2026-12-27 | Journey nav | Removed duplicate Home/Explore and city-section links; city pages now follow a learning path with knowledge progress |
| 2026-12-27 | Journey progress | City and topic visits now record knowledge, and the count survives a refresh in the same browser session |
| 2026-12-27 | Reading layout | Unified Be Vietnam Pro type, quieter sources, Celsius weather, and text-only car and rental listings |
| 2026-12-27 | English page | Matched the detail-page layout and split English into online, in-person registration, and library or community sections |
| 2026-12-27 | English Texas and Tennessee | Added verified adult ESL, library, and community-center listings for Houston, Dallas, Fort Worth, Austin, San Antonio, Nashville, Chattanooga, and Memphis |
| 2026-12-27 | English Carolinas | Added verified adult ESL and library listings for Charlotte, Greensboro, High Point, Raleigh, Durham, Winston-Salem, Greenville, Spartanburg, Columbia, and Charleston |
| 2026-12-27 | English Georgia and California | Added verified adult ESL, college, and library listings for Atlanta, Gwinnett cities, Gainesville, Savannah, Westminster, Garden Grove, San Jose, Sacramento, and Fresno |
| 2026-12-27 | Living layout | Put the four seasons in columns, added grocery logos with a cart fallback, and boxed each used-car posting |
| 2026-12-27 | Living health | Removed the sidebar illustration that covered the living page after scrolling, and shortened Y tế và bảo hiểm to program name, requirement, and official link |
| 2026-12-27 | Finance summary | Replaced finance articles with a family-of-4 monthly and yearly cost calculator |
| 2026-12-27 | Finance first-time and tax | Added first-time move-in costs plus monthly tax, phone, and clothes to the family-of-4 calculator |
| 2026-12-27 | Page navigation | Added a sticky Quay lại bar on inner pages and put finance totals first with jump links and expandable line items |
| 2026-12-27 | Finance food breakdown | Restored the USDA family-of-4 food amounts under the monthly grocery total |
| 2026-12-27 | City path | Removed the first Đến city stop because it only returned to the city profile |
| 2026-12-27 | Stop order and names | Reordered city stops to Cuộc sống, Tiếng Anh, Học tập, Nghề nghiệp, Chi phí sinh hoạt |
| 2026-12-27 | Celsius decimals | Weather temperatures now use a decimal point, such as 20.2°C |
| 2026-12-27 | Đi lại split | Split Đi lại into public transport and personal vehicle, with new-car monthly/annual AAA costs and used-car purchase listings |
| 2026-12-27 | Đi lại cards | Put public transport and personal vehicles in separate cards, and keep optional repair and maintenance out of the main monthly and yearly car costs |
| 2026-12-27 | City profile | Removed the Cộng đồng người Việt row from city profiles |
| 2026-12-27 | Place photos | Replaced city and state thumbnails with iconic Wikimedia Commons photos and photographer credits |
| 2026-12-27 | City profile facts | Split housing into rent and home-sale rows, and removed commute, ESL, and weather from city profiles |
| 2026-12-27 | Di chuyển | Grouped public transport and personal vehicles under Di chuyển on the living page |
| 2026-12-27 | Housing listings | Refreshed city rental posts to at least 2 bedrooms under $2,000, sorted by price ascending |
| 2026-12-27 | Career ranking | Ranked city jobs Easy, Medium, and Hard; added BLS occupation pay and Indeed, LinkedIn, and Craigslist snapshots with source links |
| 2026-12-27 | Career colors | Gave Easy, Medium, and Hard job groups green, gold, and peach backgrounds |
| 2026-12-27 | Career simple groups | Career screen now shows only the three difficulty groups, listing every job in each group |
| 2026-12-27 | Type scale | Unified font size and style across screens, including crawled job, car, rental, and school names |
| 2026-12-27 | Admin monitor | Added consent-gated local tracking and a `#monitor` dashboard for the spec’s usage, coverage, and progress metrics |
| 2026-12-27 | Accounts | Added family and mentor sign-in, tied each family account to monitor metrics, and loaded the MiniMax key on the server |
| 2026-12-27 | Monitor dashboard | Turned `#monitor` into a visual dashboard with daily bars, donuts, funnel, and progress charts |
| 2026-12-28 | MongoDB and quiz | Moved accounts, profiles, metrics, and MiniMax journey questions into MongoDB collections |
| 2026-12-28 | Preparation content | Shortened family pages for pre-arrival prep, collapsed source lists, kept family chrome on family routes, and fixed oversized member avatars |
| 2026-12-28 | Family accounts | Added Tien, Tuan Le, and Lan Le family accounts, each tied to its own analytics workspace |
| 2026-12-28 | Admin analytics | Replaced the mentor portal with an admin account that keeps family tabs and opens member usage plus quiz answers |
| 2026-12-28 | Journey quiz popup | MiniMax questions now appear in a required popup, and `#quiz` is only the saved question and answer log |
| 2026-12-28 | Mây quiz prompt | MiniMax now uses the Mây preparation and reflection prompt, reads the viewed page, and the Tuan family account was added |
| 2026-12-28 | Gentle quiz pauses | Mây now asks only after a few pages, at a pause such as returning to the city, with a softer one-tap card |
| 2026-12-28 | Journey UI kit | Home, city, stations, backpack, and knowledge now use the illustrated kit so the prep path feels like a guided game without scores or rankings |
| 2026-12-28 | Career lists | Each Easy, Medium, and Hard group now holds about 20 city posts and scrolls up and down |
| 2026-12-28 | Living commute and rentals | Car posts now scroll on the living page; commute uses separate public, vehicle, fee, and posting boxes; rental lists show at least 10 city posts in a scroller when public 2-bedroom posts under $2,000 exist |
| 2026-12-28 | City state pairing | Opening a city after browsing another map state keeps the catalog state, so San Jose stays California instead of falling back to Texas |
| 2026-12-28 | Personal vehicle estimates | Xe cá nhân now stacks new and used boxes and shows only loan payment, fuel, insurance, and monthly and annual totals |
| 2026-12-28 | Vietnamese family meals | Đi chợ now includes Chi phí bữa ăn gia đình Việt with a sample dinner, a 7-day menu, and a weekly grocery basket |
| 2026-12-28 | Full-width pages | Removed the right companion panel, plus save and compare, so city pages use the full reading width |
| 2026-12-28 | City hub layout | City pages now show rent and income once, and the five preparation stops as one illustrated list instead of a repeated path plus a leftover last card |
| 2026-12-29 | City order and map | Removed the ranking note and the map city search; the city order is a small display-only box beside the illustrated journey |
| 2026-12-29 | City step track | Combined the journey cards and order box into one display-only step track that keeps each stage logo |
| 2026-12-29 | City step box | Removed the nested step box so the five stages sit in the same card as the city progress |
