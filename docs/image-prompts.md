# Image prompts for the Spind website

Prompts for an image model (ChatGPT / GPT‑image, Gemini / Imagen, Midjourney, Firefly…) to fill the 12 photo slots that show "Photo to come" on the site today. Every prompt is **self‑contained**: copy one block, paste it, generate. The model needs no other context.

**After generating:** save as JPG at the path given (or hand the files over in any size, PNG or JPG, and they get converted and placed). The site picks a file up automatically at that path on the next deploy; until then the placeholder stays.

**Status (2026-12-02):** 11 of 12 placed. Still to generate: the four home "The problem" pictures (**13–16**, `public/images/problem/`). The four Locker page "How it works" pictures (**17–20**) were placed on 2026-12-02. To generate: the seven use case pictures (**21–27**, `public/images/use-cases/`). The home Resources section was removed on 2026-12-01, so the Resources group (**7–12**) is no longer shown anywhere and needs nothing more.

**Tips**
- Generate 3–4 variants per prompt and pick the one where the locker looks most like the description (white, no handles, screen on the first module, blue light only on the open drawer).
- Check hands, fingers, badges and phones closely; regenerate if anything is distorted.
- Use the same model and, if it supports it, the same style reference or seed for a whole group (locker, roles, resources), so each group looks like one shoot.
- Crop out or regenerate anything that shows readable text, a logo or a watermark (including the small sparkle some models add in a corner).

| Group | Files | Size to generate | How the site shows it |
|---|---|---|---|
| Locker | `public/images/locker/{screen,badge,qr,light}.jpg` | 4:3, 2000 × 1500 | Whole image, framed on a grey stage, up to 560 × 420 px (Locker page, "What every Spind has on board") |
| Roles | `public/images/roles/{employee,tenant}.jpg` | 4:3, 2400 × 1800 | Cropped to fill: about 1.15 : 1 on desktop, 1.4 : 1 on phones. Keep the subject in the middle 60 % of the width and 70 % of the height (Platform page, "Everyone sees only their own work") |
| Resources | `public/images/resources/{checklist,calculator,stories,integrations,video,partners}.jpg` | 16:10, 1600 × 1000 | Not shown anymore: the home Resources section was removed on 2026-12-01 |

---

## Locker page — "What every Spind has on board"

### 1. Touch screen → `public/images/locker/screen.jpg`
Must match: *Close-up of Otto's touch screen guiding a pickup*

```
Photorealistic close-up product photo, 4:3 landscape, 2000 x 1500 px.

Subject: the upper part of a modern smart device locker used by company IT departments to hand out laptops and phones. The locker is a cabinet with a matte white / very light grey finish, softly rounded edges and no handles. Set into its front is a black glass touch screen about 33 x 20 cm. To the left of the screen sits a round badge reader with a thin glowing blue ring; to the right a small round camera lens (QR scanner). Below the screen, the top row of small drawers is visible: drawer fronts slightly lighter than the cabinet, separated by fine soft grey gaps, each with a tiny light strip in its lower right corner.

The screen shows a simple pickup step on a dark navy background: one large rounded tile highlighted in soft yellow (#FFD369), a thin progress bar and three small step dots, built from simple shapes only. An employee's index finger reaches in from the right, about to tap the yellow tile.

Composition: camera at screen height, turned about 20 degrees from the left; the screen sits slightly right of centre and fills about half of the frame; shallow depth of field, the bright office behind is softly blurred.

Look: clean editorial photo for a B2B technology website. Bright, airy modern European office, soft natural daylight, cool neutral palette (white, light grey, pale ice blue) with small blue accents (#2E8EFF). No harsh shadows, no warm orange cast.

Do not include: any readable text, letters, numbers or logos anywhere (the screen shows shapes only); brand names on devices; watermarks or AI sparkle marks; handles, keypads or coloured panels on the locker; distorted fingers; a sci-fi or cartoon look.
```

### 2. Badge reader → `public/images/locker/badge.jpg`
Must match: *An employee tapping a company badge on the reader*

```
Photorealistic product-in-use photo, 4:3 landscape, 2000 x 1500 px.

Subject: an employee taps a plain white plastic company ID card on the round badge reader of a modern smart device locker. The locker is a box-shaped cabinet with a flat top, straight sides and only slightly rounded corners (not a curved or bulging body), matte white / very light grey finish, no handles. On its first module, a black glass touch screen sits in the upper part, the round badge reader (thin ring glowing soft blue) to the left of the screen, a small round camera lens to the right; below, small drawers with fine soft grey gaps and tiny light strips. The screen shows simple abstract shapes on dark navy, no text.

The tap is a small, relaxed everyday gesture, not a reach or a punch: the person stands right next to the locker, side-on, upper arm hanging close to the body and the elbow bent, so only the forearm lifts to the reader. The card is held loosely between thumb and the first two fingers, the other fingers soft and open (no clenched fist, no knuckles pointed at the camera), and the card lies flat against the reader, in sharp focus; the ring around the reader glows a little brighter blue. The person wears business casual clothes and a dark lanyard; show the hand, the bent arm and part of the torso at the frame edge (no full face), so the hand and card are the subject.

Composition: card and reader on the left third of the frame, the glowing screen softly visible to the right, camera slightly above and to the side so the arm runs along the locker front, not toward the camera; close-up; bright office softly blurred behind.

Look: clean editorial photo for a B2B technology website. Bright, airy modern European office, soft natural daylight, cool neutral palette (white, light grey, pale ice blue) with small blue accents (#2E8EFF). No harsh shadows, no warm orange cast.

Do not include: any readable text, letters, numbers or logos (the ID card shows only a blank photo square and two grey bars); brand names; watermarks or AI sparkle marks; handles or keypads on the locker; distorted fingers; a straight outstretched arm, a fist or a punching pose; a sci-fi or cartoon look.
```

### 3. QR scanner → `public/images/locker/qr.jpg`
Must match: *A phone with a QR code held up to the scanner*

```
Photorealistic close-up photo, 4:3 landscape, 2000 x 1500 px.

Subject: a hand holds a plain modern smartphone (no logo, thin dark bezel) up to the small round camera lens of a smart device locker, about 10 cm away. The phone screen shows a QR-code-like square pattern (black modules on white, it does not need to be scannable) on a dark navy app screen. The locker is a cabinet with a matte white / very light grey finish and softly rounded edges; the lens sits to the right of a black glass touch screen, which shows a simple scanning frame (four thin white corner brackets) on dark navy and no text.

Composition: phone and lens right of centre, the edge of the touch screen visible on the left, camera at the height of the lens, shallow depth of field; bright office blurred behind.

Look: clean editorial photo for a B2B technology website. Bright, airy modern European office, soft natural daylight, cool neutral palette (white, light grey, pale ice blue) with small blue accents (#2E8EFF). No harsh shadows, no warm orange cast.

Do not include: any readable text, letters, numbers or logos; brand names on the phone; watermarks or AI sparkle marks; handles or keypads on the locker; distorted fingers; a sci-fi or cartoon look.
```

### 4. Drawer lights → `public/images/locker/light.jpg`
Must match: *An open drawer lit blue, a laptop inside*

```
Photorealistic product photo, 4:3 landscape, 2000 x 1500 px.

Subject: a modern smart device locker for company IT, a waist-high row of cabinets (about 90 cm) in matte white / very light grey with softly rounded edges and no handles. One wide drawer is pulled out about 20 cm; its compartment glows soft blue from inside (#2E8EFF), and a closed, plain silver-white laptop lies in the drawer tray. The small light strip in the lower right corner of the open drawer's front glows blue; all other drawers are closed, their fronts slightly lighter than the cabinet and separated by fine soft grey gaps. The blue light softly reflects on the laptop lid.

Composition: three-quarter view from the left at drawer height, the open drawer slightly right of centre; neighbouring drawers lead the eye toward it; shallow depth of field.

Look: clean editorial photo for a B2B technology website. Bright, airy modern European office, soft natural daylight, cool neutral palette (white, light grey, pale ice blue) with the blue drawer light as the only strong colour. No harsh shadows, no warm orange cast.

Do not include: any readable text, letters, numbers or logos (a small, barely visible light grey wordmark on the cabinet is fine but must not be readable); brand names on the laptop; watermarks or AI sparkle marks; handles or keypads; a sci-fi or cartoon look.
```

---

## Platform page — "Everyone sees only their own work" (role photos)

One card per role. The IT team and Service partners cards already use the supplied partner photos (`public/images/partners/filling.jpg`, `partner.jpg`); these two complete the set, so match their look: bright white office, the white locker, a person in the middle of a natural action.

### 5. Employees → `public/images/roles/employee.jpg`
Must match: *An employee picking up a laptop from an open, blue-lit drawer*

```
Photorealistic editorial photo, 4:3 landscape, 2400 x 1800 px.

Scene: a bright modern office in daylight, large windows, light floor, a few desks and plants far behind and softly blurred. Against a wall stands a smart device locker for company IT: a row of three cabinets with a matte white / very light grey finish, softly rounded edges and no handles. The first cabinet has a black glass touch screen in its upper part with a round badge reader (thin blue ring) to the left of the screen and a small round camera lens to the right; below it a grid of small drawers and one wide drawer. The other cabinets are grids of drawers, separated by fine soft grey gaps. One wide drawer is pulled out and glows soft blue from inside (#2E8EFF).

An employee in smart casual clothes (around 30, relaxed, company badge on a lanyard) lifts a closed, plain silver-white laptop out of the open blue-lit drawer with both hands, glancing down at it. Quick, everyday moment, no IT person around.

Composition: person and open drawer in the middle of the frame, all important elements within the central 60 % of the width and 70 % of the height (the site crops the edges to about 1.15 : 1 on desktop and 1.4 : 1 on phones); camera at chest height, three-quarter view, 35 to 50 mm.

Look: clean editorial photo for a B2B technology website, soft natural daylight, cool neutral palette (white, light grey, pale ice blue) with the blue drawer light as the strongest colour; natural pose, person not looking at the camera. No harsh shadows, no warm orange cast.

Do not include: readable text, logos or company names (also not on the badge or laptop); watermarks or AI sparkle marks; handles or keypads on the locker; distorted hands; a sci-fi or cartoon look.
```

### 6. Companies on a shared site → `public/images/roles/tenant.jpg`
Must match: *Employees of two companies using one locker in a shared lobby*

```
Photorealistic editorial photo, 4:3 landscape, 2400 x 1800 px.

Scene: the large shared lobby of a modern office building that houses several companies, in daylight: glass facade, light stone floor, exposed concrete, a seating area and people passing far behind (blurred). Along one wall stands a long smart device locker for company IT: a row of four cabinets with a matte white / very light grey finish, softly rounded edges and no handles. The first cabinet has a black glass touch screen in its upper part with a round badge reader (thin blue ring) to the left of it; the others are grids of small and wide drawers separated by fine soft grey gaps. Two drawers at opposite ends of the row are open and glow soft blue from inside (#2E8EFF).

Two employees from different companies use the locker at the same time, a comfortable distance apart, each at their own drawer: one woman in a dark blazer with a navy lanyard takes a phone out of a small drawer on the left, one man in a light knit sweater with a grey lanyard places a laptop into a wide drawer on the right. They do not interact; it reads as one shared locker, used independently.

Composition: the locker row runs slightly diagonally through the middle of the frame, both people within the central 60 % of the width and 70 % of the height (the site crops the edges to about 1.15 : 1 on desktop and 1.4 : 1 on phones); camera at eye level, 35 mm.

Look: clean editorial photo for a B2B technology website, soft natural daylight, cool neutral palette (white, light grey, concrete, pale ice blue) with blue accents; natural poses, nobody looking at the camera. No harsh shadows, no warm orange cast.

Do not include: readable text, signage, logos or company names (also not on lanyards); watermarks or AI sparkle marks; handles or keypads on the locker; distorted hands; a sci-fi or cartoon look.
```

---

## Home page — "Plan your Spind rollout" (resource card covers)

These are 3D renders, not photos, in the same look as the rest of the site's illustrations. All six share one style:

> **Style (part of every prompt below):** 3D render in a modern clay style: matte white and very light grey objects with softly rounded edges, soft global illumination and soft contact shadows, small glowing blue accents (#2E8EFF) such as light lines, dots and rings on the floor, on a deep navy‑black background (#0D1015) with a faint soft pool of light under the objects. Minimal, calm, techno. No dark outlines, no text, generous empty space around the objects.

### 7. Checklist → `public/images/resources/checklist.jpg`
Card: *Everything your site needs before the first locker arrives*

```
3D render, 16:10 landscape, 1600 x 1000 px.

Objects: a white clay clipboard standing at a slight angle with a checklist made of five rounded bars, the first three with small glowing blue tick circles; next to it a small, simple white clay locker (a rounded cabinet with a dark screen and a grid of drawers, one drawer glowing blue), a coiled clay tape measure and a clay power plug with a short cable. Arranged as a small still life on the floor, centred, all objects within the middle 70 % of the frame.

Style: 3D render in a modern clay style: matte white and very light grey objects with softly rounded edges, soft global illumination and soft contact shadows, small glowing blue accents (#2E8EFF) such as light lines, dots and rings on the floor, on a deep navy-black background (#0D1015) with a faint soft pool of light under the objects. Minimal, calm, techno. No dark outlines, generous empty space.

Do not include: any text, letters, numbers or logos; bright colours other than the blue accents; a cartoon or toy look; watermarks or AI sparkle marks.
```

### 8. Calculator → `public/images/resources/calculator.jpg`
Card: *See how much IT time Spind saves at your sites*

```
3D render, 16:10 landscape, 1600 x 1000 px.

Objects: a white clay bar chart of five rounded bars, falling from left to right, the last and lowest bar glowing blue; in front of it a small white clay stopwatch with a blue hand, and to the side a small, simple white clay locker (rounded cabinet, dark screen, grid of drawers). A thin glowing blue line on the floor runs along the tops of the bars. Centred, all objects within the middle 70 % of the frame.

Style: 3D render in a modern clay style: matte white and very light grey objects with softly rounded edges, soft global illumination and soft contact shadows, small glowing blue accents (#2E8EFF), on a deep navy-black background (#0D1015) with a faint soft pool of light under the objects. Minimal, calm, techno. No dark outlines, generous empty space.

Do not include: any text, letters, numbers, currency signs or logos; bright colours other than the blue accents; a cartoon or toy look; watermarks or AI sparkle marks.
```

### 9. Case studies → `public/images/resources/stories.jpg`
Card: *How IT teams run handovers with Spind*

```
3D render, 16:10 landscape, 1600 x 1000 px.

Objects: three small white clay buildings on round clay plinths, in a gentle arc: a low warehouse with a roller door, a hospital block with a simple cross shape, and an office tower. In front of each building stands a tiny white locker (rounded cabinet, dark screen, grid of drawers), each with one drawer glowing blue. Thin glowing blue dotted lines on the floor connect the three plinths. Above the middle building floats a small white clay speech bubble with two blue quotation marks. Centred, all objects within the middle 70 % of the frame.

Style: 3D render in a modern clay style: matte white and very light grey objects with softly rounded edges, soft global illumination and soft contact shadows, small glowing blue accents (#2E8EFF), on a deep navy-black background (#0D1015) with a faint soft pool of light under the objects. Minimal, calm, techno. No dark outlines, generous empty space.

Do not include: any text, letters, numbers or logos; red crosses (the hospital cross is white clay); bright colours other than the blue accents; a cartoon or toy look; watermarks or AI sparkle marks.
```

### 10. Integrations guide → `public/images/resources/integrations.jpg`
Card: *How Spind connects to your systems and partners*

```
3D render, 16:10 landscape, 1600 x 1000 px.

Objects: in the centre, a white clay locker (rounded cabinet with a dark screen in its upper part and a grid of drawers, one drawer glowing blue). Around it in a loose half circle, six small white clay tiles, standing like app icons, each with a simple glowing blue line symbol: a shield, a ticket, an ID card, two people, a speech bubble, a wrench. Thin glowing blue lines with small moving-light dots run along the floor from each tile to the locker. Centred, all objects within the middle 70 % of the frame.

Style: 3D render in a modern clay style: matte white and very light grey objects with softly rounded edges, soft global illumination and soft contact shadows, small glowing blue accents (#2E8EFF), on a deep navy-black background (#0D1015) with a faint soft pool of light under the objects. Minimal, calm, techno. No dark outlines, generous empty space.

Do not include: any text, letters, numbers or logos (the symbols are simple line icons only); bright colours other than the blue accents; a cartoon or toy look; watermarks or AI sparkle marks.
```

### 11. Video → `public/images/resources/video.jpg`
Card: *A real pickup, from the request to the open drawer*

```
3D render, 16:10 landscape, 1600 x 1000 px.

Objects: a white clay locker (rounded cabinet, dark screen in its upper part, grid of drawers) with one drawer pulled out and glowing blue, a small plain phone lying in it. In front of the locker, slightly to the right, a large round white clay disc standing upright with a blue play triangle in its centre. A thin rounded rectangle of soft blue light frames the scene like a video frame. Centred, all objects within the middle 70 % of the frame.

Style: 3D render in a modern clay style: matte white and very light grey objects with softly rounded edges, soft global illumination and soft contact shadows, small glowing blue accents (#2E8EFF), on a deep navy-black background (#0D1015) with a faint soft pool of light under the objects. Minimal, calm, techno. No dark outlines, generous empty space.

Do not include: any text, letters, numbers, timecodes or logos; a film camera or clapperboard; bright colours other than the blue accents; a cartoon or toy look; watermarks or AI sparkle marks.
```

### 12. Partner programme → `public/images/resources/partners.jpg`
Card: *Become a Spind partner in your region*

```
3D render, 16:10 landscape, 1600 x 1000 px.

Objects: a large flat round white clay disc lying on the floor like a simplified map of a region, with softly raised landmasses. On it stand four tiny white lockers (rounded cabinets with a dark screen and a grid of drawers) at different spots, each marked by a small glowing blue location ring. Thin glowing blue dotted routes link them. A small white clay delivery van drives along one route. Centred, all objects within the middle 70 % of the frame.

Style: 3D render in a modern clay style: matte white and very light grey objects with softly rounded edges, soft global illumination and soft contact shadows, small glowing blue accents (#2E8EFF), on a deep navy-black background (#0D1015) with a faint soft pool of light under the objects. Minimal, calm, techno. No dark outlines, generous empty space.

Do not include: any text, letters, numbers, flags or logos; real country outlines; bright colours other than the blue accents; a cartoon or toy look; watermarks or AI sparkle marks.
```

---

## Home page — "The problem" (four card pictures)

Section title: *Device handovers don't fit how companies work today*. Four cards, two per row. Each card has a wide picture strip on top (today a grey stage with a small animated snapshot), then a title and one line. Once a file exists at the path below, it replaces the snapshot and its animation in that card automatically.

| Files | Size to generate | How the site shows it |
|---|---|---|
| `public/images/problem/{waste,hybrid,sites,offhours}.jpg` | 5:2, 2400 × 960 | Fills the strip edge to edge: about 600 × 240 px on desktop, about 340 × 220 px on phones (sides cropped). Keep the subject in the middle 55 % of the width; nothing important near the edges. |

Shared look for all four (repeated inside every prompt, so each one works alone): one photoshoot, same light and colour grading, so the four strips read as a set next to each other.

### 13. Talent waste → `public/images/problem/waste.jpg`
Card text: *Talent waste — Senior people spend hours on handovers instead of working*

```
Photorealistic editorial photo, very wide 5:2 landscape, 2400 x 960 px.

Context (so you understand the scene): this picture sits at the top of a small card on a B2B website. The card says that experienced, well-paid IT specialists lose hours every week handing out and taking back laptops and phones by hand, instead of doing their actual expert work. The picture must show that waste of a skilled person's time, calmly, without drama.

Subject: a senior IT engineer, around 45, smart-casual (plain light grey or navy knit, no logos), standing at a small desk in a bright modern office corridor. The engineer is doing a routine, low-value task: peeling a sticker off a laptop box, with three or four more unopened laptop boxes and a clipboard with a paper form stacked beside them. Behind the person, softly out of focus, a large monitor on their own desk shows abstract dashboards and architecture diagrams (only coloured shapes and lines) - the important work that is waiting. A wall clock or wristwatch is visible but its face is blurred or has no numbers. The person's expression is neutral and patient, slightly glancing at their watch.

Composition: camera at chest height, 35 mm look. The person and the boxes sit in the middle of the frame (middle 55 % of the width); the left and right edges are only soft, out-of-focus office (white walls, plants, glass) so they can be cropped away. Shallow depth of field.

Look: clean editorial photography for a European B2B technology company. Bright, airy, soft natural daylight from a large window, cool neutral palette (white, light grey, pale ice blue) with a few small blue accents (#2E8EFF), for example a blue lanyard. No harsh shadows, no warm orange cast, no dramatic lighting.

Do not include: any readable text, letters, numbers or logos (on boxes, screens, clothes, stickers or the clock); brand names on devices; watermarks or AI sparkle marks in the corners; stressed or angry faces; a messy or dark office; distorted hands or fingers; cartoon, 3D render or illustration styles.
```

### 14. Hybrid work → `public/images/problem/hybrid.jpg`
Card text: *Hybrid work — Employees are rarely on site when IT staff is*

```
Photorealistic editorial photo, very wide 5:2 landscape, 2400 x 960 px.

Context (so you understand the scene): this picture sits at the top of a small card on a B2B website. The card says that in hybrid work, employees and the IT team are rarely in the office on the same day, so handing over a laptop in person is hard to arrange. The picture must show "we keep missing each other".

Subject: a modern open-plan office in daylight, seen across a row of empty desks. On the left side of the middle area, an employee (woman, around 30, casual blazer, no logos) has just arrived and stands at an empty hot desk with her bag, looking around. On the right side of the middle area, a closed glass door to a small IT room with the light switched off and an empty chair inside: IT is not here today. On the desk between them lies a small sealed laptop box or an envelope waiting, untouched. Most desks are empty, chairs pushed in, monitors dark.

Composition: camera at standing eye height, wide 28-35 mm look, slightly from the side so the row of desks leads the eye from the employee to the empty IT room. Keep both the employee and the IT door inside the middle 55 % of the width; the outer edges are only soft office space (windows, plants, white walls) that can be cropped away. Moderate depth of field.

Look: clean editorial photography for a European B2B technology company. Bright, airy, soft natural daylight from large windows, cool neutral palette (white, light grey, pale ice blue) with a few small blue accents (#2E8EFF), for example a blue chair or notebook. Calm and quiet, a little lonely, not gloomy. No harsh shadows, no warm orange cast.

Do not include: any readable text, letters, numbers, signs or logos (on doors, screens, boxes or clothes); calendars with dates; watermarks or AI sparkle marks in the corners; crowds; distorted hands or faces; cartoon, 3D render or illustration styles.
```

### 15. Many sites → `public/images/problem/sites.jpg`
Card text: *Many sites — Every branch expects the same service, but few have IT staff*

```
Photorealistic editorial photo, very wide 5:2 landscape, 2400 x 960 px.

Context (so you understand the scene): this picture sits at the top of a small card on a B2B website. The card says a company has many locations (a head office, branches, warehouses), everyone expects the same IT service everywhere, but most locations have no IT person on site. The picture must show "many places, spread out, far apart".

Subject: an aerial drone view, late morning, of a calm European business park and small town edge: a modern glass head office building in the middle, and further away, connected by roads, two or three smaller buildings - a small branch office and a low white warehouse with loading docks. Fields, trees and roads between them make the distances clear. Very subtle thin glowing blue lines (#2E8EFF), like a soft light trail, run along the roads from the head office to each smaller building; they are faint and elegant, not a graphic overlay with arrows or icons.

Composition: high oblique drone angle (about 45 degrees), wide view. Keep the head office and the other buildings inside the middle 55 % of the width; the left and right edges are only fields, trees and roads that can be cropped away. Everything sharp, slight atmospheric haze in the distance.

Look: clean editorial photography for a European B2B technology company. Soft daylight with a light overcast, cool neutral palette (white roofs, light grey concrete, pale greens, pale ice blue sky) with the small blue light accents. No dramatic sunset, no warm orange cast, no heavy contrast.

Do not include: any readable text, letters, numbers, signs or logos on buildings, trucks or roads; map pins, icons, labels or UI elements; watermarks or AI sparkle marks in the corners; cars with readable plates; a futuristic sci-fi city; cartoon, 3D render or illustration styles.
```

### 16. Off-hours → `public/images/problem/offhours.jpg`
Card text: *Off-hours — Devices break at 6 am and on weekends, not 9 to 5*

```
Photorealistic editorial photo, very wide 5:2 landscape, 2400 x 960 px.

Context (so you understand the scene): this picture sits at the top of a small card on a B2B website. The card says devices break early in the morning, late in the evening and on weekends, when the company's IT service desk is closed. The picture must show "it is very early, I need help now, and nobody from IT is here".

Subject: just before sunrise in a quiet company building - a lobby or factory office near the entrance. A field technician or shift worker (man, around 35, plain dark work jacket with a reflective strip, no logos) sits on the edge of a bench or stands at a high table, holding an open laptop that shows a plain black screen with no image, frowning slightly and checking his phone. Behind him, softly out of focus, the glass door of a closed service desk / IT counter with its lights off and a pulled-down shutter. Through large windows, the sky is deep blue with the first pale light of dawn; outside lamps are still on.

Composition: camera at seated eye height, 35-50 mm look. The person and the laptop sit in the middle 55 % of the width; the closed IT counter is visible behind him within that area too. The outer edges are only soft, dark-blue window and wall that can be cropped away. Shallow depth of field.

Look: clean editorial photography for a European B2B technology company, the same series as bright daylight office photos but at dawn: cool blue morning light from the windows (#2E8EFF tones), a soft neutral fill light on the person's face, white and light grey interior. Quiet and calm, not dark or gloomy - the picture still reads well when small. No warm orange cast, no neon.

Do not include: any readable text, letters, numbers, clocks with readable faces, signs or logos (on the laptop, phone, jacket or counter); error messages written on the screen; watermarks or AI sparkle marks in the corners; distorted hands or faces; cartoon, 3D render or illustration styles.
```

---

## Locker page — "How it works" (four step pictures)

Section title: *From request to device in 4 steps*. Four cards, two per row: a picture on top, then the title and one line. Until a file exists at the path below, the picture area shows the "Photo to come" placeholder with the shot it needs.

| Files | Size to generate | How the site shows it |
|---|---|---|
| `public/images/how/{request,identify,open,tracked}.jpg` | 4:3, 2000 × 1500 | Shown whole at 4:3 at the top of the card (about 600 × 450 px on desktop, the full card width on phones). Keep a little air around the subject. |

Shared look: the same photoshoot as the Locker page photos already on the site (`locker/screen.jpg`, `badge.jpg`, `qr.jpg`): the same white locker, bright white office, soft daylight, blue accents. The four pictures are one story told by one employee, so use the same person (woman, around 30, navy blazer over a light top, dark blue lanyard) in 17–19. Generate them in one session with the same model, and use the existing `badge.jpg` as a style reference image where the model supports it. Devices are ordinary everyday devices: a normal modern smartphone and a normal silver laptop, nothing stuck on them.

### 17. Request → `public/images/how/request.jpg`
Card text: *Request — The employee asks in the app or in a chat tool like Teams, or simply walks up to the locker*

```
Photorealistic editorial photo, 4:3 landscape, 2000 x 1500 px.

Context (so you understand the scene): this picture sits at the top of a small card on a B2B website for a smart device locker used by company IT. The card is step 1 of 4: an employee whose laptop just stopped working asks for a replacement on her phone, in a chat app. The picture must show "asking for a device takes ten seconds, from where I am".

Subject: an employee (woman, around 30, navy blazer over a light top, dark blue lanyard, no logos) sits at a bright desk in a modern office. In front of her stands her normal silver laptop, open, its screen dark (switched off). She holds an ordinary modern smartphone in one hand, the kind everyone uses, and types a message with her thumb. The phone shows a normal-looking chat conversation with a few message bubbles; the text is far too small to read. Her expression is calm and relaxed, a slight smile.

Composition: camera slightly above desk height, 50 mm look, three-quarter view from her right so the phone is clearly visible in her hand. The person, phone and laptop are the clear subject in the middle of the frame, with a little soft office around them (white walls, a window, a plant). Shallow depth of field.

Look: clean editorial photography for a European B2B technology company, the same series as the existing photos of this white smart locker in a bright office. Bright, airy, soft natural daylight, cool neutral palette (white, light grey, pale ice blue) with small blue accents (#2E8EFF). No harsh shadows, no warm orange cast.

Do not include: readable text, app names or logos anywhere (on the phone, laptop or clothes); notes, stickers or labels on any device; watermarks or AI sparkle marks in the corners; distorted hands or fingers; cartoon, 3D render or illustration styles.
```

### 18. Identify → `public/images/how/identify.jpg`
_Regenerated 2026-12-03 with this prompt (Figma AI, gpt-image-2.5-flare): box-shaped locker, subject in the vertical middle for the 2:1 crop._
Card text: *Identify — They tap their RFID badge, or scan the QR code or enter the PIN from the request*

```
Photorealistic editorial photo, 4:3 landscape, 2000 x 1500 px.

Context (so you understand the scene): this picture sits at the top of a small card on a B2B website for a smart device locker used by company IT. The card is step 2 of 4: at the locker, the employee proves who she is by tapping her company badge. The picture must show "one tap and the locker knows me".

Subject: the same employee (woman, around 30, navy blazer over a light top, dark blue lanyard, no logos) stands at a smart device locker in a bright office and holds a plain white plastic ID card flat against its round badge reader. The locker is a waist-high, box-shaped cabinet (about 90 cm) with a matte white / very light grey finish: a flat front, straight vertical sides and a flat top, only the corners slightly rounded (small radius, like furniture), never a curved, bulging or capsule-shaped body; no handles. In its upper part sits a black glass touch screen; a round badge reader with a thin glowing blue ring is to the left of the screen, a small round camera lens to the right. Below, a grid of drawers with fine soft grey gaps, each with a tiny light strip in its lower right corner. The ring glows a little brighter as the card touches it. The screen shows simple abstract shapes on dark navy (a rounded tile and a thin progress bar), no text.

Composition: camera at chest height, three-quarter view from the left, 50 mm look. Hand, card, reader and screen are the subject in the middle of the frame; show her from the shoulders down or in profile. A little soft, out-of-focus office around them. Shallow depth of field.

Look: clean editorial photography for a European B2B technology company, the same series as the existing photos of this white smart locker in a bright office. Bright, airy, soft natural daylight, cool neutral palette (white, light grey, pale ice blue) with small blue accents (#2E8EFF). No harsh shadows, no warm orange cast.

Do not include: any readable text, letters, numbers or logos (the ID card shows only a blank photo square and two grey bars); brand names; watermarks or AI sparkle marks; handles or keypads on the locker; a curved, rounded or bulging locker body; distorted hands or fingers; cartoon, 3D render or illustration styles.
```

### 19. Open → `public/images/how/open.jpg`
Card text: *Open — Spind opens the right drawer: they take the new device and leave the old one*

```
Photorealistic editorial photo, 4:3 landscape, 2000 x 1500 px.

Context (so you understand the scene): this picture sits at the top of a small card on a B2B website for a smart device locker used by company IT. The card is step 3 of 4: the locker opens exactly one drawer, the employee takes the new laptop out and puts the old one in. The picture must show "the right drawer is open, swap done in seconds".

Subject: a smart device locker in a bright office: a row of cabinets with a matte white / very light grey finish, softly rounded edges and no handles, drawers separated by fine soft grey gaps. One wide drawer is pulled out about 25 cm and glows soft blue from inside (#2E8EFF); the small light strip on its front glows blue too. All other drawers are closed. The same employee (navy blazer sleeve, dark blue lanyard visible) lifts a normal silver laptop, closed, out of the open drawer with one hand while holding her old laptop, also closed, in the other, ready to put it in. Her hands, forearms and part of the torso are in the frame. The blue light softly reflects on the laptop lid.

Composition: three-quarter view from the left at drawer height, 50 mm look; the open drawer and the hands are the subject in the middle of the frame; neighbouring closed drawers lead the eye toward it. Shallow depth of field.

Look: clean editorial photography for a European B2B technology company, the same series as the existing photos of this white smart locker in a bright office. Bright, airy, soft natural daylight, cool neutral palette (white, light grey, pale ice blue) with the blue drawer light as the strongest colour. No harsh shadows, no warm orange cast.

Do not include: any readable text, letters, numbers or logos (a small, barely visible light grey wordmark on the cabinet is fine but must not be readable); notes, stickers or labels on the laptops; watermarks or AI sparkle marks; handles or keypads; distorted hands or fingers; cartoon, 3D render or illustration styles.
```

### 20. Tracked → `public/images/how/tracked.jpg`
Card text: *Tracked — Every action is logged with person, device, drawer and time, so IT sees each handover*

```
Photorealistic editorial photo, 4:3 landscape, 2000 x 1500 px.

Context (so you understand the scene): this picture sits at the top of a small card on a B2B website for a smart device locker used by company IT. The card is step 4 of 4: the swap the employee just made appears in the IT team's application, with person, device, drawer and time, without IT doing anything. The picture must show "IT sees it, without being there".

Subject: an IT manager (man, around 40, smart casual, plain grey knit, no logos) sits at a clean desk in a bright IT office and looks at a normal laptop or a large monitor with a relaxed, satisfied look, a coffee cup beside the keyboard. The screen shows a normal-looking light business application: a list of rows with small avatars, device icons and small blue status labels (#2E8EFF), the top row freshly highlighted in pale blue; the text is too small to read. Nobody else is around.

Composition: camera behind and to the side of his shoulder, 35-50 mm look, so the screen and his profile both read; they are the subject in the middle of the frame, with a little soft office around them (white walls, window, plant). Shallow depth of field, the screen sharp.

Look: clean editorial photography for a European B2B technology company, the same series as the existing photos of this white smart locker in a bright office. Bright, airy, soft natural daylight, cool neutral palette (white, light grey, pale ice blue) with small blue accents (#2E8EFF). No harsh shadows, no warm orange cast.

Do not include: readable text, dates or logos (on the screen, keyboard, cup or clothes); notes, stickers or labels on any device; watermarks or AI sparkle marks; distorted hands or faces; cartoon, 3D render or illustration styles.
```

---

## Use case pictures (seven, replace the clay renders)

Shown wherever a use case appears: the use case cards (home Use cases, More use cases, case studies), the Use cases menu and the five-actions table. Today these show small 3D clay renders (`<slug>-400.webp`, `-800.webp`); a photo at the path below replaces the render automatically.

| Files | Size to generate | How the site shows it |
|---|---|---|
| `public/images/use-cases/{faulty-device-swap,temporary-device,lost-device,eou-rollout,onboarding,offboarding,multi-site}.jpg` | 4:3, 2000 × 1500 | Whole at 4:3 on stacked cards; cropped to about a square or an upright strip on side-by-side cards and in the menu. Keep the subject in the middle 50 % of the width. |

Shared look: the same shoot as the Locker page and How it works photos (white locker, bright office, soft daylight, one blue accent). Each picture has **one subject in sharp focus** and nothing else that competes with it: no people's faces, ordinary devices, nothing stuck on them. Generate all seven in one session with the same model, using `public/images/how/open.jpg` as a style reference where the model supports it.

### 21. Faulty device swap → `public/images/use-cases/faulty-device-swap.jpg`
Card: *A broken laptop shouldn't cost a working day*

```
Photorealistic product photo, 4:3 landscape, 2000 x 1500 px.

Context (so you understand the scene): this picture illustrates a use case on a B2B website for a smart device locker used by company IT: a broken laptop is swapped for a working one at the locker, the same day. It must read in one second, even small: one clear subject, nothing complicated.

Subject: One wide locker drawer, pulled out about 25 cm and glowing soft blue from inside (#2E8EFF). In it lies a new, closed, ordinary silver laptop, in sharp focus. A hand is just placing a second laptop, closed, on top of the locker next to the drawer: the old one going back. Only the hand and forearm are visible, in a navy sleeve. The locker is matte white / very light grey with softly rounded edges and no handles; drawers are separated by fine soft grey gaps, each with a tiny light strip in its lower right corner.

Composition: 4:3, the subject sharp and in the centre, filling about half of the frame; everything else soft and out of focus. The site also shows this picture cropped to a square and to a narrow upright strip, so keep the subject inside the middle 50 % of the width.

Look: clean, techy product photography for a European B2B technology company, the same series as the site's photos of a white smart locker in a bright office. Bright, airy, soft daylight, cool neutral palette (white, light grey, pale ice blue) with one soft blue light accent (#2E8EFF). Calm and minimal, lots of clean empty space. No harsh shadows, no warm orange cast.

Do not include: readable text, letters, numbers or logos anywhere; notes, stickers or labels on devices; extra clutter or more objects than described; watermarks or AI sparkle marks in the corners; distorted hands or fingers; cartoon, 3D render or illustration styles.
```

### 22. Temporary devices → `public/images/use-cases/temporary-device.jpg`
Card: *Lend a device for exactly as long as it is needed*

```
Photorealistic product photo, 4:3 landscape, 2000 x 1500 px.

Context (so you understand the scene): this picture illustrates a use case on a B2B website for a smart device locker used by company IT: a loan device is borrowed and returned to the locker when the project ends. It must read in one second, even small: one clear subject, nothing complicated.

Subject: A hand slides an ordinary tablet in a plain grey cover back into a small open locker drawer that glows soft blue from inside (#2E8EFF). The tablet and the drawer are in sharp focus, the hand and navy sleeve slightly softer. The locker is matte white / very light grey with softly rounded edges and no handles; drawers are separated by fine soft grey gaps, each with a tiny light strip in its lower right corner.

Composition: 4:3, the subject sharp and in the centre, filling about half of the frame; everything else soft and out of focus. The site also shows this picture cropped to a square and to a narrow upright strip, so keep the subject inside the middle 50 % of the width.

Look: clean, techy product photography for a European B2B technology company, the same series as the site's photos of a white smart locker in a bright office. Bright, airy, soft daylight, cool neutral palette (white, light grey, pale ice blue) with one soft blue light accent (#2E8EFF). Calm and minimal, lots of clean empty space. No harsh shadows, no warm orange cast.

Do not include: readable text, letters, numbers or logos anywhere; notes, stickers or labels on devices; extra clutter or more objects than described; watermarks or AI sparkle marks in the corners; distorted hands or fingers; cartoon, 3D render or illustration styles.
```

### 23. Lost device → `public/images/use-cases/lost-device.jpg`
Card: *A lost phone shouldn't stop anyone for days*

```
Photorealistic product photo, 4:3 landscape, 2000 x 1500 px.

Context (so you understand the scene): this picture illustrates a use case on a B2B website for a smart device locker used by company IT: a lost phone is blocked and a replacement waits in the nearest locker. It must read in one second, even small: one clear subject, nothing complicated.

Subject: A small locker drawer, open and glowing soft blue from inside (#2E8EFF). In it lies one new, ordinary modern smartphone, screen up and lit, showing a simple white padlock shape on a dark navy screen (no text). The phone is in sharp focus and is the only device in the picture. The locker is matte white / very light grey with softly rounded edges and no handles; drawers are separated by fine soft grey gaps, each with a tiny light strip in its lower right corner.

Composition: 4:3, the subject sharp and in the centre, filling about half of the frame; everything else soft and out of focus. The site also shows this picture cropped to a square and to a narrow upright strip, so keep the subject inside the middle 50 % of the width.

Look: clean, techy product photography for a European B2B technology company, the same series as the site's photos of a white smart locker in a bright office. Bright, airy, soft daylight, cool neutral palette (white, light grey, pale ice blue) with one soft blue light accent (#2E8EFF). Calm and minimal, lots of clean empty space. No harsh shadows, no warm orange cast.

Do not include: readable text, letters, numbers or logos anywhere; notes, stickers or labels on devices; extra clutter or more objects than described; watermarks or AI sparkle marks in the corners; distorted hands or fingers; cartoon, 3D render or illustration styles.
```

### 24. EOU rollout → `public/images/use-cases/eou-rollout.jpg`
Card: *Roll out new devices without a single appointment*

```
Photorealistic product photo, 4:3 landscape, 2000 x 1500 px.

Context (so you understand the scene): this picture illustrates a use case on a B2B website for a smart device locker used by company IT: hundreds of old laptops are replaced by new ones in a planned refresh. It must read in one second, even small: one clear subject, nothing complicated.

Subject: A clean row of identical new, closed, ordinary silver laptops standing upright in a simple white charging rack, seen at a slight angle so the row runs into the depth of the frame. The nearest laptop is in sharp focus with a thin soft blue light line along its edge (#2E8EFF); the others fade softly out of focus.

Composition: 4:3, the subject sharp and in the centre, filling about half of the frame; everything else soft and out of focus. The site also shows this picture cropped to a square and to a narrow upright strip, so keep the subject inside the middle 50 % of the width.

Look: clean, techy product photography for a European B2B technology company, the same series as the site's photos of a white smart locker in a bright office. Bright, airy, soft daylight, cool neutral palette (white, light grey, pale ice blue) with one soft blue light accent (#2E8EFF). Calm and minimal, lots of clean empty space. No harsh shadows, no warm orange cast.

Do not include: readable text, letters, numbers or logos anywhere; notes, stickers or labels on devices; extra clutter or more objects than described; watermarks or AI sparkle marks in the corners; distorted hands or fingers; cartoon, 3D render or illustration styles.
```

### 25. Onboarding → `public/images/use-cases/onboarding.jpg`
Card: *New hires have a working laptop from minute one*

```
Photorealistic product photo, 4:3 landscape, 2000 x 1500 px.

Context (so you understand the scene): this picture illustrates a use case on a B2B website for a smart device locker used by company IT: a new employee's starter kit is ready in the locker before day one. It must read in one second, even small: one clear subject, nothing complicated.

Subject: A neat starter kit seen from slightly above on a matte white surface: a closed ordinary silver laptop, an ordinary smartphone with a dark screen and a pair of white over-ear headphones, arranged with even gaps. A plain white company ID card with a dark blue lanyard lies beside them. Soft blue light (#2E8EFF) glows faintly from the edge of the surface, as if it were the floor of an open locker drawer. All objects sharp, the background soft.

Composition: 4:3, the subject sharp and in the centre, filling about half of the frame; everything else soft and out of focus. The site also shows this picture cropped to a square and to a narrow upright strip, so keep the subject inside the middle 50 % of the width.

Look: clean, techy product photography for a European B2B technology company, the same series as the site's photos of a white smart locker in a bright office. Bright, airy, soft daylight, cool neutral palette (white, light grey, pale ice blue) with one soft blue light accent (#2E8EFF). Calm and minimal, lots of clean empty space. No harsh shadows, no warm orange cast.

Do not include: readable text, letters, numbers or logos anywhere; notes, stickers or labels on devices; extra clutter or more objects than described; watermarks or AI sparkle marks in the corners; distorted hands or fingers; cartoon, 3D render or illustration styles.
```

### 26. Offboarding return → `public/images/use-cases/offboarding.jpg`
Card: *Get every device back when people leave*

```
Photorealistic product photo, 4:3 landscape, 2000 x 1500 px.

Context (so you understand the scene): this picture illustrates a use case on a B2B website for a smart device locker used by company IT: a leaving employee drops all their devices into a locker drawer, at any hour. It must read in one second, even small: one clear subject, nothing complicated.

Subject: A hand drops a plain white company ID card with a dark blue lanyard into a wide open locker drawer that glows soft blue from inside (#2E8EFF). A closed, ordinary silver laptop and a smartphone already lie in the drawer. The card and the drawer are in sharp focus, the hand and navy sleeve slightly softer. The locker is matte white / very light grey with softly rounded edges and no handles; drawers are separated by fine soft grey gaps, each with a tiny light strip in its lower right corner.

Composition: 4:3, the subject sharp and in the centre, filling about half of the frame; everything else soft and out of focus. The site also shows this picture cropped to a square and to a narrow upright strip, so keep the subject inside the middle 50 % of the width.

Look: clean, techy product photography for a European B2B technology company, the same series as the site's photos of a white smart locker in a bright office. Bright, airy, soft daylight, cool neutral palette (white, light grey, pale ice blue) with one soft blue light accent (#2E8EFF). Calm and minimal, lots of clean empty space. No harsh shadows, no warm orange cast.

Do not include: readable text, letters, numbers or logos anywhere; notes, stickers or labels on devices; extra clutter or more objects than described; watermarks or AI sparkle marks in the corners; distorted hands or fingers; cartoon, 3D render or illustration styles.
```

### 27. Multi-site IT → `public/images/use-cases/multi-site.jpg`
Card: *The same IT service at every site*

```
Photorealistic product photo, 4:3 landscape, 2000 x 1500 px.

Context (so you understand the scene): this picture illustrates a use case on a B2B website for a smart device locker used by company IT: branches, plants and warehouses without IT staff get the same service through a locker. It must read in one second, even small: one clear subject, nothing complicated.

Subject: One smart device locker standing alone near the entrance of a bright, clean warehouse branch: a waist-high row of two cabinets, the first with a black glass touch screen in its upper part, a round badge reader with a thin glowing blue ring to the left of the screen. The locker is matte white / very light grey with softly rounded edges and no handles; drawers are separated by fine soft grey gaps, each with a tiny light strip in its lower right corner. Behind it, out of focus, tall white shelving, a roller door with daylight and a forklift far away. The locker is in sharp focus and is the only thing that reads clearly.

Composition: 4:3, the subject sharp and in the centre, filling about half of the frame; everything else soft and out of focus. The site also shows this picture cropped to a square and to a narrow upright strip, so keep the subject inside the middle 50 % of the width.

Look: clean, techy product photography for a European B2B technology company, the same series as the site's photos of a white smart locker in a bright office. Bright, airy, soft daylight, cool neutral palette (white, light grey, pale ice blue) with one soft blue light accent (#2E8EFF). Calm and minimal, lots of clean empty space. No harsh shadows, no warm orange cast.

Do not include: readable text, letters, numbers or logos anywhere; notes, stickers or labels on devices; extra clutter or more objects than described; watermarks or AI sparkle marks in the corners; distorted hands or fingers; cartoon, 3D render or illustration styles.
```
