# Image prompts for the Spind website

Prompts for an image model (ChatGPT / GPT‑image, Gemini / Imagen, Midjourney, Firefly…) to fill the 14 photo slots that show "Photo to come" on the site today. Every prompt is **self‑contained**: copy one block, paste it, generate. The model needs no other context.

**After generating:** save as JPG at the path given (or hand the files over in any size, PNG or JPG, and they get converted and placed). The site picks a file up automatically at that path on the next deploy; until then the placeholder stays.

**Tips**
- Generate 3–4 variants per prompt and pick the one where the locker looks most like the description (white, no handles, screen on the first module, blue light only on the open drawer).
- Check hands, fingers, badges and phones closely; regenerate if anything is distorted.
- Use the same model and, if it supports it, the same style reference or seed for a whole group (locker, customers, resources), so each group looks like one shoot.
- Crop out or regenerate anything that shows readable text, a logo or a watermark (including the small sparkle some models add in a corner).

| Group | Files | Size to generate | How the site shows it |
|---|---|---|---|
| Locker | `public/images/locker/{screen,badge,qr,light}.jpg` | 4:3, 2000 × 1500 | Whole image, framed on a grey stage, up to 560 × 420 px (Locker page, "What every Spind has on board") |
| Customers | `public/images/customers/{logistics-network,hospital-network,office-head-office,office-campus}.jpg` | 4:3, 2400 × 1800 | Cropped to fill: about 1.15 : 1 on desktop, 1.4 : 1 on phones. Keep the subject in the middle 60 % of the width and 70 % of the height (use case pages, "How IT teams use it") |
| Resources | `public/images/resources/{checklist,calculator,stories,integrations,video,partners}.jpg` | 16:10, 1600 × 1000 | Top of each resource card, about 430 × 270 px, slight crop. Keep objects in the middle 70 % (home page, "Plan your Spind rollout") |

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

Subject: an employee taps a plain white plastic company ID card on the round badge reader of a modern smart device locker. The locker is a waist-high cabinet (about 90 cm) with a matte white / very light grey finish, softly rounded edges and no handles. On its first module, a black glass touch screen sits in the upper part, the round badge reader (thin ring glowing soft blue) to the left of the screen, a small round camera lens to the right; below, small drawers with fine soft grey gaps and tiny light strips. The screen shows simple abstract shapes on dark navy, no text.

The card is held flat against the reader and in sharp focus; the ring around the reader glows a little brighter blue. The person wears business casual clothes and a dark lanyard; show only hand, forearm and part of the torso (no full face), so the hand and card are the subject.

Composition: card and reader on the left third of the frame, the glowing screen softly visible to the right, camera slightly above, close-up; bright office softly blurred behind.

Look: clean editorial photo for a B2B technology website. Bright, airy modern European office, soft natural daylight, cool neutral palette (white, light grey, pale ice blue) with small blue accents (#2E8EFF). No harsh shadows, no warm orange cast.

Do not include: any readable text, letters, numbers or logos (the ID card shows only a blank photo square and two grey bars); brand names; watermarks or AI sparkle marks; handles or keypads on the locker; distorted fingers; a sci-fi or cartoon look.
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

## Use case pages — "How IT teams use it" (customer story photos)

These are anonymized example stories; the photos must not show real company names, logos or recognisable brands.

### 5. Logistics company → `public/images/customers/logistics-network.jpg`
Must match: *Defective scanner at 10 p.m.: the driver swaps it themselves*

```
Photorealistic editorial photo, 4:3 landscape, 2400 x 1800 px.

Scene: late evening (about 10 p.m.) in the loading area of a logistics depot. Against a wall next to a dock door stands a smart device locker: a waist-high row of three cabinets (about 90 cm), matte white / very light grey, softly rounded edges, no handles; the first cabinet has a black glass touch screen in its upper part with a round badge reader left of it, below it a grid of small drawers; the other cabinets are grids of drawers with fine soft grey gaps. One small drawer is open and glows soft blue from inside.

A delivery driver in a dark work jacket with subtle reflective strips takes a rugged handheld barcode scanner out of the open drawer with one hand, holding the faulty scanner in the other, about to put it back in. Calm, competent, routine moment. Background: pallets, shelving and a roller door, softly blurred; through the dock door it is dark outside.

Light: cool, even LED warehouse light, the blue drawer glow as the accent; no orange sodium light.

Composition: person and locker in the middle of the frame, all important elements within the central 60 % of the width and 70 % of the height (the site crops the edges); camera at chest height, 35 mm.

Look: modern European workplace, cool neutral palette (white, grey, dark navy) with blue accents (#2E8EFF), natural pose, person not looking at the camera.

Do not include: readable text, logos or company names (also not on jackets, boxes or vehicles); watermarks or AI sparkle marks; handles or keypads on the locker; distorted hands; dramatic or cinematic grading.
```

### 6. Hospital network → `public/images/customers/hospital-network.jpg`
Must match: *Night shift at three in the morning: a replacement device in minutes*

```
Photorealistic editorial photo, 4:3 landscape, 2400 x 1800 px.

Scene: a quiet hospital ward corridor at about 3 a.m., dimmed night lighting, clean and calm. Against the corridor wall stands a smart device locker: a waist-high row of two cabinets (about 90 cm), matte white / very light grey, softly rounded edges, no handles; the first cabinet has a black glass touch screen in its upper part with a round badge reader (thin blue ring) to the left, below it small drawers with fine soft grey gaps. One small drawer is open and glows soft blue from inside, a plain tablet lying in it.

A nurse in light blue scrubs, with a staff ID badge on a lanyard, holds the badge to the reader with one hand and reaches for the tablet with the other. Focused, unhurried. Background: handrail, closed doors, a nurses' station softly lit and blurred; nobody else.

Light: soft, low night lighting with the screen and the blue drawer glow lighting the nurse's hands and face gently; cool tones.

Composition: nurse and locker in the middle, all important elements within the central 60 % of the width and 70 % of the height (the site crops the edges); camera at chest height, slight three-quarter angle.

Look: modern European hospital, cool neutral palette (white, pale blue, grey) with blue accents (#2E8EFF), natural pose, person not looking at the camera.

Do not include: patients, blood, medical procedures; readable text, signage, logos or names; watermarks or AI sparkle marks; handles or keypads on the locker; distorted hands; horror or dramatic grading.
```

### 7. Corporate office → `public/images/customers/office-head-office.jpg`
Must match: *Replacement hardware in the office, without a trip to IT*

```
Photorealistic editorial photo, 4:3 landscape, 2400 x 1800 px.

Scene: the bright lobby of a modern corporate head office in daylight: large windows, light stone floor, a few plants, a reception desk far behind and blurred. Against a wall stands a smart device locker: a waist-high row of three cabinets (about 90 cm), matte white / very light grey, softly rounded edges, no handles; the first cabinet has a black glass touch screen in its upper part with a round badge reader left of it and a small camera lens right of it, below it small drawers; the other cabinets are grids of drawers with fine soft grey gaps. One wide drawer is open and glows soft blue from inside.

An employee in business casual clothes (around 40, relaxed) puts a closed, plain laptop into the open blue-lit drawer: the faulty one going back, a replacement laptop already tucked under the other arm. Quick, effortless moment on the way to a meeting.

Composition: person and locker in the middle, all important elements within the central 60 % of the width and 70 % of the height (the site crops the edges); camera at chest height, three-quarter view.

Look: clean editorial photo for a B2B technology website, soft natural daylight, cool neutral palette (white, light grey, pale ice blue) with blue accents (#2E8EFF), natural pose, person not looking at the camera. No warm orange cast.

Do not include: readable text, logos or company names; brand names on laptops; watermarks or AI sparkle marks; handles or keypads on the locker; distorted hands.
```

### 8. Campus with ten companies → `public/images/customers/office-campus.jpg`
Must match: *Ten companies, one system, one lobby*

```
Photorealistic editorial photo, 4:3 landscape, 2400 x 1800 px.

Scene: the large shared lobby of a modern multi-company office campus in daylight: glass facade, exposed concrete, a seating area, people passing in the far background (blurred). Along one wall stands a long smart device locker: a waist-high row of five cabinets (about 90 cm), matte white / very light grey, softly rounded edges, no handles; the first cabinet has a black glass touch screen in its upper part with a round badge reader to its left, the others are grids of small and wide drawers with fine soft grey gaps. Two drawers at different ends are open and glow soft blue from inside.

Two employees from different companies (different lanyard colours, different clothing styles) use the locker at the same time, a comfortable distance apart: one taps a badge at the screen, the other takes a phone out of an open drawer. It reads as one shared system, used independently.

Composition: wide shot, the locker row running diagonally from the left into the middle, both people within the central 60 % of the width and 70 % of the height (the site crops the edges); camera at eye level.

Look: clean editorial photo for a B2B technology website, soft natural daylight, cool neutral palette (white, light grey, concrete, pale ice blue) with blue accents (#2E8EFF), natural poses, nobody looking at the camera.

Do not include: readable text, signage, logos or company names; watermarks or AI sparkle marks; handles or keypads on the locker; distorted hands.
```

---

## Home page — "Plan your Spind rollout" (resource card covers)

These are 3D renders, not photos, in the same look as the rest of the site's illustrations. All six share one style:

> **Style (part of every prompt below):** 3D render in a modern clay style: matte white and very light grey objects with softly rounded edges, soft global illumination and soft contact shadows, small glowing blue accents (#2E8EFF) such as light lines, dots and rings on the floor, on a deep navy‑black background (#0D1015) with a faint soft pool of light under the objects. Minimal, calm, techno. No dark outlines, no text, generous empty space around the objects.

### 9. Checklist → `public/images/resources/checklist.jpg`
Card: *Everything your site needs before the first locker arrives*

```
3D render, 16:10 landscape, 1600 x 1000 px.

Objects: a white clay clipboard standing at a slight angle with a checklist made of five rounded bars, the first three with small glowing blue tick circles; next to it a small, simple white clay locker (a rounded cabinet with a dark screen and a grid of drawers, one drawer glowing blue), a coiled clay tape measure and a clay power plug with a short cable. Arranged as a small still life on the floor, centred, all objects within the middle 70 % of the frame.

Style: 3D render in a modern clay style: matte white and very light grey objects with softly rounded edges, soft global illumination and soft contact shadows, small glowing blue accents (#2E8EFF) such as light lines, dots and rings on the floor, on a deep navy-black background (#0D1015) with a faint soft pool of light under the objects. Minimal, calm, techno. No dark outlines, generous empty space.

Do not include: any text, letters, numbers or logos; bright colours other than the blue accents; a cartoon or toy look; watermarks or AI sparkle marks.
```

### 10. Calculator → `public/images/resources/calculator.jpg`
Card: *See how much IT time Spind saves at your sites*

```
3D render, 16:10 landscape, 1600 x 1000 px.

Objects: a white clay bar chart of five rounded bars, falling from left to right, the last and lowest bar glowing blue; in front of it a small white clay stopwatch with a blue hand, and to the side a small, simple white clay locker (rounded cabinet, dark screen, grid of drawers). A thin glowing blue line on the floor runs along the tops of the bars. Centred, all objects within the middle 70 % of the frame.

Style: 3D render in a modern clay style: matte white and very light grey objects with softly rounded edges, soft global illumination and soft contact shadows, small glowing blue accents (#2E8EFF), on a deep navy-black background (#0D1015) with a faint soft pool of light under the objects. Minimal, calm, techno. No dark outlines, generous empty space.

Do not include: any text, letters, numbers, currency signs or logos; bright colours other than the blue accents; a cartoon or toy look; watermarks or AI sparkle marks.
```

### 11. Case studies → `public/images/resources/stories.jpg`
Card: *How IT teams run handovers with Spind*

```
3D render, 16:10 landscape, 1600 x 1000 px.

Objects: three small white clay buildings on round clay plinths, in a gentle arc: a low warehouse with a roller door, a hospital block with a simple cross shape, and an office tower. In front of each building stands a tiny white locker (rounded cabinet, dark screen, grid of drawers), each with one drawer glowing blue. Thin glowing blue dotted lines on the floor connect the three plinths. Above the middle building floats a small white clay speech bubble with two blue quotation marks. Centred, all objects within the middle 70 % of the frame.

Style: 3D render in a modern clay style: matte white and very light grey objects with softly rounded edges, soft global illumination and soft contact shadows, small glowing blue accents (#2E8EFF), on a deep navy-black background (#0D1015) with a faint soft pool of light under the objects. Minimal, calm, techno. No dark outlines, generous empty space.

Do not include: any text, letters, numbers or logos; red crosses (the hospital cross is white clay); bright colours other than the blue accents; a cartoon or toy look; watermarks or AI sparkle marks.
```

### 12. Integrations guide → `public/images/resources/integrations.jpg`
Card: *How Spind connects to your systems and partners*

```
3D render, 16:10 landscape, 1600 x 1000 px.

Objects: in the centre, a white clay locker (rounded cabinet with a dark screen in its upper part and a grid of drawers, one drawer glowing blue). Around it in a loose half circle, six small white clay tiles, standing like app icons, each with a simple glowing blue line symbol: a shield, a ticket, an ID card, two people, a speech bubble, a wrench. Thin glowing blue lines with small moving-light dots run along the floor from each tile to the locker. Centred, all objects within the middle 70 % of the frame.

Style: 3D render in a modern clay style: matte white and very light grey objects with softly rounded edges, soft global illumination and soft contact shadows, small glowing blue accents (#2E8EFF), on a deep navy-black background (#0D1015) with a faint soft pool of light under the objects. Minimal, calm, techno. No dark outlines, generous empty space.

Do not include: any text, letters, numbers or logos (the symbols are simple line icons only); bright colours other than the blue accents; a cartoon or toy look; watermarks or AI sparkle marks.
```

### 13. Video → `public/images/resources/video.jpg`
Card: *A real pickup, from the request to the open drawer*

```
3D render, 16:10 landscape, 1600 x 1000 px.

Objects: a white clay locker (rounded cabinet, dark screen in its upper part, grid of drawers) with one drawer pulled out and glowing blue, a small plain phone lying in it. In front of the locker, slightly to the right, a large round white clay disc standing upright with a blue play triangle in its centre. A thin rounded rectangle of soft blue light frames the scene like a video frame. Centred, all objects within the middle 70 % of the frame.

Style: 3D render in a modern clay style: matte white and very light grey objects with softly rounded edges, soft global illumination and soft contact shadows, small glowing blue accents (#2E8EFF), on a deep navy-black background (#0D1015) with a faint soft pool of light under the objects. Minimal, calm, techno. No dark outlines, generous empty space.

Do not include: any text, letters, numbers, timecodes or logos; a film camera or clapperboard; bright colours other than the blue accents; a cartoon or toy look; watermarks or AI sparkle marks.
```

### 14. Partner programme → `public/images/resources/partners.jpg`
Card: *Become a Spind partner in your region*

```
3D render, 16:10 landscape, 1600 x 1000 px.

Objects: a large flat round white clay disc lying on the floor like a simplified map of a region, with softly raised landmasses. On it stand four tiny white lockers (rounded cabinets with a dark screen and a grid of drawers) at different spots, each marked by a small glowing blue location ring. Thin glowing blue dotted routes link them. A small white clay delivery van drives along one route. Centred, all objects within the middle 70 % of the frame.

Style: 3D render in a modern clay style: matte white and very light grey objects with softly rounded edges, soft global illumination and soft contact shadows, small glowing blue accents (#2E8EFF), on a deep navy-black background (#0D1015) with a faint soft pool of light under the objects. Minimal, calm, techno. No dark outlines, generous empty space.

Do not include: any text, letters, numbers, flags or logos; real country outlines; bright colours other than the blue accents; a cartoon or toy look; watermarks or AI sparkle marks.
```
