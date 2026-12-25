# Figma changes log

We design in Figma first (Branding file, page **Website**). Every change goes in this file, so the website can be built from it later in one go.

- **To build:** changed in Figma, not on the website yet.
- **Built:** already on the website.

When a batch is built, move it from To build to Built and note the date.

---

## To build

_Nothing waiting. Add new Figma changes here._

## Built in code only, Figma still to update (2026-12-04)

- **Video hidden for the MVP:** the film overlay, the home hero's secondary button ("See how it works" / "So funktioniert es") and the Product menu's "See SPIND in action" card are switched off with one flag, `SHOW_VIDEO` in `src/content/flags.ts` (set it to true to bring all three back). The Product menu now shows its two link columns only.
- **Photo set B:** a second set of photos can be tried out by pasting files into public/images/set-b/, named per place (docs/image-prompts.md lists the 24 names); each replaces the current photo there, the rest stay. Switch: `PHOTO_SET` in src/content/flags.ts. docs/image-prompts.md rewritten for set B on the real locker: Otto + Lotte side by side, 200 cm, straight 90-degree angles, the same screen on every photo.
- **Image prompts (first pass, replaced the same day):** docs/image-prompts.md rewritten page by page for the 22 photos the site shows today (Locker, Platform, Home and use case pages, Integrations), with new prompts for the six partner photos.

## Built in code only, Figma still to update (2026-12-03, second round)

- **Home use case cards:** short titles Faulty device, Rollout, Offboarding (DE: Defektes Gerät, Rollout, Offboarding); the use case pages keep their full titles.
- **Business case calculator:** handovers per locker per month start at 80 (was 40).
- **SPIND field service:** our own service is called "SPIND field service" (DE "SPIND Field Service") everywhere, instead of "our field partner" or "field service partner": home integrations tile (available), locker service tiles, use case steps and logs, stories, go live, FAQs. The partner programme keeps "Field service partner" as a partner type.
- **Integrations page with fewer "partner" mentions:** title "SPIND works with your systems and your services", lane "Your services", "Who works at your lockers", "Your service provider", levels "Three ways to work with SPIND" (they open / they sign in), CTA "Map your systems with us"; menu text "Your systems and your services".
- **Security page:** no line and no white gap between the hero and the dark security band: one dark surface.
- **Locker badge photo:** to regenerate, prompt 2 in docs/image-prompts.md rewritten so the tap is a relaxed bent-arm gesture (no outstretched arm or fist) on a box-shaped locker.

## Built in code only, Figma still to update (2026-12-03, Pera's review)

- **Name in capitals:** the product is written SPIND everywhere (English and German copy, page titles, metadata, the web app manifest).
- **Logotype, not the logomark:** the logotype from the pitch deck (Spind Pitch Deck (Light), node 123:38: the open frame with SPIND) replaces the yellow S mark. Footer: white logotype 115×48 instead of the yellow S tile; the large faint background shape is now the logotype (1100px wide, Ink Muted at 10%, cut off at the bottom and the right side). Home integrations dark card: a yellow logotype (96×40) in the middle instead of the S tile, with the lines ending at its sides. Favicon and app icons keep the S mark, because the logotype does not read at 16px.
- **Logomark in the footer and the integrations card** (follow-up the same day): the footer brand mark is the S logomark on a Signal blue tile with a white S (component LogoMark, 100×111). The mark in the middle of the home integrations dark card is the yellow logomark: CTA yellow tile, dark S (LogoMark tone yellow, 47×52, lines end at its sides again). The large faint logotype behind the footer stays.
- **Shorter Use cases menu labels** (header and footer): Offboarding, Multi-site, Faulty device, Rollout (DE: Offboarding, Mehrere Standorte, Defektes Gerät, Rollout). Pages and cards keep their full titles.

## Built in code only, Figma still to update (2026-12-02, page review round)

- **Header menus** open on click only (hover turns the trigger blue); a second click, a click outside, Escape or tabbing out closes them.
- **Use cases menu**: People and sites column first, Device lifecycle second (footer follows).
- **Home**: integrations dark card without the "Need another system?" note (button at the bottom); quote cards sign with the position only ("Head of IT"); new **Business case** section after the quotes: label strip, title, intro, the four sliders without hints, the saving and the button (no cost rows, no note).
- **Business case page**: no 3D visual (label, title, intro, calculator); no Book a call in the header or the footer there.
- **Locker**: hero title "Build your own Spind, just the way you like it"; How it works picture boxes 2:1 (two thirds of the old 4:3 height, photo cropped, not squeezed); What your site needs: 48px washed icon tiles (space, power, build, maintenance) instead of the overlines. Identify photo to regenerate (prompt 18 updated: box-shaped locker, not curved).
- **Platform roles**: no Sees / Opens pair; the link is blue with an arrow to the top right, underlined on hover.
- **Workflows**: no role overlines under the options; "With a badge tap"; unused cells in the actions table show a slash.
- **Integrations**: map overlines only Systems, Services, Spind lockers (connection labels removed); systems by stage as one table (System, Examples, What it does, Status; a grey header row per stage); "Pilot" status gone site-wide, those systems are On request; partner levels title "Every partner can work with Spind"; partner type cards without numbers.
- **Security**: 3D clay shield with a blue check in the hero; no grid line between the hero and the dark security band.
- **Use cases**: Onboarding hero "…a working device…", Lost device hero "…stop business for days"; activity log "Recorded every time" and Workflows step lists 16px between items; What it connects to cards as tall as their content (equal padding).
- **3D heroes**: Onboarding and Faulty device swap show a closed Otto (no drawer opens), devices in front; Offboarding headphones rebuilt as realistic over-ear headphones.

## Built in code only, Figma still to update (2026-12-02, design polish)

- **Card titles (Heading/H4) are 18/24 at every width.** The size was fluid and dropped to 11.6px between 960 and 1280px (and ~13px on small phones), below the 16px text under it. Affects every h3: use case cards, pain cards, framework steps, benefits, FAQ questions, module names.
- **Footer**: below 1280px the call block (mark, "Plan your Spind with us", button) sits above the four link columns; from 1280px it stands beside them at 300px, link columns up to 200px each.
- **FAQ**: heading column is up to 400px but never more than a third of the row, so the questions keep their width at 1024px.
- **Business case page hero**: yellow overline BUSINESS CASE, title, then the intro line; 3D model smaller (320px, 400px from 1280px) and the gap to the calculator reduced so it starts on the first screen.
- **Go live timeline (desktop)**: no week ruler; four equal columns, one per phase, each with a blue mono week label (WEEK 1, WEEK 2, WEEKS 3–6, WEEKS 7–8), the phase name and its text, always visible. Hover still thickens the phase's stretch of the track and turns the name blue.
- **Locker, Drawer size example**: with nothing hovered, the small drawer is drawn (the tile was empty before); the hint stays under the drawing. Sizes never break across lines.
- **Home integrations dark card**: the long sentence under "Every handover lands in your systems" is removed (copy `integrations.hubText` deleted).
- **Customer stories**: the lede is one sentence per story (English and German).

## Built in code only, Figma still to update (2026-12-02)

### Copy polish, English and German

Shorter, one-sentence intros and calls to action across the site (site.ts / site.de.ts). Headings changed:

- Home Problem card **Talent waste → Expert time lost** ("Skilled IT staff spend hours handing out devices instead of doing real IT work"); Hybrid work card: "Employees and IT are rarely in the office at the same time".
- Locker page modules heading **Built with respect to industry standards → Four modules, one locker that grows with you**.
- Business case page and menu card: **See how much time and money Spind saves** (both used to differ).
- Integrations FAQ questions are now one sentence each.

Intros rewritten (one sentence, no second full stop): home hero, Platform, Security, Locker, Workflows, Integrations, all seven use case heroes, Business case, Partners. CTA band texts shortened on Platform, Security, Locker and Integrations. Pricing text, customer example note and the integrations "not listed" note tightened.

## Built in code only, Figma still to update (2026-12-01)

### Customer stories become long reads

Every story page (/customers/<slug>, English and German) now reads like a full case study instead of three short paragraphs.

- **Hero**: new yellow mono overline above the title, industry and reading time ("LOGISTICS · 4 MIN READ"), counted from the page text. Title, summary and the three figures unchanged.
- **Left column**: the facts card (no longer sticky), then **On this page** (desktop only, sticky): the eight chapters on a hairline track; the chapter in view gets a 2px Signal blue bar and the heading colour, hover fills washed blue.
- **Right column, in order**: lede (20/28, 24/36 on desktop, heading colour) → **In short** (white card, three takeaways with green checks) → eight chapters, each a mono blue overline (the chapter's short name) + its own H2 per story (32/40 on desktop) + paragraphs in 18/28:
  1. **The company**: who they are.
  2. **The starting point**: what went wrong + three pain rows (who pays: employee, IT team, company), washed 48px icon tiles.
  3. **What they needed**: four numbered cells (01–04) in a 2×2 grid with hairlines.
  4. **The setup**: how Spind runs there + **Setup at a glance** (lockers, modules, access, who fills, connections) + the dark quote card with the yellow bar.
  5. **Step by step**: one moment told as the activity log (same card as on the use case pages, now the shared `LogCard.astro`).
  6. **The rollout**: the eight weeks as a timeline (week in mono blue, blue square on a hairline, phase title and text).
  7. **Results**: paragraphs + **Before / With Spind** (light crossed-out half, dark half with the yellow bar and green checks) + a second voice from someone who uses the locker (white card, Signal blue bar).
  8. **What's next**: what the customer plans next.
- Then the example note, **Next step** band ("Write the next story with us", Plan a pilot) and More stories.
- New: `components/story/StoryChapter.astro`, `components/LogCard.astro` (UcLog uses it too). Copy lives in `proof.stories` (site.ts / site.de.ts); chapter names in `customers.sections`.
- All story details beyond Pera's short cases are written examples: **Pera to confirm**.

### Navigation and use case heroes

- Product menu: first column title **Spind locker → Product** (German: Produkt).
- Use case heroes: the overline shows only the use case name ("LOST DEVICE"), no "USE CASE ·" in front.
- Story hero title: Display/Hero (56/64 on desktop, the home hero size) instead of Heading/H2, up to 1000px wide.
- Use case "How it works with Spind" is now titled **Our framework** (German: Unser Framework); the label strip stays HOW IT WORKS. The step numbers sit in a square with a 1px Signal blue outline and heading-colour figures, no blue fill.

### Home: "Learn about our solution" removed

- The resources carousel (RESOURCES strip, "Learn about our solution" / "Lernen Sie unsere Lösung kennen", four cards: Calculator, Case studies, Guide, Partner programme, progress line and arrows) is gone from the home page, English and German. Go live is now followed directly by the FAQ.
- It appeared nowhere else. Deleted: `sections/Resources.astro`, the `resources` copy and its section label in site.ts / site.de.ts, and PhotoSlot's dark tone (only those cards used it).
- The four card images stay in `public/images/resources/` but nothing shows them now; they can be reused or deleted.
- Figma: delete the Resources section from the home frame.

## Built in code only, Figma still to update (2026-11-27, round 10)

### Product section: one job per page, nothing repeated from the home page

Platform and Workflows used to repeat home page sections (How it works, Go live, the general FAQ, the integrations teaser), and Integrations showed the same list of systems three times (overview chips, map chips, tiles). Now every product page has one job and ends the same way: **questions → next step → More of the product** (new shared `sections/ProductMore.astro`: the other three product pages as Use case cards, icon + page name + hero title).

**Product menu**: second column renamed **Software** (was "Platform", the same word as its first item). Items: Platform ("Every locker in one application"), Workflows ("Five actions behind every handover"), Integrations, and new **Security** ("ISO 27001, roles and audit trail", shield icon) → /platform#security. "Modules and sizes" got its icon back (it had none since it moved to /locker).

**Integrations** (/integrations): hero → How it fits together → Systems by stage → Partners → Partner access → FAQ → Next step → More of the product.
- **How it fits together** (`sections/IntgMap.astro`, replaces "Integration means two things" + the old map): one diagram, two lanes kept apart. Top: YOUR SYSTEMS · SOFTWARE (chips MDM, Service desk, Identity and SSO, HR system, Microsoft Teams; "What it needs: an interface on both sides") ── EXCHANGE DATA ──▶ **Our application** (dark hub, yellow S). Bottom: YOUR PARTNERS · PEOPLE (chips Our field service, Your service partner, Couriers, Suppliers; "What it needs: a badge, a code or a login") ── WORK AT THE LOCKER ──▶ **Spind lockers** (Headquarters, Branch offices, Plants and warehouses; "Employees open drawers with a badge, QR code or PIN"). Vertical link hub → lockers: REQUESTS, ROLES AND LOG. 3px dashed blue lines with a slow flow. Phones: one column, top to bottom.
- **Systems we connect, in three stages** (`sections/IntgStages.astro`, replaces "Systems we connect" + "Roll it out in three stages"): one row per stage, a washed stage tile (STAGE n, title, text, three small bars filled up to the stage) + that stage's systems with their status pill. Stage 1 Ready from day one: LISSA Asset, Badges, MDM (all Available). Stage 2 Run from your own systems: Identity and SSO, HR, ITSM. Stage 3 Where employees already work: Teams, AI assistants + an open tile "Your system is not listed?" with "Ask our integration team →". The statuses now read as a plan.
- **Partners who work at your lockers** (was "Services we work with") and **Partner access** levels: unchanged.
- **Security band moved to Platform**; Integrations FAQ gets "Is Spind ready for our security review?".

**Workflows** (/workflows): hero "Five actions run every handover" → How a handover runs → Five actions → Today vs Spind → FAQ → Next step → More of the product.
- **Every handover runs through the same four steps** (`sections/HandoverSteps.astro`, label HOW A HANDOVER RUNS): the four steps of How it works opened up, one tile each. 01 Request: in the app, in Teams (On request pill), at the locker with a badge tap, in our application (IT), from your HR system (Pilot pill). 02 Identify: RFID badge, QR code, PIN, note "IT sets how long each code stays valid". 03 Open (blue accent tile): Pick up, Return, Swap (employee), Fill, Empty (IT or partner). 04 Tracked: person, device and serial, locker and drawer, date and time + "Every request is" chips PENDING (blue dot), DONE (green), CANCELLED (grey), EXPIRED (red). 36px washed icon squares, who in 11px mono caps.
- **Five actions cover every use case** (`sections/ActionMatrix.astro`, label ACTIONS): a table. Columns = the five actions (icon, name, who, one line); rows = the seven use cases (icon + name, links to the page); a 12px blue square where a use case uses an action, a grey dash where not. Row hover: washed fill, the icon square turns blue. Phones: the five actions as a list, then one card per use case with its actions as blue chips. New action icons share one drawer tray shape (pick up ↑, return ↓, swap ⇄, fill = stack, empty = arrow out).
- **Today vs Spind** is its own component now (`sections/Compare.astro`); the use case cards were removed from this page (the Use cases menu and the matrix cover them). `sections/Workflows.astro` and `sections/IntgKinds.astro` deleted.

**Platform** (/platform): hero "Every locker, request and device in one application" → Every site in one overview (mockup) → What IT sees (features) → **Everyone sees only their own work** (new, label ROLES: Employees, IT team, Service partners, Companies on a shared site, as integration tiles with a blue line for what they work with) → **Security band** (id `security`, the menu links to it) → Platform FAQ (5) → Next step "See our application with your own sites" → More of the product.

**Locker** (/locker): hero → Modules and sizes → **What every Spind has on board** (new, label HARDWARE: Touch screen, Badge reader, QR scanner, Drawer lights) → **What your site needs** (new, label ON SITE: Space, Connection, Installation, Service as four label tiles, "Rollout checklist →" button right of the title) → Locker FAQ (5) → Next step → More of the product.

Shared component changes: `UseCaseCard` takes any `href` + `icon` (used for the product cards), `IntegrationTile` finds its icon in every icon set (used for roles and hardware), `LabelTiles` takes `span` (4 = three in a row, 3 = four), `SecurityBand` has an `id`. New icon sets in `icons.ts`: `handoverIcons`, `hardwareIcons`, `productIcons.security`. All copy in English and German (site.ts / site.de.ts). Hardware facts (drawer lights, PIN on the screen) come from the sample cases and the locker drawing: confirm with Pera.

## Built in code only, Figma still to update (2026-11-27, round 9)

### Use case pages: one story, eleven sections, each a shared component

Every use case page (all 7, English and German) now tells the same story in the same order. Ideas from competitors: Cora (initial situation, how it works, advantages split for IT and for end users, go-live, references) and NetLocker (the customer's starting situation, and a record of every handover: time, user, device, ticket).

1. **Hero** (TemplateHero): label is now "USE CASE · <name>".
2. **At a glance** (`usecase/UcFacts.astro`, label AT A GLANCE): four white cells, mono label + H4 value: For, Devices, Starts with, Where.
3. **The problem** (`usecase/UcSituation.astro`, label THE PROBLEM): title per use case (e.g. "One broken laptop, two lost days"). Left half: dark story card (Ice/900) with a yellow mono label "A TYPICAL DAY TODAY", the scene in H3 white, a yellow clock icon at the bottom. Right half: three pain rows, each with a 48px washed icon tile and a blue mono tag for who pays: Employee, IT team, Company.
4. **How it works** (`usecase/UcSteps.astro`): the 4 step tiles, now with who does the step in blue mono caps on the right of the number (Employee, IT, Spind, Partner). Step 3 stays the blue accent tile.
5. **Activity log** (`usecase/UcLog.astro`, label ACTIVITY LOG): left tile with the text and "Recorded every time" (Person, Device and serial number, Locker and drawer, Date and time) with blue checks; right tile on Ice/100 with a white log card (green dot + "Activity log", locker name in mono caps, rows of time in blue mono / event / detail). The newest row is washed blue. Rows appear one by one when the section comes into view.
6. **What changes** (`usecase/UcBenefits.astro`, label WHAT CHANGES): two columns, "For your IT team" and "For employees", 3 benefits each with a blue check and a hairline between them.
7. **What it connects to** (`usecase/UcConnects.astro`, label INTEGRATIONS, "See all integrations" button on the right): integration tiles (new shared `IntegrationTile.astro`, same as on the Integrations page) with a small blue line "Your system" or "Service partner" and the status pill for systems.
8. **How IT teams use it** (`usecase/UcProof.astro`, label CUSTOMERS, "Read the story" button): blue quote tile (industry mark, quote, role, EXAMPLE badge) + the story's three figures in white tiles. Only shown when a sample story lists the use case (faulty swap, temporary devices, onboarding, multi-site).
9. **Questions about this use case** (Faq): 3 questions per use case.
10. **Next step** (CtaBand): title and text per use case.
11. **More use cases**: unchanged.

New global class `.overline` (Geist Mono 600 13/16, 8% tracking, caps, blue) for role tags and kickers.

### Integrations page: systems and services kept apart

- Hero: "Spind works with your systems and your partners".
- New **Integration means two things** (`sections/IntgKinds.astro`, label OVERVIEW): two tiles. Systems = "Software that talks to software" (chips MDM, Service desk, Identity and SSO, HR system, Microsoft Teams; needs: an interface on both sides). Services = "People who handle your devices" (chips Our field service, Your service partner, Couriers, Suppliers; needs: a badge, a code or a login, no software). Each ends with a secondary button that jumps to its section.
- **How it fits together** map: the left column has two groups, YOUR SYSTEMS and YOUR PARTNERS (chips 48px tall now).
- **Systems we connect**: software only (LISSA Asset, Badges and access, MDM, ITSM, Teams, Identity, HR, AI assistants), 4 per row. Field service moved out.
- New **Services we work with** (label SERVICES): Spind field service, Your service partner, Logistics and couriers, Suppliers and staging, Repair and refurbishment, Your own IT and site staff. 3 per row, no status pills (every partner can start at level 1).
- New **Every partner can work with Spind, with or without software** (label PARTNER ACCESS, shared `LabelTiles.astro`): Level 1 "A badge or a code" (blue accent, no software needed, Available), Level 2 "A login to our application" (Available), Level 3 "System to system" with REST API and Webhooks chips (On request). The old "How it connects and runs" section (REST API, Webhooks, Locker access, Filling model) is gone: access moved to Systems, filling to Services, API and webhooks to Level 3.
- Rollout stages use the same `LabelTiles` component; stage 1 is now "Lockers, access and partners".
- Go live timeline removed from this page (it is on the home page; the rollout stages cover the integration side).
- FAQ: two new questions ("Our service partner has no software…", "Do we have to switch to your field service?").
- Menu subtitle for Integrations: "Your systems and your partners".
- German hero button shortened to "Integration besprechen" (the old label ran out of the button on phones).

## Built in code only, Figma still to update (2026-11-25, round 8)

- How it works ("From request to device in 4 steps"):
  - One locker instead of three: a compact Otto with the screen and the two reader circles on top, the return slot, the small grey logo, and 8 drawers below (two rows of 3 small, two wide). Every drawer opens while the mouse is over it (tap on touch); the locker turns toward the mouse.
  - Darker grey stage behind it: Ice/200 #C3CCD7 (was Ice/75). Stage 560 px tall from 1280, 460 from 960, 16:9 from 640, 4:3 on phones.
  - Steps play on their own again: 5 s per step, looping. The open tab's bottom line is the progress bar (pale blue track, blue fill running left to right); when it is full the next step opens. A click opens a step and plays on from there. It runs only while the section is on screen, pauses while a tab has keyboard focus, and with reduced motion the tabs are click only (line full).
  - The screen follows the step as before; in the Open step drawer 08 (the bottom wide drawer) has the blue glow around it.

## Built in code only, Figma still to update (2026-11-25, round 7)

- Modules and sizes is off the home page. New page **/locker** ("Locker") describes the product technically: template hero with the 3D locker (label LOCKER, title "Four modules, one locker for every device", intro "Otto, Lotte, Bruno and Greta are 850 mm high and combine into one locker for phones, laptops and accessories."), the full Modules and sizes section (module labels, 850 mm drawing, drawer size examples) and a closing CTA band ("Plan the locker for your site"). The Product menu item "Modules and sizes" and the footer link now go to /locker.
- Home order now: hero, logos, Problem, How it works, Integrations, stories, Pricing, Go live, FAQ, Video.

## Built in code only, Figma still to update (2026-11-25, round 6)

- Yellow accents follow the same rule as the CTA (one "signal colour": Signal blue on light, yellow on dark). Changed on light: the Go live end point (now Blue/600 on the white timeline panel), selected text (Blue/600 with white text on light surfaces, yellow with black on dark ones) and the text cursor in input fields. Unchanged, because they sit on dark surfaces: the Spind column marker and icon in the Workflows comparison (dark column), the contact form number buttons, the calculator values and slider, the video play button, the security band icons, the Integrations orbit dots, the drawer size drawing and the template hero labels.
- CTA button follows its surface: yellow (Yellow/500, black label) on dark surfaces, Signal blue on light ones. New tokens: Surface/CTA/OnLight/Default = Blue/600 #0066D6, Hover = Blue/700, Pressed = Blue/800, Text and Icon/CTA/OnLight = white. Reason: yellow on the light page is 1.2:1 (a button edge needs 3:1); blue is 4.8:1 against the page and the white label 5.4:1 (AA). Blue is already Spind's signal colour (drawer light, bullets, focus). Dark surfaces: dark heroes, glow bands (CTA band, Integrations, Pricing, calculator, contact), footer, the dark feature card in the menus, and the header while it is transparent over a dark hero. Light: home hero buttons, the header once it turns light (scrolled, menu or dropdown open), the mobile menu, light pages like the rollout checklist. The CTA focus ring now sits 2px off the button so it shows around the blue. In Figma: give the Button component a Surface property (Dark / Light) for the CTA type.
- Footer: the "Sound: On/Off" switch is gone. Interface sounds are always on and even quieter (about half as loud, softer low-pass, slightly lower and shorter tones). A previously saved "off" is cleared.

## Built in code only, Figma still to update (2026-11-25, round 5)

- 3D lockers (home hero, template heroes, How it works) restyled as a modern clay render: one matte light material (Ice-tinted white, fronts a touch lighter), softer light and shadows, bigger rounded edges. No dark outlines: drawer gaps are 2.5 mm soft grey grooves with soft shading toward each gap, fronts stand 4 mm proud (was 8). Pulls replaced by fine light strips (grey, blue when the drawer is open). Vents and the return slot are shallow grooves, the plinth is a soft grey. Techno accents: blue ring around the badge reader, blue compartment light, the screen.
- Drawers open only while the mouse is over them (no more drawers opening by themselves). On touch screens a tap opens a drawer, a second tap closes it. They pop out 20 cm (small) / 22 cm (wide), was 13 / 15, with a small spring overshoot. The screen names the open drawer.
- How it works ("From request to device in 4 steps"): the text column is gone. Four step tabs on top, the same 3D locker as the home hero (Otto, Lotte, Bruno) full width below on the grey surface (520 px tall from 1280, 420 from 960, 2.45:1 / 2.5:1 below). It turns toward the mouse like the hero. The screen follows the step: New request, QR code + PIN dots, Drawer 08 open, Logged with a green check. In the Open step the gaps around drawer 08 glow blue and its strip is blue; it slides out when the mouse is over it. The step text stays for screen readers only.

## Built in code only, Figma still to update (2026-11-25, round 4)

- Home hero locker is real 3D (three.js, `src/scripts/hero-locker.ts`), white powder-coated steel lit like a product shot: bevelled edges, drawer fronts 8 mm proud with dark gaps and soft edge shading, recessed dark plinth, soft floor and contact shadows, black glass touch screen with a reflection, badge reader and camera, return slot, service panel with vents and a key lock. Same three modules and drawer counts as before (Otto, Lotte 3 x 8, Bruno 8 wide), 600 x 910 x 500 mm each, 60 mm apart.
- Bigger: about 880 px wide on a 1440 x 900 screen (was 640). Height follows the screen height (400 to 520 px stage) so the buttons stay in view on short laptops. The dark band still ends 3/4 down the locker.
- Spind logo on Otto's service panel: small (78 mm on a 600 mm module, about 35 px) and light grey, top left. The flat SVG locker (use case heroes, How it works, Modules, no-JS fallback) got the same small light grey logo (Text/Neutral/Decorative).
- Hover: the locker turns toward the mouse (up to ~10 degrees sideways, ~3 up/down) and springs back when the mouse leaves. This is the one exception to "nothing moves on hover", asked for by the user. Touch screens get a slow sway instead; reduced motion shows one still frame.
- Every few seconds a drawer in the lower two thirds pops out about 13 cm (push latch, small overshoot), its compartment lights blue, its pull turns blue and the screen reads "Drawer NN is open" with a progress bar, then it closes. Screen text lives in `site.ts` (hero.screen) for translation.
- Performance: three.js loads only on pages with a 3D locker, after the rest of the page (143 KB gzipped, own file). It renders only while something moves and pauses off screen. Without WebGL or JS the SVG drawing shows in the same place.
- Template page heroes (all six use cases, Platform, Workflows) use the same 3D locker: Otto + Lotte, turning toward the mouse, drawers popping. The visual is 512 px wide from 1280 (was 384), 384 below, in a 7:5 box. On these dark heroes a faint blue-white pool of light on the floor grounds the locker (a shadow can't show on dark). One shared component: `Locker3D.astro` (modules, label, surface light/dark).

## Built in code only, Figma still to update (2026-11-25, round 3)

- Home: no line under the logo marquee either; the Problem section's top line closes it.
- Touchpoints for one faulty device: each card has a 48px washed-indigo icon tile with a blue 2px line icon (Talent waste: hourglass, Hybrid work: house, Many sites: map pins, Off-hours: moon). The cards are information only: no hover fill, no spotlight.
- What IT teams say: the whole card is a link to the story. Hovering anywhere on the card fills it (washed indigo; the blue first card goes a shade darker) and shows "Read full" next to the arrow. On touch screens "Read full" is always shown.
- Icons: every line icon is 2px (token Icon stroke, non-scaling) — menus, cards, arrows, form steppers. Grid lines and borders stay 0.5px.
- Navigation menu icons: blue (Icon/Action/Default) on the washed tile, white on the blue tile on hover. They were white at rest by mistake.
- Customer stories: three lorem ipsum paragraphs under The challenge, What they did and The results, to show a long story (only while example content is on).
- No double lines (checked on every page at 375, 640, 960, 1280 and 1440 px): legal pages drew their panel lines twice; the header drew its own rail lines over the page rails while transparent over the hero (and its 92% fill let the page rails show through when scrolled, now opaque); the Workflows comparison's last row drew a bottom line on the section line; the customer story filter chips sat on the label strip line (now 32px below it).

## Built in code only, Figma still to update (2026-11-25, round 2)

- Home hero: the full-width line under the buttons is gone and the bottom padding is smaller (32px desktop, 32px below). The hero runs straight into the logo marquee.
- Home logo strip: no "Trusted by IT teams in enterprises" label strip and no lines above and below it (only on home, right under the hero). The customers page logo wall keeps its label.
- "Touchpoints for one faulty device" (Problem) title is left aligned like every other section.
- Shared section components: use case pages and the Integrations page now use the same hero component as Platform and Workflows (TemplateHero; Integrations has no visual). New components: SecurityBand, CtaBand (closing CTA) and Features (platform features). Change a section once and every page that shows it follows.
- Integrations, LISSA Asset card: logomark only (no wordmark), inverted: white mark on an indigo 48px tile. The whole card is a link (to /integrations). Hover: tile turns washed indigo, mark indigo and its three parts redraw in place one after another; title turns blue; "Read full" (underlined, blue) fades in under the text, its space reserved so nothing moves. On touch screens "Read full" is always shown.
- Interface sounds (Web Audio, very quiet, no files): tap on buttons/links/cards, select on steps/modules/filters, open/close on FAQ, menus and dropdowns, a soft tick on sliders, a three-note chime when the contact form is sent. Footer has a "Sound: On/Off" switch, remembered per browser.
- One stroke width everywhere: 0.5px (token Border width/Hair). Grid lines, borders, dividers, icon strokes (non-scaling), illustration lines, timeline track, slider thumb, tab underline all use it. Only the 2px keyboard focus ring stays thicker (accessibility).
- Video: the cursor is a pointer over the whole player, even while the video is a placeholder.

## Built in code only, Figma still to update (2026-11-25)

- Grid lines quieter: line colour Ice/400 at 18% (was 30%), on dark white at 9% (was 15%). Border/Neutral/Default now uses the same line colour, so cards and grid lines are one colour.
- No double lines anywhere: card grids, comparisons, the How it works box, quotes, the calculator and the story metrics drop their own outer lines where they meet a rail or a panel line. Pricing band and LISSA mockup lost their own frame for the same reason.
- 4px baseline everywhere: grid cells and the quarter unit snap down to 4px, every line height is a multiple of 4 (H4 18/24, H3 22/32 below 1280, menu labels 18/24, nav 15/16), off-grid gaps fixed (header nav, burger, labels, hero title).
- Padding system: `--inset` 24 mobile / 40 desktop is the only horizontal distance from a rail or card edge to text (section text, tiles, panels, bands, FAQ rows, steps, map); `--pad-block` 24 / 32 vertical padding in cards; `--head-pad` 32 / 48 above and below section titles; `--hero-top` header + 64 and `--hero-bottom` 64 / 80 on every page hero.
- Every section has a label strip: added to the logo strip (CUSTOMERS), Integrations security band (SECURITY) and the closing CTA (NEXT STEP). The Problem label now sits on the section's top line.
- Closing CTA band title is H3 size (24/32), not H2.
- Hover glow on dark surfaces stronger (Blue/700 at 58% centre, Blue/800 at 30%).
- "EOL rollout" renamed to "EOU rollout" (end of use), URL /use-cases/eou-rollout.
- Modules renamed with DACH first names: Master → Otto (screen module), Nikola → Lotte (24 small drawers), Viktor → Bruno (8 wide drawers), Larry → Greta (mixed). Module labels are centred over their module, and the whole locker figure is centred in the section.
- Device fit: hovering the iPhone 17 Pro Max card fills one small drawer in Lotte blue, the MacBook Pro 16″ card one wide drawer in Bruno. The dark "Drawer size examples" tile then shows a front-view drawing in mm: drawer opening (white lines that draw in), the device lying in it (CTA yellow) and dimension lines (175 × 90 / 163 × 9, 500 × 90 / 356 × 17), both at the same scale. Before hover it shows a short hint.
- Pricing is the one section without a label strip: the band sits in its panel with 48px (32px mobile) above and below.
- Go live is a 12-week timeline: week ruler 01–12, one bar per phase as long as the phase, square marker at each phase start (Go live's is CTA yellow). Bars fill week by week when it comes into view. Titles only; hover or focus shows the phase text (its space is reserved, nothing moves). On touch screens and mobile the text is always shown, as a vertical timeline.
- FAQ label strip reads "Frequently asked questions".
- New page headlines and bodies (one sentence each) on every page hero; home hero got a body line. Business case calculator works in money: new slider "IT desk cost per hour (€)" (20–150, default 60), results in €, hours saved shown under the total.
- LISSA Asset is named only as a connected system (Integrations on home, Platform and /integrations), with its logo (public/images/lissa-asset-logo.svg; a text wordmark stands in until the file is added). Elsewhere the back end is "our application", "the application" or "online".
- Integrations: "Logistics and service partners" split into Logistics partners and Service partners; home list is now LISSA Asset, sign-in, service desk, HR systems, logistics partners, service partners; /integrations systems are 8 tiles, 4 per row, with one-line texts.
- No subtitles next to section titles anywhere (the title carries the section).
- Calculator page: title "See how much money Spind saves", no subtitle, slider values and the big saving in CTA yellow, the dark band runs straight into the footer (no white strip; same on the contact page).
- Go live timeline v2: 2px track, 12px square points at each phase start (open, then filled as the run passes), yellow end point, week numbers without tick lines that turn dark as the run passes. Hover: the phase's stretch of track turns blue, its point fills with a soft halo, label and title turn blue and the text appears.
- Navigation: new "Case studies" menu after Use cases, built from the stories and split by industry (Logistics, Energy, Healthcare, Insurance), each with an industry icon, the company and the use cases it runs. Same layout as the other menus: two link columns (two industries stacked per column) and a dark feature card linking to all stories. The mobile menu and the footer list it too (footer now 4 columns from 1024px).
- Customer story template: title is Heading/H2 (40/48, was Display/Page 48/56), metric numbers use the stat style (40/48, were 72/72). The hero and the metric cards are one dark surface, so the hover glow runs across both and stops in the middle of the cards (fixes the hard glow edge). No line under the metric cards. The quote in the story has a round photo (initials until a photo is set) left of the name and role.
- Cimet logo added (public/images/cimet-logo-dark.svg for light surfaces, -light.svg for dark ones, component CimetLogo). Used in the footer: "All rights reserved. Spind is a product of [Cimet logo]".
- Customer story template, round 2: hero has the title and summary on the left and the company logo (40px) on the right, both centred vertically. Metric cards are 132px tall (24px padding, number and label centred). Facts list the exact cities under Sites (e.g. 12 branches: Hamburg, Bremen, …, Wien, Linz). "All customer stories" is a small secondary button on the right of the "More stories" title instead of a text link under the cards (Section component has an optional link).

---

## Built

### 2026-11-24 · Round 8: content review against Figma, nav cleanup, glows on hover only
- **Navigation**
  - Removed: the Pricing nav link, "Product overview →", "All use cases →", and the Service and Device lifecycle menu items. Service and Device lifecycle are also gone from the footer.
  - The Product feature card now promotes the video ("See Spind in action", "Watch the video" → `#video`) instead of pricing.
  - Menu items: the icon tile is vertically centred (middle left).
- **Removed sections**
  - The Platform feature tiles (Live status … Maps) on the website. They weren't in Figma.
  - "You never touch the locker" (the lifecycle tiles), in both Figma and on the website.
- **Glows**
  - Dark surfaces rest without any glow: the hero band, template heroes and mega menu feature cards.
  - The blue glow fades in only while the mouse is over the section, and follows the pointer.
  - Figma shows the resting state: the radial layers are removed, and the shader base plus grain stay.
- **Buttons**
  - Hover and Pressed add a very light outer glow: 16px blur in the button colour (CTA yellow 35%, primary indigo 30%, secondary ink 12%).
  - "Check it with us" is a yellow CTA. It had been deleted from the Figma result tile; it's back as a CTA.
- **Text cursor:** the caret in inputs is CTA yellow (`caret-color`).
- **Pricing band:** dark (`Surface/Neutral/Dark`) with white title and text, as in Figma.
- **Testimonials:** 48px profile circles next to each person. They show initials until a photo is set (`quote.photo` in site.ts). The first card's circle is darker blue; the others are washed blue.
- **Contact (Figma 33:133 / 33:136):**
  - Title and intro sit at the top, the person card at the bottom.
  - Person card: dark card with a hairline border, Pera's round photo (`public/images/pera-jovicki.png`, exported from Figma at 3×), name, email and phone.
- **Footer:** "© 2026 Cimet" on the left, "All rights reserved. Spind and LISSA Asset are products of Cimet." on the right. Both "Cimet" words link to https://cimet.rs/.
- **Content now matching Figma:**
  - No intro on "Go live in 12 weeks" or on the video section.
  - No "Video coming soon" caption.
  - No "All customer stories" link under the home testimonials. It stays on customer story pages, where Figma has it.

### 2026-11-24 · Round 7: dark template heroes, drawers on hover only, blue active step
- **Template pages** (use case pages, Customer stories, a single customer story):
  - The whole first section is the dark "space" surface (Ice/1100, blue glows, fine grain and stars), with a blue glow that follows the mouse.
  - The header sits on it transparent with white text (Header Theme=Dark) and turns white once the page scrolls.
  - **Figma:** a locked `hero space` rectangle sits behind the header bar and hero on each template frame. The header bar has no fill and uses the Dark header. Hero text is OnSurface or OnDark.
  - **Website:** a shared `.space` / `.space-glow` style in global.css, used by the home band and the template heroes. `Base` has a `darkHero` prop that starts the header transparent. One script handles every `[data-hero]`.
- **Drawers:** no drawer is highlighted by default (home hero, Modules, use case heroes). On the website, a drawer opens only while the mouse is over it, or within 6px of it. The How it works story locker still shows its target drawer, because it's part of the story.
- **Active step** in "From request to device in four steps": default blue (`Surface/Action/Default`) with white text.
- **Use case pages:** "How it works with Spind" no longer has the grey shade, the same as the home page.
- **Website fix:** made the title line-splitting animation safe; it could throw a console error.

### 2026-11-24 · Round 6: hero from Figma (31:3), yellow text selection
- **Hero, following your Figma change:**
  - The locker is 800 × 382 and its three modules stand apart. Gap 22px at 252px module width, which is 17.5 viewBox units; the `gap` prop on `LockerDrawing`.
  - Band height 415px.
  - 64px between the locker and the headline, 32px between the headline and the buttons.
  - The headline uses Display/Page (48/56) at max width 776px, with normal line breaks: "Devices available 24/7 without / bothering IT staff".
  - Smaller screens scale the same way: the locker is 4 / 6 / 7 cells wide, and the band ends about three quarters down the locker.
- **Text selection (website only):** CTA yellow `--surface-cta-default` with black `--text-cta-default`, like the CTA buttons.

### 2026-11-24 · Round 5: navigation redesign, hero interaction, type, form (Figma and website together)

**Navigation**
- **New Figma components:** `Mega menu` (Menu=Product / Use cases), `Menu item` (Default / Hover, with an Icon swap property) and 12 `Icon/*` components. The icons are the same paths as `src/content/icons.ts`.
- **Panel layout:**
  - Two link columns on columns 1–8 (400px each). Each column has an uppercase label, a hairline, then Menu items: a 40px icon tile on washed blue, plus title and description with a 4px gap.
  - The first column ends with an overview link: "Product overview →" or "All use cases →".
  - A grey panel (`Surface/Neutral/Page-Shade`) starts at column 9 and holds a dark feature card (the hero's space look) with an eyebrow, title, text and a small CTA button.
- **Hover:** the row fills with page colour, the icon tile turns blue with a white icon, and the title turns blue.
- **Overlay:** while a menu is open, the page under it gets `Surface/Overlay` (Ice/1000 at 60%). Clicking the overlay closes the menu.
- **Nav spacing:** 40px between nav items (`Spacing/Gap/General/Section/sm`).
- **Figma:** the Mega menus frames now use the new component, with the overlay drawn under the panel.

**Hero**
- The purple glow is now the drawer blue, `Blue/500`.
- **Website:** the main glow follows the mouse inside the band, and the drawer closest to the pointer opens. The random drawer cycle is gone. This only runs for mouse users who allow motion.
- The facts row (Access, Availability, Managed in) is removed.

**Type and labels**
- **Smaller titles:**
  - Display/Hero 56/64
  - Display/Page 48/56
  - Heading/H2 40/48
  - Heading/H3 24/32
  - Heading/H4 18/26
  - Display/Stat 64
  - The website scales down by the same amount at smaller widths.
- **Eyebrow labels:** UI/Label and UI/Label Small are now Geist SemiBold 12/16, 4% tracking, uppercase.

**Background and sections**
- The square grid is 5% now: `Ice/1000-5`, renamed from `Ice/1000-10`.
- "From request to device in four steps" no longer has the shaded background.

**FAQ**
- Only one answer can be open at a time. The website uses the `name` attribute on `<details>`, with a small script as fallback.
- 6 questions, as in Figma.

**Contact form**
- The form card uses `Surface/Neutral/Dark`, matching your Figma change on 33:140.
- `Input field` has a new Theme property, Light or Dark (10 variants). The contact form uses Dark:
  - Labels: `Text/Colors/Neutral/OnSurface`
  - Fields: `Surface/Neutral/Input OnDark` (Neutral/1000)
  - Borders: `Border/Neutral/OnDark`
  - Typed text: `Text/Colors/Neutral/OnDark`
  - Placeholder: `Text/Colors/Neutral/Placeholder OnDark` (Neutral/400)
  - Focus: blue `Border/Focus`. Error: `Border/Status/Error`.

**Your Figma changes, now on the website**
- **Module names:** Master, **Nikola, Viktor, Larry**. They also appear in the menu text "Master, Nikola, Viktor and Larry" and in the rollout checklist.
- **No intro text** on "You never touch the locker" or on "Calculate your business case".
- **FAQ:** the 6 questions from Figma. The 3 extra website-only questions are removed.

### Built on the website on 2026-11-24 (rounds 1–4)
Everything below was built. Website-only details:
- **Routes:** use case pages now live at `/use-cases/<slug>`. `public/_redirects` sends `/solutions/*` there with a 301.
- **Language selector:** shows the current language (English, with the UK flag). Deutsch is listed as "soon" until the German pages exist. Set `available: true` in `site.ts` `nav.languages` to switch it on.
- **Video:** paste the mp4 URL and a poster into `site.ts` `video.src` and `video.poster`. Until then the placeholder shows.
- **Hero headline:** now "Devices available 24/7 without bothering IT staff", as in Figma.

#### 2026-11-24 · Round 4: component library, button system, pricing note, language selector, font

**New Figma page: Components** (95:2). Every repeated element is a component with variants. Prototype interactions are wired: Default → Hover on hover, Hover → Pressed on press, FAQ click opens and closes. Use Present mode to try them.

| Component | Variants | Properties | Used on |
|---|---|---|---|
| **Button** (95:93) | Type: CTA / Primary / Secondary · Size: Large / Small · State: Default / Hover / Pressed / Focus / Disabled (30) | Label, Show arrow | Every button |
| **Nav item** (96:30) | Type: Dropdown / Link · Theme: Light / Dark · State: Default / Hover / Open | Label | Header |
| **Language selector** (96:77) | Theme: Light / Dark · State: Default / Hover / Open | none | Header, next to Pricing |
| **Header** (97:308) | Theme: Dark (over the home hero) / Light | none | All 6 page headers |
| **FAQ item** (96:96) | State: Closed / Hover / Open | Question, Answer | Home FAQ |
| **Input field** (96:121) | State: Default / Hover / Focus / Filled / Error | Label, Value | Contact form |
| **Title + body** (97:2) | none | Title, Body | Inside Tile and Use case card |
| **Tile** (97:25) | Style: Light / Dark · State: Default / Hover | Show label, Label, plus the nested Title + body | Problem tiles, Go live phases |
| **Use case card** (97:38) | State: Default / Hover | Nested Title + body | Home workflows grid, More use cases |
| **Menu link** (97:46) | State: Default / Hover | Title, Description | Mega menus |
| **Section head** (97:53) | Layout: Title + intro / Title only | Title, Intro | 14 section heads |
| **Footer** (97:541) | none | none | All 4 pages |
| **Contact section** (97:678) | none | none | All 4 pages (uses Input field and Button inside) |

**Button system**
- **Padding:**
  - Large: 16 / 20 (`Padding/Container/sm` / `md`), 52px tall.
  - Small: 12 / 16 (`xs` / `sm`), used in the header.
  - Gap between label and arrow: 8 (`Gap/Text/md`).
- **CTA:** yellow `Yellow/Default` #FFDA1F with black text.
  - Hover #F2C800, pressed #D9B300.
  - Used for: Book a call (hero, header, pricing band), Send request.
- **Primary:** indigo #5757F5 with white text.
  - Hover #4343D9, pressed #3333B8.
  - Used for other filled actions, e.g. "Check it with us".
- **Secondary:** white with a hairline `Neutral/200` border and dark text.
  - Hover and pressed: dark fill with white text, like the site's "drawer" fill.
- **Focus:** 2px outside ring in `Border/Focus` (blue).
- **Disabled:** `Surface/Disabled` with `Text/Colors/Disabled`.
- **New tokens:**
  - `Surface/CTA/{Default,Hover,Pressed}`, `Text/Colors/CTA/Default`
  - `Surface/Button Primary/{Default,Hover,Pressed}`, `Text/Colors/Button Primary/Default`
  - `Surface/Button Secondary/{…}`, `Text/Colors/Button Secondary/{Default,Hover}`, `Border/Button Secondary/{Default,Hover}`
  - `Surface/Disabled`, `Text/Colors/Disabled`, `Border/Disabled`, `Border/Focus`, `Border/Width/Focus`
  - `Border/Status/Error`, `Text/Colors/Status/Error`
  - Primitives `Yellow/*`, `Indigo/700`. Alias `Highlight/*` (yellow), `Accent/700`.
- **Website:**
  - One `.btn` with modifiers `--cta`, `--primary`, `--secondary` and `--sm`.
  - Hover, `:active` and `:focus-visible` follow the variants exactly.
  - `:disabled` uses the disabled tokens.

**Title + body pattern**
- Wherever a title sits on a body text, the two are grouped with a 4px gap (`Spacing/Gap/Text/sm`). This matches node 91:200.
- Applied through the Title + body component, plus 6 new groups and 15 existing pairs re-gapped.
- **Website:** a `.title-body { display: grid; gap: var(--spacing-gap-text-sm); }` utility, applied to tiles, cards, steps, menu links and the pricing band.

**Pricing**
- The pricing section (price, unit, included list) is removed.
- In its place is a small band: "Pricing that fits your setup" / "Every Spind is priced for your sites, devices and use cases, so we put together your offer after a short call." with a CTA "Book a call".
- The mega menu feature card now says "Pricing that fits your setup / Priced for your sites, devices and use cases. / Talk to us about pricing".
- **Business case calculator:** it now shows **IT time saved** instead of money.
  - The "IT cost per hour (EUR)" input is removed. The remaining inputs are lockers, handovers per locker per month, IT minutes today and IT minutes with Spind.
  - Results per month:
    - IT time today = lockers × handovers × minutes today ÷ 60 (20 h)
    - IT time with Spind = lockers × handovers × minutes with Spind ÷ 60 (2 h)
    - Handovers per month (40)
  - Big number: "IT time saved", 18 h, "back for real IT work every month".
  - Note: "Estimate from your inputs, your offer is tailored to your sites and devices after a short call."
  - The mega menu card now reads "See how much IT time Spind saves / Put in your own numbers and see the hours your IT team gets back."
  - **Website:** remove the fee and EUR maths from `src/scripts/calc.ts`. Show hours only, rounded to whole hours.
- **Website:** remove the price from `site.ts` and Pricing.astro. "Pricing" in the nav links to the new band.

**Language selector**
- German flag, "DE" and a chevron, right after Pricing in the header.
- **Website:** a small dropdown (DE / EN). The language menu itself still needs designing.

**Body font**
- IBM Plex Sans is replaced by **Hanken Grotesk**:
  - Body styles: Light
  - UI/Nav and labels: Regular
- **Website:** self-host Hanken Grotesk 300 and 400.

**Other changes you made in Figma (noted so we build them)**
- The FAQ title is now "FAQ".
- The Contact section background is now `Surface/Neutral/Darkest` instead of blue.

#### 2026-11-24 · Round 3: space hero band, page grain, copyright

**Hero band** (rectangle `band`, 31:4, at the top of the home hero)
- **Mesh shader:** the Mesh gradient shader fill stays as the base, with all 16 colour points set to `Ice/1100` #0D1015, so it's an even dark.
  - Strong colours inside the mesh render as visible steps and green-black blobs, so the glows live in separate layers on top.
- **Glows:** three radial gradient layers on top of the shader, Normal blend, soft falloff (alpha × (1 − t)^2.2):
  - Indigo #5757F5 (LISSA action) at 55%: centre 72% / 25%, radius 34% × 130% of the band.
  - `Blue/700` #0052AD at 60%: centre 22% / 95%, radius 30% × 120%.
  - `Blue/600` #0066D6 at 25%: centre 48% / 60%, radius 16% × 70%.
- **Effects:** two Noise effects (white, size 0.5):
  - Dither: 6% opacity, density 0.9. It hides banding in the dark gradient.
  - Stars: 50% opacity, density 0.03. Sparse star specks.
- **Website:** build it in CSS on `.hero::before`:
  ```css
  background:
    radial-gradient(34% 130% at 72% 25%, rgb(87 87 245 / .55), transparent 70%),
    radial-gradient(30% 120% at 22% 95%, color-mix(in srgb, var(--blue-700) 60%, transparent), transparent 70%),
    radial-gradient(16% 70% at 48% 60%, color-mix(in srgb, var(--blue-600) 25%, transparent), transparent 70%),
    var(--ice-1100);
  ```
  Add a small SVG noise overlay: white, 6% for the dither plus a sparse star layer.
- **CTA colour decided:** indigo #5757F5 with white text. This replaces the round 2 lime.
  - New primitives: `Indigo/Default` #5757F5 (`--indigo-500`) and `Indigo/600` #4343D9 (`--indigo-600`, hover).
  - Alias `Accent/default` → `Indigo/Default` and `Accent/600` → `Indigo/600`.
  - Mapped `Text/Colors/CTA/Default` and `Icon/CTA/Default` → `Neutral/white`.
  - White on #5757F5 has 5.1:1 contrast, which passes AA.
  - The hero "Book a call" button (14:2294) is linked to the CTA tokens again. It was a hand-set #9929EA.
  - The `Lime/*` primitives are unused now and can be deleted.

**Page grain**
- **Figma:** a locked rectangle `background grain` sits behind every page frame:
  - Fill: `Surface/Neutral/Page`.
  - Noise: monotone #161A21 (`Ice/1000`) at 7%, size 0.5, density 0.45. Small, fine dots.
  - It sits under the square grid. Contact and footer cover it.
- **Website:**
  - Replace the current `body::after` grain, which sits over everything at 4% with coarser dots, with a background-only grain under the grid lines.
  - Use small dots: an SVG feTurbulence `baseFrequency ≈ 1.2`, tile 120px, about 7% opacity.

**Copyright**
- The footer bottom line now reads: "© 2026 Cimet. All rights reserved. Spind and LISSA Asset are products of Cimet." This is on all 4 page footers.
- **Website:** `site.ts` footer copyright string, with the year from `new Date().getFullYear()`.

#### 2026-11-24 · Round 2: CTA colour, grid, nav, use case pages, body font

**CTA colour (new tokens)**
- **Primitive:** `Lime/Default` #F6FA70 and `Lime/600` #E6EB4F (hover).
- **Alias:** `Accent/default` and `Accent/600`.
- **Mapped:**
  - `Surface/CTA/Default` → `--surface-cta-default`
  - `Surface/CTA/Hover` → `--surface-cta-hover`
  - `Text/Colors/CTA/Default` → `--text-cta-default`, which is Neutral/black
  - `Icon/CTA/Default` → `--icon-cta-default`, also black
- **Applied to:** every "button primary", every "button header" (including the home header, previously white) and the video play button.
- **To change the CTA colour later:** change `Lime/Default` only.
- **Website:**
  - `.btn--primary`, `.btn--mark` and the header CTA all use the CTA tokens.
  - Hover uses `--surface-cta-hover`.
  - The arrow glyph is black too.
- Blue stays the brand colour for links, active states, the contact band and illustrations.

**Background square grid**
- **Token:** `Border/Neutral/Grid` → Alias `Neutral/grid` → Primitive `Ice/1000-10`, which is #161A21 at 10%.
- **Figma:**
  - A locked vector `background grid` sits behind every page frame: 100px squares, 0.5px lines, vertical lines at x = 20, 120 … 1420, horizontal lines every 100px from the top.
  - It's 20000px tall, pinned to the top and clipped by the frame, so it never stretches when sections change.
  - Only Contact and Footer have solid backgrounds that cover it. Tiles cover it as before.
- **Website:** in `body::before`, the line colour becomes `var(--border-neutral-grid)`, replacing the current `color-mix(--line 38%)`, which is nearly invisible now.

**FAQ pluses**
- All FAQ pluses are now 32px Geist Medium, 32px line height. The toggle box is 32 × 32 with no stroke.
- **Website:** `.pm` is 32px and `.pm::before` uses font-size 32px / line-height 32px.

**Video section moved**
- The `video` section now sits at the end of the home page, between FAQ and Contact.
- The hero "See how it works" button (14:2297) has a prototype link that scrolls to it.
- **Website:** "See how it works" links to `#video`, and the video section gets `id="video"`.

**Navigation**
- "Resources" is removed from the header nav on every page, and the "Mega menu / Resources" frame is deleted.
- "Solutions" is renamed "Use cases" in the header nav, the mega menu ("Mega menu / Use cases") and the footer column title.
- **Footer:**
  - The Resources column is removed from every footer.
  - The footer now has 3 link columns (Product, Use cases, Legal), each 200px, starting at column 7 (x = 720) so the last one ends on the right container edge.
  - The pages behind the old Resources links (rollout checklist, customer stories) stay live but aren't linked from the nav anymore.
- **Website:**
  - Rename the routes `/solutions/*` → `/use-cases/*`, with redirects from the old URLs.
  - Remove the Resources dropdown.
  - Rename the nav labels in `site.ts`.

**Use case page template**
- **Frame:** "Spind website / Use case template (example: Faulty device swap)" (58:8). It was the Solution page.
- **Sections now:** header, hero, What it looks like today, How it works with Spind, More use cases, contact, footer.
- **Removed as clutter:** "What changes" (benefits) and "Questions about this" (FAQ).
- "More solutions" is renamed "More use cases".
- **Website:** one template, with one page per use case from `site.ts`:
  - New device pickup
  - Faulty device swap
  - EOL rollout
  - Onboarding
  - Offboarding return
  - Multi-site IT
- **Content note:**
  - Spind's main promise is that a swap device is always there.
  - IT runs **Fill**, **Empty** and **Swap** in LISSA Asset.
  - Employees find the device they need in the drawer.
  - The company orders the devices itself.
  - Integrations with logistics and service partners are coming. Waiting for details from Pera.

**Body font**
- Niramit is replaced by **IBM Plex Sans**:
  - Body/Default and Body/Small → Light
  - UI/Nav, UI/Label and UI/Label Small → Regular
- Headings stay Geist.
- **Website:**
  - Self-host IBM Plex Sans 300 and 400 (woff2).
  - Set `--font-body: 'IBM Plex Sans', …`.
  - Remove the Niramit files.

#### 2026-11-24 · Video placeholder section (home)
- **Figma:** frame `video` (node 86:227). It moved to the end of the page in round 2, between FAQ and Contact.
- **Layout:** same as other sections, with the section head on top (title on the left, intro at column 9, 4 columns wide). Below it is a 16:9 player, 1200 × 675, using all 12 columns.
- **Player placeholder:**
  - Background: `Surface/Neutral/Dark`.
  - Round play button, 96px: `Surface/Action/Default` with a white play icon (`Icon/Neutral/OnSurface`).
  - Caption "Video placeholder · 16:9 · 1200 × 675" in UI/Label, colour `Text/Colors/Neutral/Decorative`.
- **Spacing:** section padding 0 / Margin / Padding-Section-xl, player gap `Spacing/Gap/General/Object/md`.
- **Copy:**
  - Title: See Spind in action
  - Intro: A short film shows how an employee picks up a device in a minute and how IT sees every step in LISSA Asset.
- **Website notes:**
  - Build it as a component that takes a video URL and a poster image.
  - Until the video exists, show the placeholder.
  - The play button needs an accessible label ("Play the Spind video").
  - Don't autoplay. Respect reduced motion.

#### 2026-11-24 · Go live in 12 weeks section (home)
- **Figma:** frame `go live` (node 86:180), between Pricing and FAQ.
- **Layout:** the section head, then one row of 4 tiles (3 columns each, 300 × 200), built the same way as the Problem tiles.
- **Each tile:**
  - Label (UI/Label, `Text/Colors/Action/Default`)
  - H4 title
  - Body (Body/Default)
  - Tile gap `Spacing/Gap/Text/lg`
- **Copy** (draft, needs your check):
  - Title: Go live in 12 weeks
  - Intro: From the first call to the first employee opening a drawer, we plan, connect and install everything together with your IT team in three months.
  - Weeks 1–2 · Plan · We map your sites, devices and handover flows in one workshop.
  - Weeks 3–6 · Connect · We link Spind to LISSA Asset, your sign-in and your service desk.
  - Weeks 7–10 · Prepare · We build your locker, set up the drawers and train your team.
  - Weeks 11–12 · Go live · Our field partner installs Spind and runs the first handovers with you.
- **Open question:** should "Go live in 12 weeks" also appear as a short line in the hero or next to the pricing CTA?


### 2026-11-24 · Tokens, palette, grid, CTA copy (built the same day)
- **Variables:**
  - Collections Primitive → Alias → Mapped, copied from the OLD Design System structure.
  - Each variable's Web code syntax is the CSS name used in `src/styles/tokens.css`.
- **Palette:**
  - Strong blue `#0079FF` is the primary.
  - The neutrals are "Ice" greys with a faint blue tint.
  - The yellow mark and yellow buttons are now blue.
  - LISSA mockup colours are left as their own paint styles.
- **Grid:**
  - Grid style "Grid/Desktop 12 col": 12 × 100px columns, 120px margin (`Spacing/Margin`), no gutter.
  - Applied to all page frames.
- **Alignment fixes:**
  - FAQ: gap is now one column.
  - Section intros start at column 9.
  - How it works: steps take 6 columns, the stage 5.
  - Contact: 500 / 700, with section padding 100.
  - Footer links: 4 × 200 starting at column 5.
  - Header: 84px.
  - Hero band: dark graphite.
- **Copy:** "Book a demo" is now "Book a call" everywhere, including the form email subject.
- **FAQ toggle:** plain plus, no box or stroke. When open, it rotates and turns blue.
- **Still to tidy in Figma:** the old paint styles (Brand/*, Neutral/*, Navy/*, Overlay/*) are unused and can be deleted. Keep LISSA/*.

## 2026-11-24 — code-only changes (not yet in Figma)
- Template pages: removed the "What it looks like today" section.
- Contact form: "Number of sites" counter with down/up steppers (Figma 105:1452); blue glow behind the form section.
- Calculator and form moved to their own pages: /business-case and /contact. Calculator uses the same dark glow band as the form; "Check it with us" is the yellow CTA.
- Today vs With Spind: redesigned as paired rows with hover/focus state (strike-through, yellow accent bar, arrow badge).
- FAQ plus drawn with thin 1.5px lines. Video play button 128px, new poster image (Figma 86:227).
- Footer matched to Figma 97:541: big S at 124px from the top (34px left of the container, cut by the bottom edge), light 300 bottom line, Cimet links open in a new tab.
- Glows: no glow at rest on any dark background. On hover a bigger mouse-following blue glow (min 1000px circle) appears on the home hero, template heroes, contact and business case pages, and the footer.
- Customer story page: the dark hero now runs behind the top half of the three metric cards; the facts widget (Industry, Sites, Lockers, Solutions) is a white card on the page background.
- Today vs With Spind: the "With Spind" side is black (Surface/Neutral/Darkest) instead of indigo; hover lifts it to Surface/Neutral/Dark.
- "Built to save time and increase efficiency": each use case card has its own nav icon (same Icon/* set as the mega menu) in a 48px washed square. Hover: card lifts 4px, washed fill + blue frame, icon box turns blue, tilts and the icon redraws, title turns blue, arrow slides in, blue line runs along the bottom.
- Motion across the site: reveals rise with a blur-in, line icons draw themselves in, hover cards get a faint cursor-following grey spotlight and a bigger lift, yellow CTAs get a light sweep, mega menu icons tilt and redraw on hover. All off with reduced motion.
- "More use cases" on use case pages now uses the same Use case card as the home page (own icon, same hover and animations): one shared component, `UseCaseCard.astro`.
- Locker drawing (all lockers on the site): master module redesigned after Figma 105:1457 — one central touch screen (rounded, dark bezel, soft screen glow, sheen) with a round badge reader on the left and a QR / camera scanner on the right. Bodies get a lit top-to-bottom gradient and a light crown strip, no feet or plinth (removed), soft floor shadow under the locker, "SPIND" mark on the service panel. Ideas taken from Cora's deck: front view with real hardware details and depth.
- New home section "Connected to the tools you already run" (#integrations, after Platform) + "Integrations" in the Product menu and footer: dark hub (Spind + LISSA Asset, animated rings) and four cards — LISSA Asset, your sign-in, your service desk, logistics and service partners. Copy stays generic until Pera confirms partners and systems.
- Glows: darker navy (Blue/800 → Blue/900) instead of bright Blue/500, closer to the dark backgrounds. Pricing band now also gets the hover glow.
- Secondary buttons are outlined (transparent fill, dark outline on light, white outline on dark), fill slides in on hover.
- How it works (Figma 31:222): title "From request to device in 4 steps"; 600px steps list on the left (122px rows, number Geist 31/44 light, bold white on the active blue row), locker centred in the remaining space, no progress bar. Steps advance every 3.2s while in view; hover, focus or click shows a step.
- Hover rule for the whole site: fill only. No borders/frames, no lifting, no rotating or scaling icons, no sliding arrows. Applies to tiles, use case cards, integration cards, story cards, mega menu icons, button arrows, video play button.
- Today vs With Spind: arrows on the seam are always yellow with a dark arrow, step numbers removed, header reads "With" + the Spind logo (same SVG as the header).
- Locker floor shadow reduced to a thin contact shadow; the big drop shadows under the hero, module and use case lockers are removed.
- Favicon: yellow S (#FFD369 with dark mark).
- New page /integrations for enterprise buyers: hero, landscape map (your systems → LISSA Asset → Spind lockers), systems we connect (ERP, ITSM, identity, HR, endpoint, partners, with example products), how we connect (REST API, events/webhooks, SSO, file import), security band, Go live, integration FAQ, CTA. Product menu "Integrations" and the home section's "See all integrations" button link to it. All system names and security claims need Pera's confirmation.
- Typography: every font weight on the website is one step bolder (body Hanken Grotesk 300→400, 400→500; titles and UI Geist 500→600, 600→700, 700→800). Fonts loaded: Geist 600/700/800, Hanken Grotesk 400/500. The LISSA Asset mockup (Inter) is unchanged, since it mirrors the product UI.
- Header: menu items get no underline on hover or when their dropdown is open (colour change only; the current-section indicator stays). The language selector is a light filled box (flag, code, chevron), 36px tall, its dropdown opens below it.
- Lockers: no hover effect anywhere (no drawer opens near the cursor, modules no longer dim when hovering the locker or its labels; labels still work on click/focus). Every locker is drawn 20% smaller: hero 640px instead of 800 (dark band shortened to match), Modules locker and labels 80% width, use case heroes 384px, How it works stage 400px.
- Layout system (whole site, after the Chainlink reference): the square background grid is gone. The site now reads as one cabinet of drawers: two hairline rails run the full page height on the container edges (on-dark lines through dark heroes, bands and footer, and around the header). Every section starts with a drawer label strip — 48px, hairlines above and below, 6px blue square + Geist Mono caps (13px, 8% tracking) — then the title. Section heads and dark-surface content are inset 24px from the rails. Labels live in `site.ts` → `sectionLabels`.
- Mega menu, drawer style: white panel exactly the container width, three equal columns split by hairlines, each with the same mono label strip (Spind locker / LISSA Asset / Video, Device lifecycle / People and sites / Business case). Items: plain line icon, 18px title, description; hover = light blue fill, title and icon turn blue. The feature card sits in the third column. The open menu item is boxed between two hairlines (no underline).
- New font: Geist Mono 500 (labels only).
- Drawer frame refinements: all frame lines (rails, label strips, header edges, mega menu columns and edges, open menu item box) are Ice/1000 at 15% (white at 15% on dark) — tokens `--line` / `--line-ondark`. Rails are now drawn on the page body, so they land exactly on the container edges (were half a pixel off next to the header and menu). One shared vertical alignment line 24px inside the left rail: logo, label squares, section titles, mega menu icons and the feature card all start on it. Header menu items (Product, Use cases) are Hanken Grotesk 600; label strips Geist Mono 600. The customer logo strip now scrolls inside the rails.
- Open menu item: light blue fill instead of side lines (the side lines could not line up with the menu columns). Label strips (FAQ, ROLLOUT, …) and menu column labels are black (Text/Neutral/Headings). Tile padding is 24px at every width, so section titles, label squares and tile text share the same left line on smaller screens too (they drifted to ~18px below 1280).
- Grid relationships (after the second Chainlink reference): the page outside the rails is white; every section is a light panel (Surface/Neutral/Page) between the rails, closed top and bottom by hairlines that run the full screen width, so they cross the rails. Between two panels is a white spacer strip (40px mobile / 64px desktop) — the "gap between drawers". One inset token `--inset` (20px mobile / 40px desktop) sets the distance from the rails to the content: logo, header items, label text, section titles, tiles, mega menu labels and icons all start on it. Label strips still run rail to rail. Tile grids use fractional columns so they fit the inset panel.
- Grid on every block of every page: each top-level block (heroes, dark bands, panels, footer edge) now closes with a full-width hairline, so every section has rails left and right and lines top and bottom. Blocks that were outside the system now use it: the customer logo strip (a panel; logos scroll rail to rail), the customer stories list, the customer story body and the legal pages (each with its own label strip). The checklist resource page (not linked in the nav) is unchanged.
- Header: open menu item is blue text only (no fill box, whose edges did not sit on the grid lines). Language box and Book a call are both exactly 44px tall with an 8px gap.
- Platform and Workflows moved off the home page to their own template pages: /platform (hero, LISSA Asset mockup, features, integrations, go live, FAQ) and /workflows (hero, use case cards + Today vs With Spind, how it works, go live, FAQ). Shared hero component `TemplateHero.astro` (same layout as the use case pages). Menu items Platform and Workflows link to the pages.
- Grid rules, final: (1) the two rails are drawn above every section, so they are always visible, also over dark bands; line colour Ice/400 at 30% reads on white and on dark. (2) Every block has two full-width lines: where it starts and where its content ends; the white spacer (40/64px) sits between that line and the next block's start line. Dark/hero blocks follow the same rule. (3) Content sits on the grid lines: card grids, comparison, story, integrations, video player, pricing band, mockup and locker figure run rail to rail and stand on the bottom line; text stays on the 40px inset.
- Mega menu icons use the same tile as the use case cards: 48px washed square with a 24px blue line icon; on hover the square turns blue and the icon redraws in white. The tile starts on the 40px inset line, like the label squares.
- How it works: the locker now sits in its own white box right next to the 4 steps (same height, same hairline frame as the step rows), instead of floating on the panel.
- How it works: the locker box uses the dark hero surface (Ice/1100 with grain and stars) and the same mouse-following blue glow on hover as the hero sections.
- Every horizontal grid line spans the whole screen: label strip lines, the header bottom line and the line above the Cimet copyright in the footer (was container width) now run edge to edge in the grid line colour.
- Buttons: every yellow CTA ends with an arrow on the right (header "Book a call" and the mobile menu CTA got one). On hover only the arrow animates — it slides out to the right and back in from the left (600ms); the label and the button stay still. Off with reduced motion.
- Title font trial: new "Fonts" dropdown in the header (2 columns of 5 + a feature card, not in the footer) with 10 hero-only pages at /fonts/<slug> (noindex). Each shows the home hero copy with one monospace title font: IBM Plex Mono, JetBrains Mono, Roboto Mono, Source Code Pro, Fira Code, Space Mono, DM Mono, Red Hat Mono, Martian Mono, Geist Mono (500, Space Mono 400). Body text stays Hanken Grotesk. List in site.ts → fontTrials.
- Title font decision: keep Geist. The Fonts menu and the 10 trial pages were removed, and the extra font packages uninstalled (Geist Mono stays for the label strips).
- Title font trial, round 2 (sans-serif, bold 700): Fonts dropdown again (not in the footer) with 10 hero-only pages at /fonts/<slug> (noindex): IBM Plex Sans, Inter, Archivo, Work Sans, Instrument Sans, Space Grotesk, Manrope, DM Sans, Plus Jakarta Sans, Sora. Only the hero title changes; body stays Hanken Grotesk.
- Title font decision: IBM Plex Sans. It replaces Geist everywhere Geist was used (titles, buttons, numbers, menu labels, locker screen text). Titles h1–h4 are Bold 700; UI text keeps its weights (Plex has no 800, so 800 → 700). Font trial menu and pages removed, other trial fonts and Geist uninstalled. Label strips stay Geist Mono, body stays Hanken Grotesk. Figma text styles still need the same switch.
- 2026-11-25 · Modules ("Built with respect to industry standards"): tile renamed "Drawer size example", hint "Hover a drawer to see what fits in it". Hovering any drawer on the locker draws a device in a drawer of that size in the dark tile and gives the matching device card its washed fill (the hovered drawer gets the blue fill). Results read "x mm spare left". Spacing is one value (--head-pad, 48px desktop): label strip line → title, title → module names, locker → tiles.
- 2026-11-25 · Sections no longer have their own fill: the light panel (Surface/Neutral/Page) and the shaded variant are gone, every section sits on the same white page. Lines and rails unchanged.
- 2026-11-25 · Integrations: cards are compact on desktop (≥1280px: icon beside the text, ~145px instead of 200px); subtitles 16px at 1.6 line height, 4px under the title; "See all integrations" is the yellow CTA.
- 2026-11-25 · "What IT teams say": cards rebuilt after Figma 122:1061 — logo top left, ↗ arrow top right, quote below (32px gaps), person (48px initials circle, name + role 16/28) at the bottom. Hovering the arrow fades in "Read full" next to it (nothing moves). First card blue, the other two white.
- 2026-11-25 · Customer logo strip: label strip reads "Trusted by IT teams in enterprises"; the "Trusted by IT teams in every industry" title is removed (also on /customers).
- 2026-11-25 · How it works, redesigned as timed tabs (no longer tied to scrolling or hover): four tabs in one row (Geist Mono number + IBM Plex title), a 2px blue line fills along the bottom of the active tab over 5s, then the next tab opens and it loops. Clicking a tab (or arrow keys) opens it and restarts its 5s. Below the tabs: the step's role (overline, blue), a 32px title and the text on the left; the locker on the dark surface on the right (5/7 split). Reduced motion: no auto-advance.
- 2026-11-25 · Integrations: cards smaller (20px padding, 40px icon, 18px title, 15px text). The green live dots are now "Available" pills in the overline type (Geist Mono caps, 11px, 8% tracking) on a light green fill, gently blinking. "Our application" and its subtitle sit right next to the Spind mark and its rings. LISSA card's "Read full" sits in the bottom-right corner.
- 2026-11-25 · Footer bottom line: left "Copyright © 2026 Cimet. All rights reserved.", right the sound toggle and "Spind is a product of [Cimet logo]", spread to both ends.
- 2026-11-25 · Platform "Features" cards now have icons (48px washed square, blue line icon; on hover the square turns blue): Live status (pulse), Capacity (grid), Requests (checklist), Code expiry (timer), Activity log (list), Maps (map). All other visible cards on the site already had icons (use case steps keep their numbers).
- 2026-11-25 · LISSA Asset mark uses the colours as supplied: indigo #5757F5 mark on a #EEEEFE tile. LISSA card hover: lavender fill #EEEEFE, title and "Read full" indigo; the tile turns indigo with a white mark.
- 2026-11-25 · Workflows page: "Today vs Spind" is its own section (label strip "Today vs Spind", title "What changes with Spind") instead of running straight on from "Built to save time and increase efficiency".
- 2026-11-25 · Mega menu items show only the name; the subtitle opens under it on hover/focus (always shown on touch screens).
- 2026-11-25 · All hover animations are faster: --dur-fast 300→120ms, --dur 500→180ms, icon redraw 700→300ms, CTA arrow 600→300ms, CTA sweep 700→350ms, LISSA mark wipe 520→260ms, drawer fill 400→150ms, comparison strike 450→200ms. Scroll reveals unchanged.
- 2026-11-25 · How it works: no auto-advance. Hovering a tab only fills it; clicking opens it, and only the clicked tab changes the text and the locker screen. The locker visual sits on a grey surface (Surface/Neutral/Page shade, Ice/75) instead of the dark space surface.
- 2026-11-25 · Locker drawing (every locker, incl. Modules): Otto, the first module, carries the real Spind logo (same as the header) on its service panel instead of the "SPIND" text.
- 2026-11-25 · Integrations: "Available" pills made clearer: 13px Geist Mono caps (exact overline size), green fill #DDF3E8 with a hairline #9FD8BC, text #17663F, 8px dot blinking on/off every second.
- 2026-11-25 · Page background trial: white with 5% less lightness, #EEF2F6 (hsl 213 30% 95%, token --surface-neutral-canvas), under the grain. Cards and tiles stay white; header uses the same grey, the language box is white.
- 2026-11-26 · Built straight in code (round with Pera's "Integration proposal and four use cases" document); Figma still needs the same changes:
  - **German translation**: whole site in English (/) and German (/de/). Copy in `src/content/site.ts` (EN) and `site.de.ts` (DE); pages read the language from the URL. hreflang links, German share cover.
  - **Language selector**: flags removed. Geist Mono code (EN/DE) in a 44px hairline box with chevron; menu is a white hairline panel, current language blue with the square bullet. Mobile: two-cell EN | DE switch under a "Language" label.
  - **Anonymized customers**: logo ribbon and mock logos removed everywhere. Stories are Pera's four sample cases (logistics network 12 sites, hospital network 3 shifts, mid-sized company 600 employees, campus with 10 companies), each shown with an industry icon tile + description. Quotes signed by role only. Lorem ipsum removed. App mockup uses neutral locker names and "IT Admin".
  - **Self-service at the locker**: How it works is Request (app, Teams or walk up) → Identify (RFID badge, QR or PIN) → Open (take the new device, leave the old one) → Tracked. Same in hero, FAQ and the swap use case.
  - **Use cases**: New device pickup removed (redirects to Faulty device swap). New: Temporary devices (loan for a project) and Lost device (block via MDM, replacement same day).
  - **Mega menu**: every item 72px tall with icon and text centred, at rest and on hover; subtitle 2px under the title; all menus share one height (room for 4 items), so nothing grows on hover.
  - **Go live in 8 weeks**: Plan week 1, Connect week 2, Prepare weeks 3–6, Go live weeks 7–8.
  - **Calculator**: "IT minutes with Spind" slider removed, fixed 10 min per handover (shown under "IT cost with Spind"); hourly cost starts at 45 €.
  - **Integrations**: status pills from Pera's table (Available / On request / Pilot) under each card's text (shared `StatusPill` component). Integrations page: LISSA Asset removed from the "Your systems" list, equal 56px boxes, connection lines 3px dashed in full blue, new "Roll it out in three stages" section, Locker access and Filling model tiles.
  - **Security**: ISO 27001 certified by TÜV Austria, tenant separation (Security band and FAQ).
  - **Modular**: Locker page "Build your own Spind, one module at a time"; FAQ "start with one module, grow".
  - **Metadata**: home title "Spind"; new 1200×630 share covers (EN/DE), Twitter tags, apple-touch icon, web manifest, structured data; canonical domain spind-8ty.pages.dev until SITE_URL is set.
  - **Forms**: placeholder text at 50% opacity site-wide; neutral placeholders (no names).
- 2026-11-26 · How it works shows only the part of the locker that changes: Otto's touch screen (white clay bezel, badge reader left, scanner right) built in HTML, large and crisp, with a caption (role + text) under it. Steps: New request → Badge, QR or PIN (badge, QR code, PIN dots) → Drawer 08 open (drawer map, progress) → Logged (green check). 3 s per step; the tab progress bar is yellow.
- 2026-11-26 · Highlight colour is yellow site-wide: selected text and the text cursor use the CTA yellow on light and dark surfaces. Screen accents in How it works are yellow too.
- 2026-11-26 · Case study cards: role and context lines sit tight (no gap, 24px lines). "Logistics network" → "Logistics company" (DE: Logistikunternehmen).
- 2026-11-26 · Language selector: no box. Mono code + chevron like the menu links; hover and open change the text colour only.
- 2026-11-26 · How it works: back to the whole 3D Spind (Otto + Lotte), zoomed in on its upper part: the touch screen near the centre, the top drawers beside it, the rest of the locker runs out of the frame and fades. The screen has no text in these steps (shapes only: title bars, arrow button, QR, PIN dots, drawer map, check), accents in yellow. Caption under the visual removed.
- 2026-11-26 · How it works: one locker only (Otto, the screen module), zoomed in on its upper part. Text-free screens built from the items of each step: Request = four device tiles (laptop, phone, headset, mouse), the phone picked in yellow, yellow go button; Identify = RFID badge with waves, QR code, PIN dots and keypad; Open = the picked phone → its drawer glowing yellow on the locker map, progress bar; Tracked = green check and a log of handovers (device icon per row, newest row yellow).
- 2026-11-27 · Built in code: footer "Case studies" links show only the type of business (Logistics company, Hospital network, Corporate office, Campus operator / DE: Logistikunternehmen, Klinikverbund, Unternehmenszentrale, Campus-Betreiber), no sites or company counts. The header menu keeps its longer labels. Case study facts card gets an "Employees" row under Industry (sample figures: 2,400 · 5,000 · 600 · 3,500 across all tenants, to confirm with Pera). "Size" is renamed "Setup" (DE "Betrieb"); the office story's setup is now "Office hours, IT on site" so it doesn't repeat the 600.
- 2026-11-27 · Built in code: card padding halved across the site. New tokens `--card-inset` / `--card-pad-block` = half of `--inset` / `--pad-block`: 12/12 on mobile, 20 sides / 16 top-bottom from 960px (was 24/24 and 40/32). Used by every tile and card: integration, use case, feature and story tiles, quote cards, home integrations hub and list, security items, pricing band, case study metrics, facts and big quote, rollout checklist phases. Section text, label strips, header, footer, FAQ rows and dark bands keep the full `--inset`, so card text now sits 20px in from the card edge instead of on the section title line. Integration tiles (Integrations page and "What it connects to"): the status pill moved up into the icon row, right-aligned and centred vertically on the 48px icon box; title, blue line and text follow underneath.
- 2026-11-27 · Built in code: home page Integrations cards use the same top row as the integration tiles: icon (or LISSA mark) on the left, status pill on the right, centred on the icon; title and text underneath. The cards are always icon-on-top now (the 1280px+ "icon beside the text" layout is gone) with 12px padding on every side.

- 2026-11-27 · Spind is a standalone product: new wordmark (frame + SPIND, from logoWordmark.svg) replaces the old logo with "by cimet" in the header, compare table, 3D locker and locker drawing. Cimet removed everywhere: footer reads "Copyright © 2026 Spind. All rights reserved." with no "product of" line or Cimet logo, structured data has no manufacturer, legal placeholders no longer name Cimet. Cimet logo files deleted.
- 2026-11-27 · Built in code (per Pera): Otto, the Master module, has drawers. Under the screen, readers and slot: 9 smartphone drawers (3 × 3) and one wide laptop drawer below them. The service panel with vents and key lock is gone; the small grey logo sits on the frame between the slot and the drawers. Applies to the 3D locker (home hero, template heroes, Locker page hero, How it works) and the flat drawing (Modules and sizes). Drawer numbering now starts on Otto (drawers 1–10). Figma still to update.
- 2026-11-30 · Built in code: How it works tab progress line is primary blue (Signal blue, 20% track) instead of the yellow highlight. New font token `--font-overline` in tokens.css (all font families live there: `--font-display`, `--font-body`, `--font-mono`, `--font-overline`). Overlines and uppercase labels (section overlines, drawer heads, template hero label, status pills, menu group titles, language code, who/chip labels, proof badges, log locker) now use it; trial font Space Grotesk 600 instead of Geist Mono. Numbers and times (step counters, timeline ruler, log times) stay on `--font-mono`. Figma still to update.
- 2026-11-30 · Built in code: card padding is 24px on both axes at every width (was 12/12 on mobile, 20 sides / 16 top-bottom from 960px). `--card-inset` and `--card-pad-block` both = `--spacing-padding-container-lg`, so every tile and card that uses them changes together: problem/feature/use case/story tiles, quote cards, security items, pricing band, integrations hub, action matrix cells, roadmap stages, partner call, integration map lanes, case study metrics, facts and big quote, rollout checklist phases. The home Integrations list items (were 8px) use the same tokens now. Figma still to update.
- 2026-11-30 · Built in code: body text line height is 140% of its font size at every width (16px text → 22.4px lines, 15px → 21px). Token `--lh-body: 1.4`; it no longer follows the grid unit (was 16–28px depending on width, 28px from 1280px). Body text that had its own line height now uses the token too: header menu feature text and mobile sub-links, footer, quote author lines, story metrics, business case hint and note, handover notes, integrations hub note and item text, module dimensions, partner and five-actions text, contact links, form status lines. Headings, labels, form fields and the LISSA app mock keep their own line heights. Figma still to update (Body/Default 16/28 → 16/140%).
- 2026-11-30 · Built in code: Contact page has no 3D phone visual any more.
- 2026-11-30 · Built in code, Integrations page redesign:
  - **How it fits together**: connection labels (Exchange data, Work at the locker, Requests, roles and log) in the heading colour instead of blue. "Our application" box shows the LISSA mark instead of the Spind S. "What it needs" removed from both lane cards. Chips (MDM, Service desk, Identity and SSO, HR system, Microsoft Teams; field service, service partner, couriers, suppliers) are full-width rows, and the chip lists and the locker sites stretch to fill their card's height. "Plants and warehouses" → "Warehouses" (DE: Lager).
  - **Systems we connect, in three stages**: three separate cards side by side (stacked on phones), no track line, no "Stage 1/2/3" labels; status pill sits under each system name.
  - **New small dark band** after the stages: label "Other systems", "Your system is not listed?", text, yellow CTA "Ask our integration team" (the CtaBand component, now with an optional label).
  - **Partners who work at your lockers**: a photo column and a list of the six partners (name and examples, no icons). Switches every 4 s with a blue progress line under the selected partner, pauses on hover or keyboard focus, click to pick. Caption on the photo: partner name and text. Photos are placeholders describing the shot; real ones go to public/images/partners/<key>.jpg.
  - **Every partner can work with Spind**: three cards with an illustration each (badge / QR / PIN opening drawer 04; the partner's request list in our application; partner system ⇄ our application via REST API and webhooks). Notes ("No software needed" …), chips and status pills removed.
  - **We are looking for partners worldwide**: intro text removed.
  - **Next step**: title "Map your partner systems with us" (DE: Skizzieren Sie Ihre Partnersysteme mit uns).
  - Microsoft Teams: every place that shows the Teams icon switches to the official logo once public/images/logos/microsoft-teams.svg exists (line icon until then).
  - Figma still to update.
- 2026-11-30 · Built in code: official Microsoft Teams logo (Microsoft's Fluent brand icon, teams_48x1.svg from res.cdn.office.net) at public/images/logos/microsoft-teams.svg, shown wherever Teams appears: home integrations, Integrations diagram and stages, Workflows, Temporary device and Lost device use cases (EN and DE). Figma still to update.
- 2026-11-30 · Built in code: case study pages have no industry mark ("Mid-sized company" with icon) on the right of the hero. Buttons use the body font (Hanken Grotesk 600) through a new `--font-button` token. The industry mark everywhere (quote cards, story cards, use case proof) is plain text in the body style, no icon square. Go live: the week ruler reads "Week 1 … Week 8" (DE "Woche"), and the per-phase week line is hidden where the ruler shows (kept on phones, where there is no ruler).
- 2026-11-30 · Built in code, home "The problem" redesigned after Rippling's feature cards: four cards, two per row, each opening with a grey stage holding a small snapshot instead of an icon (senior IT hours on handovers as bars per day; employee vs IT on-site days with no day in common; which sites have IT on site; a request at 06:12 while the service desk opens at 9:00), then title and one line. Figma still to update.
- 2026-11-30 · Built in code: use case cards ("More use cases") have a picture on the left that runs the full height of the card, edge to edge, and no icon. Until a photo exists at public/images/use-cases/<slug>.jpg, each shows a drawn scene in our colours (grey stage, white forms with a soft shadow, Signal blue accents): broken laptop swapped for a new one; phone with a return clock; lost phone → open drawer; staged boxes and a ready laptop; new hire with laptop and badge; laptop going back into a drawer; three sites linked to one point. Use case icons removed everywhere: header Use cases menu (Product items keep theirs) and the use case links on case study pages. Figma still to update.
- 2026-11-30 · Built in code: Go live in 8 weeks, desktop with a mouse: a phase's text shows only on hover (or keyboard focus). The hovered phase gets a 4px Signal blue line across its weeks, its dot turns blue, grows 1.5× with a soft blue ring, and the title turns blue. Touch screens and phones always show the text. Figma still to update.
- 2026-11-30 · Built in code: every use case has its own picture, a still render in the same clay look as the 3D heroes (white matte objects, soft shadows, blue floor accents, text-free blue screens with yellow badges), on a soft grey stage (Neutral/100, lighter in the middle). Faulty device swap: the broken laptop and its replacement with two blue arrows chasing round the pair. Temporary devices: the loan laptop (timer on screen) inside a dial of ticks, three quarters gone. Lost device: the phone dropped in lost mode, a magnifying glass over it, location pings. EOU rollout: a stack of old closed laptops, blue dots running to the new laptop with a check. Onboarding: laptop with the welcome screen, phone with the QR code and PIN, the badge. Offboarding return: the kit (laptop, phone being wiped, headset, charger) going back into an open, lit drawer. Multi-site IT: three Spind lockers linked by blue routes. The pictures are used everywhere a use case is listed: the "More use cases" cards (replacing the flat drawings), the header Use cases menu (64 × 48 beside each name, zoomed onto the subject) and the mobile menu (56 × 56), the use case links on case study pages, and the use case rows of the five-actions table on Workflows. New home section **Use cases** after How it works, title "One locker for every device handover" (DE: "Ein Locker für jede Geräteübergabe"): the seven use cases as cards with the picture on top (4:3), name and promise, 4 per row (2 on tablets and phones, name only on phones), and the dark Business case card with the yellow CTA as the eighth tile. A real photo at public/images/use-cases/<slug>.jpg still replaces a render. Renders: `src/scripts/usecase-stills.ts`, re-rendered and saved from the dev-only page /dev/stills. Figma still to update.
- 2026-11-30 · Built in code: every time and date on the site uses the body text style (Hanken Grotesk regular, body colour, even figures) instead of Geist Mono or the uppercase label type: activity log times on the use case pages (column 80 → 88px), the Go live week ruler ("Week 1 … Week 8", and each phase's weeks on phones), the "06:12" in the home Off-hours snapshot and its "Service desk opens at 9:00" pill. Step numbers stay on --font-mono.
- 2026-11-30 · Built in code: use case "What changes" is no longer split into "For your IT team" and "For employees". New title "What changes with Spind" (DE "Was sich mit Spind ändert"). One white card with six rows; each row pairs how it goes today (red cross) with how it goes with Spind (green check in a light green square), under a "Today" / "With Spind" head (red and green 6px squares; DE "Heute" / "Mit Spind"), split by a hairline from 640px; on phones each pair stacks, cross first. The six Spind points are the former three IT and three employee benefits; the six "today" points are new copy (EN and DE) for every use case. New colour tokens: --green-50/500/700, --success-*, --icon-status-success. Figma still to update.
- 2026-11-30 · Built in code: Integrations "Partners who work at your lockers" shows the real photos instead of the "Photo to come" placeholders: field service, service partner, couriers, suppliers, repair and your own IT (public/images/partners/<key>.jpg, 1264 × 848, 50–75 KB each, converted from the supplied PNGs, which are kept in src/assets/partners and not published). Photo descriptions (alt text) for couriers, suppliers and repair now describe the actual shots (EN and DE). Figma still to update.
- 2026-11-30 · Built in code: link cards (UseCaseCard: home Use cases, More use cases, More of the product) keep their white fill on hover and keyboard focus. Only the title turns blue and the arrow appears bottom right; no washed fill, no cursor spotlight, and the product cards' icon square no longer turns blue (the icon still redraws in place). Figma still to update (Use case card Hover state).
- 2026-11-30 · Built in code: header mega menu items have no hover fill any more (Product and Use cases). On hover or keyboard focus the name turns Signal blue and a blue → fades in at the right edge of the item (in its right padding, so the subtitle keeps its full width); Product items' icon tile stays washed (the icon still redraws). Use case items: the clay picture (64 × 48 at rest) grows on hover to the item's left, top and bottom edges, 4px short of each (92 × 64 on desktop); the text stays where it is. Figma still to update (Menu item Hover state).
- 2026-11-30 · Built in code: Integrations "Partners who work at your lockers": the white caption card (partner name and what they do) no longer sits on the photo, on desktop or phones. The photo shows on its own; the name and examples stay in the list beside it. Figma still to update.
- 2026-11-30 · Built in code, five patterns from Rippling (EOR, Payroll and customer story pages). New shared `PhotoSlot.astro`: shows public/images/<…>.jpg once it exists, until then a hatched placeholder with a camera icon, "Photo to come" and a description of the shot.
  - **Feature rows with a framed picture** (Rippling "Hire in days / Stay compliant / More control before payday"): Locker page, "What every Spind has on board". The four icon tiles became four rows: blue label (On Otto, RFID…), title and one line on one side, a framed photo on the grey stage on the other, sides swapping row by row (photo on top on phones). Photos go to public/images/locker/<screen|badge|qr|light>.jpg (placeholders until then). Component `FeatureRows.astro`.
  - **Accordion with a live view of the app** (Rippling AI section): Platform page, "What IT sees in our application". The six feature tiles became an accordion (icon, name, chevron; the open item shows its line and a blue edge) next to a grey stage with a small view of our application per feature, built in HTML with sample data: live drawer map with legend, capacity bars per module, request list with status pills, pickup code with its validity options, activity log, map with three sites and a search field. One open at a time, by click; views fade. Phones: the view above the list.
  - **Testimonial card with figures** (Rippling customer quote carousel): use case pages, "How IT teams use it". One card per story that uses the use case: customer type, quote, avatar + role + Example badge, two figures side by side (blue, hairline between), "Read the story" underlined; a photo on the right (public/images/customers/<story>.jpg, placeholder with the story headline until then). Several stories (faulty swap 3, temporary devices 2, multi-site 2): dots and two blue square arrows under the card, cards fade. The section-head link is gone (each card has its own).
  - **Inline expert banner** (Rippling "Get expert help when it matters"): use case pages, under the four steps of "How it works with Spind". Shaded tile: Pera's photo, "Talk to an expert" label, "Plan this use case with Pera" (DE "Planen Sie diesen Anwendungsfall mit Pera"), one line, blue "Book a call" on the right (photo above the text on phones). Component `ExpertBanner.astro`.
  - **Resources carousel** (Rippling "More insights for global teams"): home, new section "Resources · Plan your Spind rollout" after Go live. Six cards (Checklist, Calculator, Case studies, Guide, Video, Partner programme) with a dark image placeholder on top (public/images/resources/<key>.jpg), type, title and "Learn more" underlined; about three and a third visible, snapping. Under the row: a blue progress line and two square arrows (the back arrow fades out at the start). Hover: title and "Learn more" turn blue, no fill.
  - Figma still to update for all five.
- 2026-11-30 · Built in code: use case "What changes with Spind" marks lose their light red and light green squares; the red cross and green check stand on their own (icon only, same 28px slot so text alignment is unchanged). Figma still to update.
- 2026-11-30 · Built in code: the customer story card is gone from the use case pages (no case studies shown that way). Its layout lives on as a shared **Spotlight** component (`Spotlight.astro`), now used for Platform "Everyone sees only their own work": one card per role (Employees, IT team, Service partners, Companies on a shared site) with the role as label, what it does as the statement, how it gets in (icon + "Badge, QR code or PIN"…), "Sees" and "Opens" side by side in blue with a hairline between, a link (How a pickup works, What IT sees, How partners get access, Security and tenant separation) and a photo on the right. IT team and Service partners use the supplied partner photos (filling, partner); Employees and Companies show placeholders until public/images/roles/employee.jpg and tenant.jpg exist. Dots and square arrows switch roles, cards fade. Replaces the four role icon tiles. EN and DE. Figma still to update.
- 2026-11-30 · Built in code: Workflows "Five actions cover every use case": the use case rows show the name only (no clay picture), and the checkmarks are larger (20 → 26px, slightly heavier stroke). "Every handover runs through the same four steps": the "On request" pill (Microsoft Teams) and the "Pilot" pill (HR system) are removed; those two options show the label only. EN and DE. Figma still to update.
- 2026-12-01 · Built in code: 11 of the 12 generated images placed (no code change, the slots pick the files up by path). Locker page "What every Spind has on board": screen, badge, qr, light. Platform "Everyone sees only their own work": roles/employee and roles/tenant, so all four role cards now have photos. Home "Plan your Spind rollout": resource covers checklist, calculator, stories, integrations, partners. Still missing: resources/video.jpg (the Video card keeps its placeholder). Figma still to update with the same images.
- 2026-12-01 · Built in code: Go live timeline hover (desktop): the thick blue line of the last phase stops where the go live square begins instead of running over it; the hovered start square loses its light blue halo (fill + size only); the weeks the hovered phase covers turn blue in the week ruler above (e.g. Week 7 and Week 8 for Go live). Figma still to update.
- 2026-12-01 · Built in code: navigation Use cases menu goes back to icons: each use case gets the same 48px washed tile with a blue line icon as the Product menu (swap, temporary, lost, EOU rollout, onboarding, offboarding, multi-site), replacing the small clay renders and their grow-on-hover. Phone menu: the clay thumbnails are gone too, so use cases list like the Product items. Figma still to update.
- 2026-12-01 · Built in code: (1) Home "Plan your Spind rollout" renamed "Learn about our solution" (DE "Lernen Sie unsere Lösung kennen"); Video and Checklist cards removed (four cards left). The rollout checklist page (/resources/rollout-checklist, EN and DE) is deleted, and the Locker "What your site needs" section loses its "Rollout checklist" link. (2) Icons no longer redraw on hover (navigation menus and use case cards). New EOU rollout icon: a laptop inside a two-arrow refresh cycle. (3) Platform page: "Every site in one overview" section removed (page starts with What IT sees). (4) Home "Connected to the tools you already run": the dark card no longer talks about our application. New title "Every handover lands in your systems" with a line on sign-in, MDM, asset records and service desk, and a connecting visual: the yellow Spind mark in the middle, six systems (sign-in, MDM, asset records, service desk, Teams, field service) as dark outlined squares with white line icons, joined by hairline curves along which short yellow signals flow into Spind. Note and yellow button stay. (5) "What IT teams say": no fill on hover; only "Read full" appears and the quote turns blue. (6) Go live: phase names (Plan, Connect…) in the regular weight; on hover blue and bold, and the phase weeks in the ruler turn blue and bold. (7) Locker "What every Spind has on board": photos fill their half of each row edge to edge (no grey frame). Figma still to update.
- 2026-12-01 · Built in code: Locker "What every Spind has on board" loses its last row (Drawer lights), three rows left. Workflows "Every handover runs through the same four steps": option labels (In the app, In our application…) in the regular body weight instead of semibold; the Pilot and On request pills are gone (see the 2026-11-30 entry). Workflows "Five actions cover every use case" redesigned: each action column head holds its name, who does it (blue overline) and what it does, so the separate "Who does it" and "What it does" rows are gone and the body is one grid of the seven use cases (no pictures) against the five actions, under a stronger line. Used cells get a washed blue fill with a straight check (square ends, sharp corner, 22px), unused cells a short dash. Phones unchanged (definition list, then cards with chips). Figma still to update.
- 2026-12-01 · Built in code: contact and partner forms: the name field is labelled "Full name" (DE "Vollständiger Name"); the partner form said "Contact person". Figma still to update.
- 2026-12-01 · Built in code: "What changes with Spind" icons larger: use case pages, the red cross and green check 16 → 24px (stroke 2.4); home Compare, the today and Spind icons 20 → 28px. Use case "What it connects to": the small blue "Your system" / "Service partner" line is removed from the cards (icon, status, title and text stay). Figma still to update.
- 2026-12-01: Icon/eou-rollout redrawn: laptop (screen + base) with two swap arrows on the screen, replacing the refresh-arrows-around-laptop icon.
- 2026-12-01 · Built in code, site-wide review round (EN and DE). Figma still to update for all of it.
  - **Global**: people photos and placeholders are square (quotes, contact, case study quote). One checkmark everywhere, new `Check.astro`: Signal blue square with a white straight check; the cells and rows around it have no fill (Workflows actions table, use case "Recorded every time" and "What changes", Workflows Tracked step, Workflows compare). "Pilot" and "On request" pills are the same plain grey pill, no dot. Navigation: a click on the menu item that is already open does not close it during its first 2 s (hover opens it first, so that click used to shut it); it still closes on another item, Escape or moving away. Footer: under the logo a title "Plan your Spind with us" (DE "Planen Sie Ihren Spind mit uns"), one line and a yellow "Book a call". Every FAQ section: overline "FAQ", title "Frequently asked questions" (DE "Häufige Fragen").
  - **Home**: The problem title "Device handovers don't fit how companies work today" (DE "Geräteübergaben passen nicht mehr zur heutigen Arbeitsweise"); a picture at public/images/problem/<waste|hybrid|sites|offhours>.jpg replaces a card's snapshot once it exists (prompts 13–16 in docs/image-prompts.md). Faulty device swap render: the broken screen has a dark impact patch, bright thick cracks with branches and rings (also in the 3D hero). Integrations dark card: the Spind mark starts as a yellow outline and fills from the bottom one sixth per arriving signal (7.2 s round), stays full, empties. Learn about our solution: an arrow appears next to "Learn more" on card hover.
  - **Locker** Modules and sizes: modules stand apart (gap 36 at module width 200, labels follow), hovered drawer in the CTA blue.
  - **Platform** What IT sees: closed items grey with a black icon and regular weight, open item white, washed icon tile, semibold; items open in turn every 3 s (blue timer line along the open item; a click stops it; keyboard focus pauses). The view is one LISSA Asset window (icon rail with Smart Locker active, title, Smart Lockers / Recent Requests tabs) in LISSA's look (Inter, #F2F2F2, white 8px cards, indigo #5757F5, green counts): locker card with Available Slots and drawer map and Fill/Empty/Swap; capacity cards; Recent Requests table with coloured statuses; the "+ Fill" dialog with code and validity; activity table; locker search with sites.
  - **Workflows** How a handover runs: "IT sets how long each code stays valid" is a fourth option with a clock icon (note removed); card titles hold two lines on tablet and desktop so the lists line up.
  - **Integrations**: architecture hub shows the LISSA mark white on an indigo tile; "Employees open drawers with a badge, QR code or PIN." removed from the lockers card. Systems stages: LISSA Asset shows the logomark only (36px tile).
  - **Use case pages**: At a glance removed. How it works redesigned: number in a blue square on a dashed track running to the next card, role with a small icon tile, title and text at the bottom over a hairline. Activity log: the newest row Signal blue with white text; day and time in their own columns. What changes: "Today" / "With Spind" in the H3 title style, no coloured squares.
  - **Customers**: filters show counts; story cards have no pictures: figures (big blue values) on the grey stage, industry and setup, headline, the quote behind a blue bar, use case chips and "Read the story" (arrow on hover). Featured story: dark, full width, yellow figures in a column on the right. Two per row on tablets, three from 1100px.
  - **Case study pages**: use cases in the facts list show icons again (36px washed tile), facts are rows with even padding and hairlines; the quote card is dark with a yellow bar.
- 2026-12-01 · Built in code: home Integrations dark card: the fill-up animation of the Spind mark is removed; the mark is always filled (yellow) and the yellow signals keep flowing along the lines into it without pause (3.6 s, 600 ms apart). Figma still to update.
- 2026-12-01 · Built in code: home "Learn about our solution": "Learn more" is underlined only on card hover or keyboard focus (with the arrow); no underline at rest. Touch screens keep the underline. Figma still to update.
- 2026-12-01 · Built in code: contact page (EN and DE) shows no "Book a call" buttons: not in the header, the phone menu or the footer (the footer keeps its title and line). Figma still to update.
- 2026-12-01 · Built in code (EN and DE):
  - Navigation Product > Spind locker: "How it works" removed, "Become a partner" added (to /partners, new partners icon; DE "Partner werden"). The footer Product list follows. Menu icons are grey (grey tile, grey line icon) at rest and turn blue (washed blue tile, blue icon) on hover or focus.
  - Integrations "We are looking for partners worldwide" redesigned: the "Tell us in a few lines" column is gone. The six partner types are cards (blue icon tile, number 01–06, name, one line), three per row, two on tablets, one on phones; under them a dark band "One of these is your business? Tell us about it in a short form." with the yellow "Apply as a partner".
  - Use case "How it works": the dashed track lines and the role labels with icons are gone. Each card: blue number square, then title and text right under it, aligned to the top so the titles sit on one line (shorter cards leave space at the bottom).
  - Every checkmark is a green square (Green/500) with a white check (Check.astro and the home Problem "IT on site" flags).
  - Figma still to update.
- 2026-12-01 · Built in code: navigation menu icons back to blue (washed blue tile, blue icon); on hover or focus the tile inverts (Signal blue tile, white icon). Figma still to update.
- 2026-12-01 · Built in code: every icon line is 1px (token --icon-stroke 2px → 1px, non-scaling): menus, cards, use case and integration icons, checkmarks and crosses, Platform LISSA views, role cards, photo placeholders, the home integrations system icons and the accordion chevrons. Figma still to update (icon stroke 1px).
- 2026-12-01 · Built in code: navigation Case studies menu: the industry sections (Logistics, Healthcare, Office, Campus) are gone; one section "Case studies" (DE "Fallstudien") spans the two link columns with the four stories two per row, each named by the type of company only (Logistics company, Hospital network, Corporate office, Campus operator), no figures. The All stories card stays. Figma still to update.
- 2026-12-01 · Built in code: buttons inside dark feature cards fill the card width (label and arrow centred): home Use cases Business case card, the navigation feature cards (Video, Business case, All stories) and the home Integrations dark card. Bands (CTA band, Pricing, partner band) keep their own button width. Figma still to update.
- 2026-12-01 · Built in code: Go live timeline: once the timeline has played in, the week labels (and the phase points) go back at once when a phase is no longer hovered, no delayed fade-out. Figma: no change (prototype only).
- 2026-12-01 · Built in code: partner page (/partners, EN and DE): "Who we are looking for" and "What happens next" removed from the left column (label, title and intro stay). Form chips (What you offer, API): a checked chip shows a check before its label (1px, on the yellow fill). Figma still to update.
- 2026-12-01 · Built in code (trial): title font (--font-display, every heading, card title, menu label, figure) switched from IBM Plex Sans to Space Grotesk, the overline font (weights 500/600/700 loaded). IBM Plex stays loaded as fallback, so switching back is one token. Figma still to update if kept.
- 2026-12-01 · Built in code: Customers overview filter chips: the selected chip is primary blue (Signal blue #0066D6) with white text (count in white at 75 %), hover a step darker; was dark ink. Figma still to update.
- 2026-12-01 · Built in code (EN and DE): home "The problem" snapshots are animated. Each card plays a short story in a loop while it is on screen (cards that come into view together start about half a second apart, so the eye moves across them); off screen or in a hidden tab they stop, and they come back with a short fade to the first frame. Each card has its own kind of motion. Without JS or with reduced motion every card shows the story's last frame, which states the whole problem. Code: `sections/Problem.astro` (markup and CSS) and `scripts/problem-anim.ts` (timing).
  - **Talent waste** (new structure, replaces the bar chart): "Senior engineer · today" list. Three blue project rows (Network upgrade, Security audit, Cloud migration); grey handover rows cut in on top from the left one by one (New starter laptop 50 min, Phone swap 35 min, Laptop return 50 min), pushing the projects down and out. The meter "On handovers today" counts up to 2 h 15 min; the last project left turns washed blue and "Project" flips to "Postponed".
  - **Hybrid work**: header "Handover day" with "This week" / "Next week". A blue-outlined frame steps Mon to Fri over the Employee and IT rows (the day label turns blue), a red ✕ drops under each day, the status goes from "Searching…" (blue blinking square) to "No day in common" (red square). Then the week changes (cells switch in a left-to-right wave) and it searches again with the same result.
  - **Many sites** (new structure, replaces the list): label "Sites", counter "n waiting" on the right. A small map: headquarters is a blue square with "IT", Linz, Graz and Warehouse are white squares joined to it by dashed hairlines. Sites ping (two square rings grow out, the square turns dark, a red count badge pops in); a small blue square (IT) drives along the route to Graz, which turns blue with moving dashes and a "2 h drive" tag; on arrival Graz gets the green check while Linz (2) and Warehouse (1) keep waiting: "3 waiting".
  - **Off-hours**: a clock "Sat 06:10" above the card rolls minute by minute (digits slide up) to 06:12; the request "Laptop won't start" drops in with a short buzz; the pill "Service desk opens Mon 9:00" (red square) draws in from the left; the clock fast-forwards to 06:30 and the line under the request turns red: "Shift started without a laptop". DE: "Sa", "Service Desk öffnet Mo 9:00", "Schicht begonnen, ohne Laptop".
  - Small phones (under 400px): panels a little wider with 12px padding and a tighter week grid, so the German row name "Mitarbeitende" fits.
  - Figma still to update (frames for the first and last state of each card).
- 2026-12-01 · Built in code (EN and DE), five changes. Figma still to update for all of them.
  - **Integrations "Every partner can work with Spind, with or without software"**: the three illustrations are redrawn to fit three cards in a row (from 960px a card is about 230px; the old ones were cut off) and each plays a short story while on screen, like the home problem cards (shared engine `scripts/stories.ts`, stories in `scripts/levels-anim.ts`; reduced motion shows the last frame). Level 1: Badge, QR and PIN rows light up in turn (washed blue with a blue line), each with its own motion (NFC waves pulse, a blue scan line sweeps the code, the four PIN squares are typed in), the dashed arrow runs and one drawer of a small 2 x 3 locker turns blue; the label under it rolls to that drawer ("Drawer 04 open", DE "Fach 04 offen"). Level 2: our application with "Munich site" as a live feed, each request on two lines (action, drawer) with an Open / Done tag; new requests slide in on top with a washed blue flash, open ones turn Done. Level 3: stacked, partner system above our application, two dashed lines between (REST API down, Webhooks up, the dashes flow); a blue packet runs down, our application's icon gets a blue "1", then the green check, then a packet runs back up and the partner system gets the green check.
  - **Icons filled**: every icon in `content/icons.ts` (menus, use case and integration cards, workflows, locker, platform features, partner cards, case study pages, use case pain cards, the scene clock) is redrawn as a solid shape on the same 22px grid and with the same motifs: details inside a shape are cut out (screen lines, card text, globe meridians, the shield check), lines outside it are solid bars, arrows have solid triangular heads. Built with a small geometry helper (`content/icon-geometry.ts`). Quote avatars without a photo and the photo placeholders (camera) are filled too. Kept as lines: checkmarks and crosses, UI arrows and chevrons, and the icons inside the LISSA app mock.
  - **Customer stories (Customers overview)**: cards are simpler: no figure rows and no use case chips. Each card: industry and setup (overline), headline, the quote with who said it, "Read the story". The featured card stays dark and full width without its figure column. The story pages keep their figures.
  - **Overlines in their own font**: --font-overline is Geist Mono (600) again, so overlines, the section label strips (also on Impressum and the other legal pages) and uppercase labels differ from the titles (Space Grotesk). The `.label` eyebrows use it too. Impressum and Privacy section headings (Provider, Contact…) are set as overlines: Geist Mono 13px caps, 8% tracking, dark.
  - **Partner form chips** (What you offer, API): the chips fill the row in equal columns (three when they fit, fewer on narrow screens) and the check has a reserved slot, so ticking a chip changes nothing in the layout. Chip text 14px, 12px side padding, so "Field service partner" fits on one line.
- 2026-12-01 · Built in code (EN and DE). Figma still to update for all of it.
  - **Icons: Google Material Symbols, outlined, 1.5px** (replaces the filled icons of the entry above). Every icon on the site now comes from Google's Material Symbols (fonts.google.com/icons, Apache 2.0): Outlined style, weight 300 (1.5px lines at 24px), fill off, grade 0, optical size 24, fetched from Google's icon CDN as SVG and kept as path data in `content/icons.ts` (one place; viewBox 0 -960 960 960, `ICON_VIEWBOX`). Covers menus, use case, integration, partner and role cards, workflows, locker, platform features and the LISSA mock, use case pages, case studies, quote avatars, photo placeholders, and the UI glyphs: the check in the green square and in form chips, crosses (use case "Today", home problem days, compare), the compare and quote arrows, the contact form stepper chevrons. A few symbols that Google draws with solid parts were swapped for outline ones: globe = language, office and company = corporate_fare, campus = school, HR = group, service partner = person_apron, repair = change_circle, capacity = analytics. Remaining hand-drawn lines (accordion chevrons, illustration strokes) are 1.5px (--icon-stroke). Mapping (key → symbol) is in `content/icons.ts`.
  - **Navigation menus on narrow desktops (960 to 1279px)**: names were cut off with "…" (Use cases, Case studies, Modules and sizes, Become a partner) and the dark card buttons were clipped. Now names wrap to two lines instead of an ellipsis, items are compact there (40px icon tile, 12px gap, 16px name) and the hover subtitle is left out; the dark card has 16px margin and 20px padding so its button fits. From 1280px: as before, but names and subtitles wrap (up to two lines) instead of being cut off.
  - **How it works (phones)**: the four step tabs pushed the page wider than 320px screens (German "Protokolliert"). Below 480px each tab shows its number above the name, 16px name and padding, hyphenation on; the tab grid and the stage shrink to the container. Every page now fits 320px.
- 2026-12-01 · Built in code (EN and DE). Rule from now on: the navigation links only to pages; anything in it without its own page gets one and leaves the page it was a section of. Figma still to update.
  - **New page Security** (/security, /de/security; was the section /platform#security): dark copy-only hero ("Every handover secured, logged and in the EU", DE "Jede Übergabe gesichert, protokolliert und in der EU"), the security band (ISO 27001, audit trail, roles, tenant separation, data in the EU, security review support), security questions (where data is stored, several companies on one locker, plus "Who can see and open what?"), next step ("Bring your security questionnaire") and More of the product. Removed from the Platform page: the security band and those two questions. The Platform role card "Companies on a shared site" links to /security. More of the product lists Security too (four cards in one row on desktop).
  - **New page Video** (/video, /de/video; was the section #video at the bottom of the home page): dark copy-only hero ("See Spind in action"), the player under "A real pickup, start to finish" (DE "Eine echte Abholung, von Anfang bis Ende"), next step. Removed from the home page. The Product menu card "Watch the video" and the home hero's "See how it works" open /video.
  - **Platform "What IT sees in our application"**: every accordion item is white (closed ones were grey), the stage behind the LISSA window is lighter (Ice 75 instead of Ice 100). The open item shows a vertical progress bar on its left edge (3px: light blue track, the blue bar fills it top to bottom in 3 s while the items play on their own; full once an item was clicked), replacing the horizontal timer line at the bottom and the static blue edge.
- 2026-12-01 · Built in code (EN and DE): home "The problem" visuals redone as simple showcases (the detailed story loops of earlier today are gone): one big element and one motion per card, using the whole grey stage and running past its edges where that helps (the stage clips them). Motion only while on screen; reduced motion shows a still picture. Code: `sections/Problem.astro`, `scripts/problem-anim.ts`. Figma still to update.
  - **Talent waste**: a column of large handover tickets (washed blue icon tile, name, minutes: Laptop swap 45 min, New starter laptop 50 min, Phone pickup 30 min, Laptop return 40 min, Loan device 35 min) scrolls up without end, cut by the top and bottom of the stage.
  - **Hybrid work**: two white tiles, Office (building) and Home (house). The employee (dark square with a person icon, on the top edge) and IT (blue "IT" square, on the bottom edge) swap tiles every few seconds, sliding past each other, so they are never in the office at the same time.
  - **Many sites**: white site squares scattered over a map larger than the stage (running off the edges), one blue "IT" square in the middle; sites light up red with two square ripples, one after another; a few stay red (waiting).
  - **Off-hours**: a big clock: "SATURDAY", 06:12 in large body type (64px, 80px on desktop) rolling on minute by minute, and a white pill with a red square: "Service desk closed" (DE "Samstag", "Service Desk geschlossen").
- 2026-12-01 · Built in code (EN and DE): home "The problem" stages are lighter (Ice 50 instead of Ice 200). **Many sites** is now a small road map so it reads as a map: a light blue river across, roads (white with a grey edge) from headquarters (blue "IT" square) to named towns (Linz, Wels, Salzburg, Krems, Tulln, Eisenstadt, Graz, Steyr, Villach, Bratislava) and a few between neighbours; the map still runs past the stage edges and towns still light up red with a ripple. Figma still to update.
- 2026-12-01 · Built in code (EN and DE). Figma still to update.
  - **Platform "What IT sees in our application"**: the icon sits left of the name and the line (one text column), the line starts 8px under the name (was about 24px). The rows share the list's height, which matches the view on the right, each row's content centred.
  - **One stage colour behind screen mockups**: new token `--surface-neutral-stage` (Ice 100, #DAE1E9) used behind the Platform application view (was Ice 75, now a bit darker), the home How it works story (was Ice 200), the integration partners view (was Ice 200), the use case and customer story activity logs and the Locker feature rows (already Ice 100). The home problem cards keep their lighter stage.
- 2026-12-01 · Built in code (EN and DE): card backgrounds a step darker, from two tokens used on every page. `--surface-neutral-stage` (halfway between Ice 100 and Ice 200, about #CED6E0; was Ice 100) behind screen mockups (Platform application view, How it works story, integration partners, activity logs), photo slots, Locker feature rows and use case renders (render gradient now Ice 100 in the middle to the stage colour). New `--surface-neutral-showcase` (Ice 100) behind the small card showcases: home problem cards (were Ice 50) and integration levels cards (were Ice 200, now the same as the problem cards). Figma still to update.
- 2026-12-01 · Built in code: home problem "Many sites" map: roads are single 1px grey lines (Ice 300), no white road with a grey edge. Figma still to update.
- 2026-12-02 · Figma Slides pitch deck (deck PIkiyb1oUNabfN3BELRcVI) restyled in the website design system, 17 → 20 slides.
  - **System**: Ice canvas #EEF2F6 or dark Ice 1000 #161A21; hairline rails at x 120 / 1800 and hairlines at y 96 / 984 (Ice 400 at 30 %, white at 10 % on dark); overline strip on every slide (12px square, Signal blue on light, yellow on dark, Geist Mono SemiBold 20 caps 8 %); footer "Spind · Self-service device lockers for enterprise IT" and page number in Geist Mono 16. Titles Space Grotesk Bold 72/80 (−2 %), body Hanken Grotesk 28/40 Ice 600, labels Geist Mono SemiBold caps. Cards white, square corners, 1px Ice 400 30 % stroke; stages Ice 100; icons Material Symbols outlined in washed blue tiles; green check and red cross squares; yellow only on dark.
  - **Content from the website**: cover uses the home hero ("Devices available 24/7, without bothering the IT desk", dark band behind the locker); problem title and four cards; typical handover times on the "do the maths" slide; modules named Otto, Lotte, Bruno, Greta; How it works steps Request, Identify, Open, Tracked; use cases with the six 3D renders (EOU rollout, Faulty device swap, Temporary devices, Onboarding, Offboarding return, Multi-site IT); Today vs Spind copy; Platform items; rollout "live in 8 weeks" with a week bar.
  - **New slides**: 13 Integrations (three stages with status pills), 14 Security (dark, six items), 17 Business case (calculator defaults: 1 locker, 40 handovers, 30 → 10 min, €45/h → €600 saved per month, 13 h back).
  - Kept from the old deck: locker drawings, BVG and Wiener Stadtwerke logos and names, €590 price, photos (hands, technician, orange locker), contact. Contact slide is dark with Pera's photo and a yellow "Book a call".
- 2026-12-02 · Pitch deck anonymised like the site. Customers (16): BVG and Wiener Stadtwerke logos hidden (kept in the file, renamed "(hidden, anonymised)"), no names or cities; each card shows the employee figure large on the Ice 100 stage ("19,500+" / "17,000+ employees"), overline "Enterprise client", "Public transport operator" / "Municipal utility". Pricing (18): the €590 figure and VAT line are gone; title "Pricing that fits your setup" with the site's line, the included list stays, yellow label "Your offer after a short call".
- 2026-12-02 · Built in code (EN and DE): How it works (the four-step locker story) removed from the home page and moved to the Locker page, right after the hero. Home order now: hero, Problem, Use cases, Integrations, stories, Pricing, Go live, FAQ. The Platform "How a pickup works" link goes to /locker#how-it-works. Figma still to update.
- 2026-12-02 · Built in code (EN and DE): the Business case feature card in the Use cases menu gets the same mouse-following blue glow as the hero and footer (dark at rest, glow fades in on hover and follows the cursor), sized to the card (140 % of its width). Figma still to update.
- 2026-12-04 · Built in code (EN and DE): "faulty devices" is now singular "faulty device" across the English copy (field service tile, Empty action, faulty device swap pains and comparison, hospital story). Partner types on Integrations and the Become a partner form chips are now five services in this order: Field Services, Logistic Services, Repair Services, Staging Services, Erase Services (Reseller removed; Repair Services replaces Service partner). Figma still to update.
- 2026-12-04 · Built in code: the large faint SPIND logotype in the footer background fades out from top to bottom (gradient mask, fully visible at the top, gone at about 80 % of its height), so it melts into the footer instead of being cut off. Figma still to update.
- 2026-12-04 · Built in code: the blue SPIND logomark in the footer is 40 % smaller (100 × 111 → 60 × 67 px). Figma still to update.
- 2026-12-04 · Built in code: footer page links have a bigger vertical gap (4 → 8 px, spacing/gap/text/md). Figma still to update.
- 2026-12-04 · Built in code (EN and DE): copy consistency pass. **Use case** "Temporary devices" is now singular "Temporary device" (DE "Leihgerät") in the menu, cards, breadcrumb and title, like the other use cases; the hospital story says "loan devices" in its body. **Step names** are verbs everywhere: Request, Identify, Open, **Track** (was Tracked; DE Protokollieren) on the Locker How it works and the Workflows anatomy. **Platform roles** in the singular: Employee, IT team, Service partner, Company on a shared site. **Integration systems** in the singular with one name each, the same on Home and Integrations: Badge, QR or PIN; Endpoint management (short MDM); HR system; ITSM and service desk; Chat app; AI assistant. **Services at the locker** in the singular: Courier service, Device supplier, Repair and refurbishment, Your own IT team (texts follow). Partner levels say "the partner" instead of "they". "Read full" links now read "Read more". Faulty device swap says "faulty device" (not "broken") and "the next replacement" (not "a new replacement"). Form errors say what failed: "Your request could not be sent. Please email us directly." Figma still to update.
- 2026-12-22 · Built in code (EN and DE): new error texts on the contact and partner forms for disposable email addresses, email domains that can't receive email, and forms sent too fast. Contact form field errors now wrap onto a second line instead of being cut off. Figma still to update.
- 2026-12-22 · Built in code (EN and DE): every 2D animation on the site reworked into one motion language ("drawer mechanics": things move in steps and click into place with a small overshoot, then rest; Signal blue marks what is happening now; red squares are what is still waiting; each card has one idea and one mover; every loop runs only while it is on screen and shows a still frame with reduced motion). **Home, The problem:** *Expert time lost* is a ticket queue that steps up one ticket at a time, the ticket in work is white with a blue icon and a blue line filling along its bottom edge; *Hybrid work* shows the week Mon to Fri between Office and Home, the employee and IT squares hop from side to side and are almost never in the same place; *Many sites* shows one blue IT square driving from the head office to a town that calls (the town turns red, then gets a blue edge when IT has been there) while other towns keep waiting; *Off-hours* is a clock whose digits spin to the next moment (Saturday 06:12, Sunday 14:05, Tuesday 22:47, Thursday 05:38) and the "Service desk closed" sign shakes its head each time. **Home, Integrations network:** one system after another lights yellow and sends a signal along its line to the SPIND mark, which answers with a square ripple. **Home, Go live timeline:** each point pops as the line passes, the go live square lands with a small bounce and keeps a slow square ripple. **Status pill "Available":** the blinking dot is now a dot that sends out a slow ring. **Activity log card (use case and customer pages):** entries are logged one after another, the blue "newest" bar travels down the list from entry to entry, the green dot pings with each entry; it plays once and ends on the same picture as before. **Integrations page:** the map's dashed lines are solid tracks with small blue squares travelling in the direction of the data; *Level 1* one key tile rolls through PIN, Badge and QR, a signal runs along the wire and a different drawer pops open each time; *Level 2* requests step down a feed, the new one arrives as Open and turns into a green Done; *Level 3* a request packet goes down the REST API line, the application counts it and confirms, a webhook packet goes back up and the partner system confirms; the "Who works at your lockers" photos open from the left like a drawer instead of fading. **Platform:** each feature view builds itself once when it is opened (Live status: drawers appear in a wave, one is taken and the free count rolls from 14 to 13; Capacity: bars grow; Requests: a new request lands on top; Pickup: the code is typed digit by digit; Activity: entries arrive one by one; Sites: a ring on the selected site); the roles carousel opens the new photo over the old one and brings the text in line by line, so two texts never overlap. Figma still to update (motion specs).
- 2026-12-25 · Built in code (EN and DE): Integrations "Who works at your lockers": the photos for Your service provider, Courier service and Repair and refurbishment are cropped towards the person (right, left, left) instead of the middle, so nobody is cut off. Figma still to update.
