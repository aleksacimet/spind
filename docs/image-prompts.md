# Image prompts for the SPIND website (photo set B)

New prompts for every photo the site shows, built on the real SPIND locker: **Otto and Lotte side by side, 200 cm tall, straight 90-degree angles everywhere, nearly white, subtle blue light only in an open drawer, and the same screen on every picture.** 24 pictures.

_Written 2026-12-04. The previous prompts (white waist-high locker) are in the git history of this file._

## How to use this file

1. Give each prompt block to the image model, one at a time (ChatGPT / GPT-image, Gemini / Imagen, Midjourney, Firefly, Figma AI). Every block is complete: it carries the full locker description, the scale and the style.
2. If the model takes reference images, also attach the Otto + Lotte drawing (`docs/reference/otto-lotte.png`) every time, so the screen, the two discs and the drawer grids come out the same on every picture.
3. Save each result under **exactly the file name in its block** (`.png`, `.jpg`, `.jpeg` or `.webp` all work) in **`public/images/set-b/`**.
4. That's it: each file replaces the current photo in its place (dev server: on the next reload; live site: on the next deploy). Places with no file there keep today's photo. To switch back to today's photos everywhere, set `PHOTO_SET = ''` in `src/content/flags.ts`.

### Instructions for an agent generating these images
Generate one image per block below. Name every image exactly as the block's "File name" says, with no other words, numbers or suffixes, and put all of them in `public/images/set-b/`. Before saving, check each image against the locker description: two modules (Otto with the screen, Lotte with 3 x 8 drawers) side by side, no curves anywhere except a tiny drawer edge radius, two equal discs each one quarter of the screen's height, the fixed screen layout (SPIND, two grey bars, a blue button), blue light only inside an open drawer, people a bit shorter than the 200 cm locker with natural hands and faces. Regenerate any image that fails a check.

## Checklist

| # | File name | Page | Section | Size |
|---|---|---|---|---|
| 1 | `locker-onboard-screen` | Locker page | What every SPIND has on board | 4:3, 2000 × 1500 |
| 2 | `locker-onboard-badge` | Locker page | What every SPIND has on board | 4:3, 2000 × 1500 |
| 3 | `locker-onboard-qr` | Locker page | What every SPIND has on board | 4:3, 2000 × 1500 |
| 4 | `locker-steps-request` | Locker page | From request to device in 4 steps | 4:3, 2000 × 1500 |
| 5 | `locker-steps-identify` | Locker page | From request to device in 4 steps | 4:3, 2000 × 1500 |
| 6 | `locker-steps-open` | Locker page | From request to device in 4 steps | 4:3, 2000 × 1500 |
| 7 | `locker-steps-tracked` | Locker page | From request to device in 4 steps | 4:3, 2000 × 1500 |
| 8 | `platform-roles-employee` | Platform page | Everyone sees only their own work | 4:3, 2400 × 1800 |
| 9 | `platform-roles-it-team` | Platform page | Everyone sees only their own work | 4:3, 2400 × 1800 |
| 10 | `platform-roles-service-partner` | Platform page | Everyone sees only their own work | 4:3, 2400 × 1800 |
| 11 | `platform-roles-shared-site` | Platform page | Everyone sees only their own work | 4:3, 2400 × 1800 |
| 12 | `usecases-faulty-device-swap` | Home page and use case pages | Use cases (home) and More use cases (use case pages) | 4:3, 2000 × 1500 |
| 13 | `usecases-temporary-device` | Home page and use case pages | Use cases (home) and More use cases (use case pages) | 4:3, 2000 × 1500 |
| 14 | `usecases-lost-device` | Home page and use case pages | Use cases (home) and More use cases (use case pages) | 4:3, 2000 × 1500 |
| 15 | `usecases-eou-rollout` | Home page and use case pages | Use cases (home) and More use cases (use case pages) | 4:3, 2000 × 1500 |
| 16 | `usecases-onboarding` | Home page and use case pages | Use cases (home) and More use cases (use case pages) | 4:3, 2000 × 1500 |
| 17 | `usecases-offboarding` | Home page and use case pages | Use cases (home) and More use cases (use case pages) | 4:3, 2000 × 1500 |
| 18 | `usecases-multi-site` | Home page and use case pages | Use cases (home) and More use cases (use case pages) | 4:3, 2000 × 1500 |
| 19 | `integrations-partners-field-service` | Integrations page | Who works at your lockers | 3:2, 2400 × 1600 |
| 20 | `integrations-partners-service-provider` | Integrations page | Who works at your lockers | 3:2, 2400 × 1600 |
| 21 | `integrations-partners-courier` | Integrations page | Who works at your lockers | 3:2, 2400 × 1600 |
| 22 | `integrations-partners-supplier` | Integrations page | Who works at your lockers | 3:2, 2400 × 1600 |
| 23 | `integrations-partners-repair` | Integrations page | Who works at your lockers | 3:2, 2400 × 1600 |
| 24 | `integrations-partners-own-it-team` | Integrations page | Who works at your lockers | 3:2, 2400 × 1600 |

Not generated: Pera Jovicki's portrait (`pera-jovicki.png`, use case pages and Contact) is a real person and stays a real photo.

---

## The SPIND locker (the same text is in every prompt)

THE LOCKER (must match exactly):
A SPIND smart device locker made of two modules standing side by side and touching, so they read as one locker: "Otto" on the left (the module with the screen) and "Lotte" on the right (drawers only).
- Shape: each module is a perfectly rectangular box, 200 cm high, about 140 cm wide and about 60 cm deep; together about 280 cm wide. Every edge and corner is a sharp 90-degree angle: flat top, flat vertical sides, flat front. Nothing is curved, rounded, bevelled or bulging. No roof, no plinth curve.
- Finish: matte, nearly white body (very light cool grey, about #F1F3F5); drawer fronts a touch whiter; fine, even light grey gaps (about 4 mm) between all drawer fronts. Only the drawer fronts have a tiny edge radius of 1 to 2 mm; nothing else is rounded.
- Drawers: no handles, no keypads, no hinges, no doors; every compartment is a drawer that slides straight out. Each drawer front has one short, thin horizontal light strip near its lower right corner, light grey when closed.
- Otto, top to bottom: in the upper third, a landscape touch screen (4:3), about two thirds of the module width wide, its top about 10 cm below the top of the locker, its centre about 155 cm above the floor; thin dark frame, sharp 90-degree corners, a faint blue glow around it. Left and right of the screen, centred on its height, sit two identical flat round dark charcoal discs (#1B222C), each with a diameter of one quarter of the screen's height. The left disc is the RFID badge reader and shows a small light grey contactless symbol (three curved arcs). The right disc is the QR code scanner, with a small dark blue glass lens in its centre; a QR code is held just below and in front of it to be scanned. Just below the screen, centred: a thin horizontal dark grey bar about a third of the screen's width. Below it, on the left: a small, barely visible grey outlined "SPIND" stamp. Then a grid of 3 columns x 3 rows of drawers, and at the bottom one wide drawer across the full module width.
- Lotte, top to bottom: a grid of 3 columns x 8 rows of equal drawers, same size and gaps as Otto's.
- The screen is always exactly this, on every picture: a smooth diagonal gradient from slate blue (#1C3658) at the top left to near-black navy (#0A1422) at the bottom right; at the top left the word "SPIND" in white bold sans-serif capitals; below it one long light grey bar and one shorter, dimmer grey bar (stand-ins for text lines); at the bottom left one solid bright blue (#0079FF) rectangular button with no text. Nothing else on the screen.
- Light: only an open drawer glows. Its inside is lit by a really subtle, soft blue light (#2E8EFF) and its little light strip turns soft blue. Closed drawers do not glow. The blue is subtle, never neon.

SCALE AND PEOPLE: the locker is 200 cm tall, so every adult (165 to 185 cm) is a bit shorter than it: the top of the locker is 15 to 35 cm above their head, the screen is at about their eye and chin level, Lotte's top drawers are above their head and Otto's wide bottom drawer is at ankle height. People are real, natural-looking adults with realistic anatomy, skin texture and hands (five fingers, natural grip), normal body proportions and normal size next to the locker; relaxed everyday poses; nobody looks at the camera.

**Reference:** `docs/reference/otto-lotte.png`, the Otto + Lotte drawing from Figma (screen with SPIND, two grey bars and a blue button; a disc on each side; Otto's 3 x 3 drawers and one wide drawer; Lotte's 3 x 8 drawers).

---

## Locker page — What every SPIND has on board

| Size to generate | How the site shows it |
|---|---|
| 4:3, 2000 × 1500 | Whole, up to 560 × 420 px on a grey stage. |

### 1. Touch screen → `public/images/set-b/locker-onboard-screen.png`
Shows: *Close-up of Otto's touch screen guiding a pickup*

```
File name: locker-onboard-screen.png

Photorealistic photo, 4:3 landscape, 2000 x 1500 px.

CONTEXT: a picture on the website of SPIND, a smart device locker that company IT uses to hand out, swap and take back laptops, phones and tablets without an IT person present.

SUBJECT: close-up of the upper part of Otto: the touch screen with its fixed layout, the two equal round discs left and right of it and the thin dark bar below. An employee's index finger, in a navy sleeve, reaches in from the right and is about to tap the blue button on the screen.

COMPOSITION: camera at screen height, turned about 20 degrees from the left; the screen fills about half of the frame, slightly right of centre, both discs fully visible; the edge of Lotte's top drawers just visible on the right; the bright office softly blurred behind.

THE LOCKER (must match exactly):
A SPIND smart device locker made of two modules standing side by side and touching, so they read as one locker: "Otto" on the left (the module with the screen) and "Lotte" on the right (drawers only).
- Shape: each module is a perfectly rectangular box, 200 cm high, about 140 cm wide and about 60 cm deep; together about 280 cm wide. Every edge and corner is a sharp 90-degree angle: flat top, flat vertical sides, flat front. Nothing is curved, rounded, bevelled or bulging. No roof, no plinth curve.
- Finish: matte, nearly white body (very light cool grey, about #F1F3F5); drawer fronts a touch whiter; fine, even light grey gaps (about 4 mm) between all drawer fronts. Only the drawer fronts have a tiny edge radius of 1 to 2 mm; nothing else is rounded.
- Drawers: no handles, no keypads, no hinges, no doors; every compartment is a drawer that slides straight out. Each drawer front has one short, thin horizontal light strip near its lower right corner, light grey when closed.
- Otto, top to bottom: in the upper third, a landscape touch screen (4:3), about two thirds of the module width wide, its top about 10 cm below the top of the locker, its centre about 155 cm above the floor; thin dark frame, sharp 90-degree corners, a faint blue glow around it. Left and right of the screen, centred on its height, sit two identical flat round dark charcoal discs (#1B222C), each with a diameter of one quarter of the screen's height. The left disc is the RFID badge reader and shows a small light grey contactless symbol (three curved arcs). The right disc is the QR code scanner, with a small dark blue glass lens in its centre; a QR code is held just below and in front of it to be scanned. Just below the screen, centred: a thin horizontal dark grey bar about a third of the screen's width. Below it, on the left: a small, barely visible grey outlined "SPIND" stamp. Then a grid of 3 columns x 3 rows of drawers, and at the bottom one wide drawer across the full module width.
- Lotte, top to bottom: a grid of 3 columns x 8 rows of equal drawers, same size and gaps as Otto's.
- The screen is always exactly this, on every picture: a smooth diagonal gradient from slate blue (#1C3658) at the top left to near-black navy (#0A1422) at the bottom right; at the top left the word "SPIND" in white bold sans-serif capitals; below it one long light grey bar and one shorter, dimmer grey bar (stand-ins for text lines); at the bottom left one solid bright blue (#0079FF) rectangular button with no text. Nothing else on the screen.
- Light: only an open drawer glows. Its inside is lit by a really subtle, soft blue light (#2E8EFF) and its little light strip turns soft blue. Closed drawers do not glow. The blue is subtle, never neon.

SCALE AND PEOPLE: the locker is 200 cm tall, so every adult (165 to 185 cm) is a bit shorter than it: the top of the locker is 15 to 35 cm above their head, the screen is at about their eye and chin level, Lotte's top drawers are above their head and Otto's wide bottom drawer is at ankle height. People are real, natural-looking adults with realistic anatomy, skin texture and hands (five fingers, natural grip), normal body proportions and normal size next to the locker; relaxed everyday poses; nobody looks at the camera.

LOOK: photorealistic editorial photography for a European B2B technology company. Bright, airy modern office, soft natural daylight, cool neutral palette (white, light grey, pale ice blue); the only strong colours are the navy screen and the subtle blue light of an open drawer. Shallow depth of field, no harsh shadows, no warm orange cast.

DO NOT INCLUDE: curves or rounded corners on the locker or the screen (except the tiny drawer edge radius); hinged doors, handles, keypads, roofs, coloured, patterned or printed panels; a different screen layout, or any text on the screen other than "SPIND"; discs of different sizes; readable text, logos or brand names anywhere else (devices, clothes, walls, boxes); stickers or labels on devices; people taller than the locker or oddly scaled; distorted hands, fingers or faces; watermarks or AI sparkle marks; a 3D render, cartoon or illustration look.
```

### 2. Badge reader → `public/images/set-b/locker-onboard-badge.png`
Shows: *An employee tapping a company badge on the reader*

```
File name: locker-onboard-badge.png

Photorealistic photo, 4:3 landscape, 2000 x 1500 px.

CONTEXT: a picture on the website of SPIND, a smart device locker that company IT uses to hand out, swap and take back laptops, phones and tablets without an IT person present.

SUBJECT: an employee holds a plain white plastic company ID card flat against the left disc (the RFID badge reader). A relaxed, small gesture: the person stands close beside Otto, side-on, elbow bent, forearm raised to about chest height (the reader is at about 155 cm, near their eye level); the card is held loosely between thumb and two fingers. The contactless symbol on the disc glows a little brighter. Hand, forearm, part of the torso and a dark lanyard are visible; no full face.

COMPOSITION: card and disc on the left third, the screen with its fixed layout to the right; camera slightly above and to the side so the arm runs along the locker front; close-up.

THE LOCKER (must match exactly):
A SPIND smart device locker made of two modules standing side by side and touching, so they read as one locker: "Otto" on the left (the module with the screen) and "Lotte" on the right (drawers only).
- Shape: each module is a perfectly rectangular box, 200 cm high, about 140 cm wide and about 60 cm deep; together about 280 cm wide. Every edge and corner is a sharp 90-degree angle: flat top, flat vertical sides, flat front. Nothing is curved, rounded, bevelled or bulging. No roof, no plinth curve.
- Finish: matte, nearly white body (very light cool grey, about #F1F3F5); drawer fronts a touch whiter; fine, even light grey gaps (about 4 mm) between all drawer fronts. Only the drawer fronts have a tiny edge radius of 1 to 2 mm; nothing else is rounded.
- Drawers: no handles, no keypads, no hinges, no doors; every compartment is a drawer that slides straight out. Each drawer front has one short, thin horizontal light strip near its lower right corner, light grey when closed.
- Otto, top to bottom: in the upper third, a landscape touch screen (4:3), about two thirds of the module width wide, its top about 10 cm below the top of the locker, its centre about 155 cm above the floor; thin dark frame, sharp 90-degree corners, a faint blue glow around it. Left and right of the screen, centred on its height, sit two identical flat round dark charcoal discs (#1B222C), each with a diameter of one quarter of the screen's height. The left disc is the RFID badge reader and shows a small light grey contactless symbol (three curved arcs). The right disc is the QR code scanner, with a small dark blue glass lens in its centre; a QR code is held just below and in front of it to be scanned. Just below the screen, centred: a thin horizontal dark grey bar about a third of the screen's width. Below it, on the left: a small, barely visible grey outlined "SPIND" stamp. Then a grid of 3 columns x 3 rows of drawers, and at the bottom one wide drawer across the full module width.
- Lotte, top to bottom: a grid of 3 columns x 8 rows of equal drawers, same size and gaps as Otto's.
- The screen is always exactly this, on every picture: a smooth diagonal gradient from slate blue (#1C3658) at the top left to near-black navy (#0A1422) at the bottom right; at the top left the word "SPIND" in white bold sans-serif capitals; below it one long light grey bar and one shorter, dimmer grey bar (stand-ins for text lines); at the bottom left one solid bright blue (#0079FF) rectangular button with no text. Nothing else on the screen.
- Light: only an open drawer glows. Its inside is lit by a really subtle, soft blue light (#2E8EFF) and its little light strip turns soft blue. Closed drawers do not glow. The blue is subtle, never neon.

SCALE AND PEOPLE: the locker is 200 cm tall, so every adult (165 to 185 cm) is a bit shorter than it: the top of the locker is 15 to 35 cm above their head, the screen is at about their eye and chin level, Lotte's top drawers are above their head and Otto's wide bottom drawer is at ankle height. People are real, natural-looking adults with realistic anatomy, skin texture and hands (five fingers, natural grip), normal body proportions and normal size next to the locker; relaxed everyday poses; nobody looks at the camera.

LOOK: photorealistic editorial photography for a European B2B technology company. Bright, airy modern office, soft natural daylight, cool neutral palette (white, light grey, pale ice blue); the only strong colours are the navy screen and the subtle blue light of an open drawer. Shallow depth of field, no harsh shadows, no warm orange cast.

DO NOT INCLUDE: curves or rounded corners on the locker or the screen (except the tiny drawer edge radius); hinged doors, handles, keypads, roofs, coloured, patterned or printed panels; a different screen layout, or any text on the screen other than "SPIND"; discs of different sizes; readable text, logos or brand names anywhere else (devices, clothes, walls, boxes); stickers or labels on devices; people taller than the locker or oddly scaled; distorted hands, fingers or faces; watermarks or AI sparkle marks; a 3D render, cartoon or illustration look.
```

### 3. QR scanner → `public/images/set-b/locker-onboard-qr.png`
Shows: *A phone with a QR code held up to the scanner*

```
File name: locker-onboard-qr.png

Photorealistic photo, 4:3 landscape, 2000 x 1500 px.

CONTEXT: a picture on the website of SPIND, a smart device locker that company IT uses to hand out, swap and take back laptops, phones and tablets without an IT person present.

SUBJECT: a hand holds an ordinary modern smartphone (thin dark bezel, no logo) flat, screen facing up and slightly tilted toward the locker, just below and a few centimetres in front of the right disc (the QR code scanner). The phone screen shows a QR-code-like square pattern (black on white, need not be scannable) inside a dark navy app. A faint blue scanning light falls from the lens onto the phone.

COMPOSITION: camera at the height of the disc, from slightly below and to the right; disc and phone right of centre, the right part of the screen with its fixed layout visible on the left; close-up, shallow depth of field.

THE LOCKER (must match exactly):
A SPIND smart device locker made of two modules standing side by side and touching, so they read as one locker: "Otto" on the left (the module with the screen) and "Lotte" on the right (drawers only).
- Shape: each module is a perfectly rectangular box, 200 cm high, about 140 cm wide and about 60 cm deep; together about 280 cm wide. Every edge and corner is a sharp 90-degree angle: flat top, flat vertical sides, flat front. Nothing is curved, rounded, bevelled or bulging. No roof, no plinth curve.
- Finish: matte, nearly white body (very light cool grey, about #F1F3F5); drawer fronts a touch whiter; fine, even light grey gaps (about 4 mm) between all drawer fronts. Only the drawer fronts have a tiny edge radius of 1 to 2 mm; nothing else is rounded.
- Drawers: no handles, no keypads, no hinges, no doors; every compartment is a drawer that slides straight out. Each drawer front has one short, thin horizontal light strip near its lower right corner, light grey when closed.
- Otto, top to bottom: in the upper third, a landscape touch screen (4:3), about two thirds of the module width wide, its top about 10 cm below the top of the locker, its centre about 155 cm above the floor; thin dark frame, sharp 90-degree corners, a faint blue glow around it. Left and right of the screen, centred on its height, sit two identical flat round dark charcoal discs (#1B222C), each with a diameter of one quarter of the screen's height. The left disc is the RFID badge reader and shows a small light grey contactless symbol (three curved arcs). The right disc is the QR code scanner, with a small dark blue glass lens in its centre; a QR code is held just below and in front of it to be scanned. Just below the screen, centred: a thin horizontal dark grey bar about a third of the screen's width. Below it, on the left: a small, barely visible grey outlined "SPIND" stamp. Then a grid of 3 columns x 3 rows of drawers, and at the bottom one wide drawer across the full module width.
- Lotte, top to bottom: a grid of 3 columns x 8 rows of equal drawers, same size and gaps as Otto's.
- The screen is always exactly this, on every picture: a smooth diagonal gradient from slate blue (#1C3658) at the top left to near-black navy (#0A1422) at the bottom right; at the top left the word "SPIND" in white bold sans-serif capitals; below it one long light grey bar and one shorter, dimmer grey bar (stand-ins for text lines); at the bottom left one solid bright blue (#0079FF) rectangular button with no text. Nothing else on the screen.
- Light: only an open drawer glows. Its inside is lit by a really subtle, soft blue light (#2E8EFF) and its little light strip turns soft blue. Closed drawers do not glow. The blue is subtle, never neon.

SCALE AND PEOPLE: the locker is 200 cm tall, so every adult (165 to 185 cm) is a bit shorter than it: the top of the locker is 15 to 35 cm above their head, the screen is at about their eye and chin level, Lotte's top drawers are above their head and Otto's wide bottom drawer is at ankle height. People are real, natural-looking adults with realistic anatomy, skin texture and hands (five fingers, natural grip), normal body proportions and normal size next to the locker; relaxed everyday poses; nobody looks at the camera.

LOOK: photorealistic editorial photography for a European B2B technology company. Bright, airy modern office, soft natural daylight, cool neutral palette (white, light grey, pale ice blue); the only strong colours are the navy screen and the subtle blue light of an open drawer. Shallow depth of field, no harsh shadows, no warm orange cast.

DO NOT INCLUDE: curves or rounded corners on the locker or the screen (except the tiny drawer edge radius); hinged doors, handles, keypads, roofs, coloured, patterned or printed panels; a different screen layout, or any text on the screen other than "SPIND"; discs of different sizes; readable text, logos or brand names anywhere else (devices, clothes, walls, boxes); stickers or labels on devices; people taller than the locker or oddly scaled; distorted hands, fingers or faces; watermarks or AI sparkle marks; a 3D render, cartoon or illustration look.
```

---

## Locker page — From request to device in 4 steps

| Size to generate | How the site shows it |
|---|---|
| 4:3, 2000 × 1500 | Whole at the top of each card, about 600 × 450 px. |

### 4. Request → `public/images/set-b/locker-steps-request.png`
Shows: *An employee requesting a replacement laptop on their phone*

```
File name: locker-steps-request.png

Photorealistic photo, 4:3 landscape, 2000 x 1500 px.

CONTEXT: a picture on the website of SPIND, a smart device locker that company IT uses to hand out, swap and take back laptops, phones and tablets without an IT person present.

SUBJECT: the same employee in all of these steps: a woman around 30, about 168 cm tall, navy blazer over a light top, dark blue lanyard, no logos, sits at a bright desk in a modern office; her silver laptop stands open in front of her with a dark (switched-off) screen. She holds an ordinary smartphone and types a short message with her thumb; the phone shows a normal-looking chat with a few message bubbles, text far too small to read. Calm, slight smile. Far behind her, out of focus, the SPIND locker (Otto and Lotte side by side) stands against a wall, its navy screen recognisable.

COMPOSITION: camera slightly above desk height, 50 mm look, three-quarter view from her right so the phone is clearly visible; she, the phone and the laptop are the subject in the middle of the frame.

THE LOCKER (must match exactly):
A SPIND smart device locker made of two modules standing side by side and touching, so they read as one locker: "Otto" on the left (the module with the screen) and "Lotte" on the right (drawers only).
- Shape: each module is a perfectly rectangular box, 200 cm high, about 140 cm wide and about 60 cm deep; together about 280 cm wide. Every edge and corner is a sharp 90-degree angle: flat top, flat vertical sides, flat front. Nothing is curved, rounded, bevelled or bulging. No roof, no plinth curve.
- Finish: matte, nearly white body (very light cool grey, about #F1F3F5); drawer fronts a touch whiter; fine, even light grey gaps (about 4 mm) between all drawer fronts. Only the drawer fronts have a tiny edge radius of 1 to 2 mm; nothing else is rounded.
- Drawers: no handles, no keypads, no hinges, no doors; every compartment is a drawer that slides straight out. Each drawer front has one short, thin horizontal light strip near its lower right corner, light grey when closed.
- Otto, top to bottom: in the upper third, a landscape touch screen (4:3), about two thirds of the module width wide, its top about 10 cm below the top of the locker, its centre about 155 cm above the floor; thin dark frame, sharp 90-degree corners, a faint blue glow around it. Left and right of the screen, centred on its height, sit two identical flat round dark charcoal discs (#1B222C), each with a diameter of one quarter of the screen's height. The left disc is the RFID badge reader and shows a small light grey contactless symbol (three curved arcs). The right disc is the QR code scanner, with a small dark blue glass lens in its centre; a QR code is held just below and in front of it to be scanned. Just below the screen, centred: a thin horizontal dark grey bar about a third of the screen's width. Below it, on the left: a small, barely visible grey outlined "SPIND" stamp. Then a grid of 3 columns x 3 rows of drawers, and at the bottom one wide drawer across the full module width.
- Lotte, top to bottom: a grid of 3 columns x 8 rows of equal drawers, same size and gaps as Otto's.
- The screen is always exactly this, on every picture: a smooth diagonal gradient from slate blue (#1C3658) at the top left to near-black navy (#0A1422) at the bottom right; at the top left the word "SPIND" in white bold sans-serif capitals; below it one long light grey bar and one shorter, dimmer grey bar (stand-ins for text lines); at the bottom left one solid bright blue (#0079FF) rectangular button with no text. Nothing else on the screen.
- Light: only an open drawer glows. Its inside is lit by a really subtle, soft blue light (#2E8EFF) and its little light strip turns soft blue. Closed drawers do not glow. The blue is subtle, never neon.

SCALE AND PEOPLE: the locker is 200 cm tall, so every adult (165 to 185 cm) is a bit shorter than it: the top of the locker is 15 to 35 cm above their head, the screen is at about their eye and chin level, Lotte's top drawers are above their head and Otto's wide bottom drawer is at ankle height. People are real, natural-looking adults with realistic anatomy, skin texture and hands (five fingers, natural grip), normal body proportions and normal size next to the locker; relaxed everyday poses; nobody looks at the camera.

LOOK: photorealistic editorial photography for a European B2B technology company. Bright, airy modern office, soft natural daylight, cool neutral palette (white, light grey, pale ice blue); the only strong colours are the navy screen and the subtle blue light of an open drawer. Shallow depth of field, no harsh shadows, no warm orange cast.

DO NOT INCLUDE: curves or rounded corners on the locker or the screen (except the tiny drawer edge radius); hinged doors, handles, keypads, roofs, coloured, patterned or printed panels; a different screen layout, or any text on the screen other than "SPIND"; discs of different sizes; readable text, logos or brand names anywhere else (devices, clothes, walls, boxes); stickers or labels on devices; people taller than the locker or oddly scaled; distorted hands, fingers or faces; watermarks or AI sparkle marks; a 3D render, cartoon or illustration look.
```

### 5. Identify → `public/images/set-b/locker-steps-identify.png`
Shows: *An employee tapping a company badge on the locker*

```
File name: locker-steps-identify.png

Photorealistic photo, 4:3 landscape, 2000 x 1500 px.

CONTEXT: a picture on the website of SPIND, a smart device locker that company IT uses to hand out, swap and take back laptops, phones and tablets without an IT person present.

SUBJECT: the same employee in all of these steps: a woman around 30, about 168 cm tall, navy blazer over a light top, dark blue lanyard, no logos, stands at the locker and holds a plain white ID card flat against the left disc (RFID reader) beside Otto's screen; the contactless symbol glows a little brighter. Her height matches the locker: the screen is at her eye level and the top of the locker is clearly above her head.

COMPOSITION: camera at chest height, three-quarter view from the left, 35 to 50 mm; she is seen from the knees up beside Otto, with the screen, both discs and the start of Lotte in the frame; she and the reader sit in the middle of the frame.

THE LOCKER (must match exactly):
A SPIND smart device locker made of two modules standing side by side and touching, so they read as one locker: "Otto" on the left (the module with the screen) and "Lotte" on the right (drawers only).
- Shape: each module is a perfectly rectangular box, 200 cm high, about 140 cm wide and about 60 cm deep; together about 280 cm wide. Every edge and corner is a sharp 90-degree angle: flat top, flat vertical sides, flat front. Nothing is curved, rounded, bevelled or bulging. No roof, no plinth curve.
- Finish: matte, nearly white body (very light cool grey, about #F1F3F5); drawer fronts a touch whiter; fine, even light grey gaps (about 4 mm) between all drawer fronts. Only the drawer fronts have a tiny edge radius of 1 to 2 mm; nothing else is rounded.
- Drawers: no handles, no keypads, no hinges, no doors; every compartment is a drawer that slides straight out. Each drawer front has one short, thin horizontal light strip near its lower right corner, light grey when closed.
- Otto, top to bottom: in the upper third, a landscape touch screen (4:3), about two thirds of the module width wide, its top about 10 cm below the top of the locker, its centre about 155 cm above the floor; thin dark frame, sharp 90-degree corners, a faint blue glow around it. Left and right of the screen, centred on its height, sit two identical flat round dark charcoal discs (#1B222C), each with a diameter of one quarter of the screen's height. The left disc is the RFID badge reader and shows a small light grey contactless symbol (three curved arcs). The right disc is the QR code scanner, with a small dark blue glass lens in its centre; a QR code is held just below and in front of it to be scanned. Just below the screen, centred: a thin horizontal dark grey bar about a third of the screen's width. Below it, on the left: a small, barely visible grey outlined "SPIND" stamp. Then a grid of 3 columns x 3 rows of drawers, and at the bottom one wide drawer across the full module width.
- Lotte, top to bottom: a grid of 3 columns x 8 rows of equal drawers, same size and gaps as Otto's.
- The screen is always exactly this, on every picture: a smooth diagonal gradient from slate blue (#1C3658) at the top left to near-black navy (#0A1422) at the bottom right; at the top left the word "SPIND" in white bold sans-serif capitals; below it one long light grey bar and one shorter, dimmer grey bar (stand-ins for text lines); at the bottom left one solid bright blue (#0079FF) rectangular button with no text. Nothing else on the screen.
- Light: only an open drawer glows. Its inside is lit by a really subtle, soft blue light (#2E8EFF) and its little light strip turns soft blue. Closed drawers do not glow. The blue is subtle, never neon.

SCALE AND PEOPLE: the locker is 200 cm tall, so every adult (165 to 185 cm) is a bit shorter than it: the top of the locker is 15 to 35 cm above their head, the screen is at about their eye and chin level, Lotte's top drawers are above their head and Otto's wide bottom drawer is at ankle height. People are real, natural-looking adults with realistic anatomy, skin texture and hands (five fingers, natural grip), normal body proportions and normal size next to the locker; relaxed everyday poses; nobody looks at the camera.

LOOK: photorealistic editorial photography for a European B2B technology company. Bright, airy modern office, soft natural daylight, cool neutral palette (white, light grey, pale ice blue); the only strong colours are the navy screen and the subtle blue light of an open drawer. Shallow depth of field, no harsh shadows, no warm orange cast.

DO NOT INCLUDE: curves or rounded corners on the locker or the screen (except the tiny drawer edge radius); hinged doors, handles, keypads, roofs, coloured, patterned or printed panels; a different screen layout, or any text on the screen other than "SPIND"; discs of different sizes; readable text, logos or brand names anywhere else (devices, clothes, walls, boxes); stickers or labels on devices; people taller than the locker or oddly scaled; distorted hands, fingers or faces; watermarks or AI sparkle marks; a 3D render, cartoon or illustration look.
```

### 6. Open → `public/images/set-b/locker-steps-open.png`
Shows: *An open, blue-lit drawer with a laptop inside*

```
File name: locker-steps-open.png

Photorealistic photo, 4:3 landscape, 2000 x 1500 px.

CONTEXT: a picture on the website of SPIND, a smart device locker that company IT uses to hand out, swap and take back laptops, phones and tablets without an IT person present.

SUBJECT: one drawer in Lotte at waist height is pulled out about 30 cm; its inside glows with the subtle blue light and its light strip is soft blue; all other drawers are closed. the same employee in all of these steps: a woman around 30, about 168 cm tall, navy blazer over a light top, dark blue lanyard, no logos, lifts a new closed silver laptop out of the drawer with one hand and holds her old closed laptop in the other, ready to put it in.

COMPOSITION: three-quarter view from the left at drawer height, 35 to 50 mm; the open drawer and her hands in the middle of the frame, her upper body and a part of the locker above (screen edge visible) for scale.

THE LOCKER (must match exactly):
A SPIND smart device locker made of two modules standing side by side and touching, so they read as one locker: "Otto" on the left (the module with the screen) and "Lotte" on the right (drawers only).
- Shape: each module is a perfectly rectangular box, 200 cm high, about 140 cm wide and about 60 cm deep; together about 280 cm wide. Every edge and corner is a sharp 90-degree angle: flat top, flat vertical sides, flat front. Nothing is curved, rounded, bevelled or bulging. No roof, no plinth curve.
- Finish: matte, nearly white body (very light cool grey, about #F1F3F5); drawer fronts a touch whiter; fine, even light grey gaps (about 4 mm) between all drawer fronts. Only the drawer fronts have a tiny edge radius of 1 to 2 mm; nothing else is rounded.
- Drawers: no handles, no keypads, no hinges, no doors; every compartment is a drawer that slides straight out. Each drawer front has one short, thin horizontal light strip near its lower right corner, light grey when closed.
- Otto, top to bottom: in the upper third, a landscape touch screen (4:3), about two thirds of the module width wide, its top about 10 cm below the top of the locker, its centre about 155 cm above the floor; thin dark frame, sharp 90-degree corners, a faint blue glow around it. Left and right of the screen, centred on its height, sit two identical flat round dark charcoal discs (#1B222C), each with a diameter of one quarter of the screen's height. The left disc is the RFID badge reader and shows a small light grey contactless symbol (three curved arcs). The right disc is the QR code scanner, with a small dark blue glass lens in its centre; a QR code is held just below and in front of it to be scanned. Just below the screen, centred: a thin horizontal dark grey bar about a third of the screen's width. Below it, on the left: a small, barely visible grey outlined "SPIND" stamp. Then a grid of 3 columns x 3 rows of drawers, and at the bottom one wide drawer across the full module width.
- Lotte, top to bottom: a grid of 3 columns x 8 rows of equal drawers, same size and gaps as Otto's.
- The screen is always exactly this, on every picture: a smooth diagonal gradient from slate blue (#1C3658) at the top left to near-black navy (#0A1422) at the bottom right; at the top left the word "SPIND" in white bold sans-serif capitals; below it one long light grey bar and one shorter, dimmer grey bar (stand-ins for text lines); at the bottom left one solid bright blue (#0079FF) rectangular button with no text. Nothing else on the screen.
- Light: only an open drawer glows. Its inside is lit by a really subtle, soft blue light (#2E8EFF) and its little light strip turns soft blue. Closed drawers do not glow. The blue is subtle, never neon.

SCALE AND PEOPLE: the locker is 200 cm tall, so every adult (165 to 185 cm) is a bit shorter than it: the top of the locker is 15 to 35 cm above their head, the screen is at about their eye and chin level, Lotte's top drawers are above their head and Otto's wide bottom drawer is at ankle height. People are real, natural-looking adults with realistic anatomy, skin texture and hands (five fingers, natural grip), normal body proportions and normal size next to the locker; relaxed everyday poses; nobody looks at the camera.

LOOK: photorealistic editorial photography for a European B2B technology company. Bright, airy modern office, soft natural daylight, cool neutral palette (white, light grey, pale ice blue); the only strong colours are the navy screen and the subtle blue light of an open drawer. Shallow depth of field, no harsh shadows, no warm orange cast.

DO NOT INCLUDE: curves or rounded corners on the locker or the screen (except the tiny drawer edge radius); hinged doors, handles, keypads, roofs, coloured, patterned or printed panels; a different screen layout, or any text on the screen other than "SPIND"; discs of different sizes; readable text, logos or brand names anywhere else (devices, clothes, walls, boxes); stickers or labels on devices; people taller than the locker or oddly scaled; distorted hands, fingers or faces; watermarks or AI sparkle marks; a 3D render, cartoon or illustration look.
```

### 7. Track → `public/images/set-b/locker-steps-tracked.png`
Shows: *IT checking the handover log on a laptop*

```
File name: locker-steps-tracked.png

Photorealistic photo, 4:3 landscape, 2000 x 1500 px.

CONTEXT: a picture on the website of SPIND, a smart device locker that company IT uses to hand out, swap and take back laptops, phones and tablets without an IT person present.

SUBJECT: an IT manager (man, around 40, smart casual, plain grey knit, no logos) sits at a clean desk in a bright IT office and looks with a relaxed, satisfied expression at a large monitor showing the IT application described below; a coffee cup beside the keyboard. Through a glass wall far behind him, out of focus, the SPIND locker (Otto and Lotte) is just recognisable by its white drawer grid and navy screen.

COMPOSITION: camera behind and beside his shoulder, 35 to 50 mm, so the screen and his profile both read; the monitor sharp, the rest soft.

THE IT APPLICATION ON THE SCREEN: a light business web app: light grey page background; a white left sidebar with a small dark logo square at the top and a vertical list of about ten menu items, each a small icon and a short grey label, one item filled solid indigo (#5B5BF0) with white text; at the top of the page a title, two tabs (the first underlined in indigo) and a wide search field; below, a grid of white cards with thin borders, each with a small square icon, a name and an address line in grey, a box with a large green number on the right, a thin pale indigo progress bar and three outlined buttons in a row; a round indigo button in the bottom right corner. All text far too small to read.

THE LOCKER (must match exactly):
A SPIND smart device locker made of two modules standing side by side and touching, so they read as one locker: "Otto" on the left (the module with the screen) and "Lotte" on the right (drawers only).
- Shape: each module is a perfectly rectangular box, 200 cm high, about 140 cm wide and about 60 cm deep; together about 280 cm wide. Every edge and corner is a sharp 90-degree angle: flat top, flat vertical sides, flat front. Nothing is curved, rounded, bevelled or bulging. No roof, no plinth curve.
- Finish: matte, nearly white body (very light cool grey, about #F1F3F5); drawer fronts a touch whiter; fine, even light grey gaps (about 4 mm) between all drawer fronts. Only the drawer fronts have a tiny edge radius of 1 to 2 mm; nothing else is rounded.
- Drawers: no handles, no keypads, no hinges, no doors; every compartment is a drawer that slides straight out. Each drawer front has one short, thin horizontal light strip near its lower right corner, light grey when closed.
- Otto, top to bottom: in the upper third, a landscape touch screen (4:3), about two thirds of the module width wide, its top about 10 cm below the top of the locker, its centre about 155 cm above the floor; thin dark frame, sharp 90-degree corners, a faint blue glow around it. Left and right of the screen, centred on its height, sit two identical flat round dark charcoal discs (#1B222C), each with a diameter of one quarter of the screen's height. The left disc is the RFID badge reader and shows a small light grey contactless symbol (three curved arcs). The right disc is the QR code scanner, with a small dark blue glass lens in its centre; a QR code is held just below and in front of it to be scanned. Just below the screen, centred: a thin horizontal dark grey bar about a third of the screen's width. Below it, on the left: a small, barely visible grey outlined "SPIND" stamp. Then a grid of 3 columns x 3 rows of drawers, and at the bottom one wide drawer across the full module width.
- Lotte, top to bottom: a grid of 3 columns x 8 rows of equal drawers, same size and gaps as Otto's.
- The screen is always exactly this, on every picture: a smooth diagonal gradient from slate blue (#1C3658) at the top left to near-black navy (#0A1422) at the bottom right; at the top left the word "SPIND" in white bold sans-serif capitals; below it one long light grey bar and one shorter, dimmer grey bar (stand-ins for text lines); at the bottom left one solid bright blue (#0079FF) rectangular button with no text. Nothing else on the screen.
- Light: only an open drawer glows. Its inside is lit by a really subtle, soft blue light (#2E8EFF) and its little light strip turns soft blue. Closed drawers do not glow. The blue is subtle, never neon.

SCALE AND PEOPLE: the locker is 200 cm tall, so every adult (165 to 185 cm) is a bit shorter than it: the top of the locker is 15 to 35 cm above their head, the screen is at about their eye and chin level, Lotte's top drawers are above their head and Otto's wide bottom drawer is at ankle height. People are real, natural-looking adults with realistic anatomy, skin texture and hands (five fingers, natural grip), normal body proportions and normal size next to the locker; relaxed everyday poses; nobody looks at the camera.

LOOK: photorealistic editorial photography for a European B2B technology company. Bright, airy modern office, soft natural daylight, cool neutral palette (white, light grey, pale ice blue); the only strong colours are the navy screen and the subtle blue light of an open drawer. Shallow depth of field, no harsh shadows, no warm orange cast.

DO NOT INCLUDE: curves or rounded corners on the locker or the screen (except the tiny drawer edge radius); hinged doors, handles, keypads, roofs, coloured, patterned or printed panels; a different screen layout, or any text on the screen other than "SPIND"; discs of different sizes; readable text, logos or brand names anywhere else (devices, clothes, walls, boxes); stickers or labels on devices; people taller than the locker or oddly scaled; distorted hands, fingers or faces; watermarks or AI sparkle marks; a 3D render, cartoon or illustration look.
```

---

## Platform page — Everyone sees only their own work

| Size to generate | How the site shows it |
|---|---|
| 4:3, 2400 × 1800 | Cropped to fill: about 1.15 : 1 on desktop, 1.4 : 1 on phones. Subject in the middle 60 % of the width and 70 % of the height. |

### 8. Employee → `public/images/set-b/platform-roles-employee.png`
Shows: *An employee picking up a laptop from an open, blue-lit drawer*

```
File name: platform-roles-employee.png

Photorealistic photo, 4:3 landscape, 2400 x 1800 px.

CONTEXT: a picture on the website of SPIND, a smart device locker that company IT uses to hand out, swap and take back laptops, phones and tablets without an IT person present.

SUBJECT: in a bright modern office, an employee (around 30, smart casual, company badge on a lanyard) lifts a closed silver laptop out of a drawer in Lotte at chest height that glows with the subtle blue light, glancing down at it. A quick, everyday moment; nobody else around.

COMPOSITION: camera at chest height, three-quarter view, 35 mm; the whole locker (Otto and Lotte) visible from top to floor so the person's height reads against the 200 cm locker. Keep the people and the open drawer inside the middle 60 % of the width and 70 % of the height (the site crops the edges).

THE LOCKER (must match exactly):
A SPIND smart device locker made of two modules standing side by side and touching, so they read as one locker: "Otto" on the left (the module with the screen) and "Lotte" on the right (drawers only).
- Shape: each module is a perfectly rectangular box, 200 cm high, about 140 cm wide and about 60 cm deep; together about 280 cm wide. Every edge and corner is a sharp 90-degree angle: flat top, flat vertical sides, flat front. Nothing is curved, rounded, bevelled or bulging. No roof, no plinth curve.
- Finish: matte, nearly white body (very light cool grey, about #F1F3F5); drawer fronts a touch whiter; fine, even light grey gaps (about 4 mm) between all drawer fronts. Only the drawer fronts have a tiny edge radius of 1 to 2 mm; nothing else is rounded.
- Drawers: no handles, no keypads, no hinges, no doors; every compartment is a drawer that slides straight out. Each drawer front has one short, thin horizontal light strip near its lower right corner, light grey when closed.
- Otto, top to bottom: in the upper third, a landscape touch screen (4:3), about two thirds of the module width wide, its top about 10 cm below the top of the locker, its centre about 155 cm above the floor; thin dark frame, sharp 90-degree corners, a faint blue glow around it. Left and right of the screen, centred on its height, sit two identical flat round dark charcoal discs (#1B222C), each with a diameter of one quarter of the screen's height. The left disc is the RFID badge reader and shows a small light grey contactless symbol (three curved arcs). The right disc is the QR code scanner, with a small dark blue glass lens in its centre; a QR code is held just below and in front of it to be scanned. Just below the screen, centred: a thin horizontal dark grey bar about a third of the screen's width. Below it, on the left: a small, barely visible grey outlined "SPIND" stamp. Then a grid of 3 columns x 3 rows of drawers, and at the bottom one wide drawer across the full module width.
- Lotte, top to bottom: a grid of 3 columns x 8 rows of equal drawers, same size and gaps as Otto's.
- The screen is always exactly this, on every picture: a smooth diagonal gradient from slate blue (#1C3658) at the top left to near-black navy (#0A1422) at the bottom right; at the top left the word "SPIND" in white bold sans-serif capitals; below it one long light grey bar and one shorter, dimmer grey bar (stand-ins for text lines); at the bottom left one solid bright blue (#0079FF) rectangular button with no text. Nothing else on the screen.
- Light: only an open drawer glows. Its inside is lit by a really subtle, soft blue light (#2E8EFF) and its little light strip turns soft blue. Closed drawers do not glow. The blue is subtle, never neon.

SCALE AND PEOPLE: the locker is 200 cm tall, so every adult (165 to 185 cm) is a bit shorter than it: the top of the locker is 15 to 35 cm above their head, the screen is at about their eye and chin level, Lotte's top drawers are above their head and Otto's wide bottom drawer is at ankle height. People are real, natural-looking adults with realistic anatomy, skin texture and hands (five fingers, natural grip), normal body proportions and normal size next to the locker; relaxed everyday poses; nobody looks at the camera.

LOOK: photorealistic editorial photography for a European B2B technology company. Bright, airy modern office, soft natural daylight, cool neutral palette (white, light grey, pale ice blue); the only strong colours are the navy screen and the subtle blue light of an open drawer. Shallow depth of field, no harsh shadows, no warm orange cast.

DO NOT INCLUDE: curves or rounded corners on the locker or the screen (except the tiny drawer edge radius); hinged doors, handles, keypads, roofs, coloured, patterned or printed panels; a different screen layout, or any text on the screen other than "SPIND"; discs of different sizes; readable text, logos or brand names anywhere else (devices, clothes, walls, boxes); stickers or labels on devices; people taller than the locker or oddly scaled; distorted hands, fingers or faces; watermarks or AI sparkle marks; a 3D render, cartoon or illustration look.
```

### 9. IT team → `public/images/set-b/platform-roles-it-team.png`
Shows: *An IT colleague with a tablet checking the locker*

```
File name: platform-roles-it-team.png

Photorealistic photo, 4:3 landscape, 2400 x 1800 px.

CONTEXT: a picture on the website of SPIND, a smart device locker that company IT uses to hand out, swap and take back laptops, phones and tablets without an IT person present.

SUBJECT: an IT colleague (woman, around 35, navy blazer, dark blue lanyard, no logos) stands beside the locker and checks a plain tablet in one hand; next to her one drawer in Lotte at waist height is pulled out with a closed laptop inside, glowing with the subtle blue light. Calm and in control.

COMPOSITION: camera at chest height, three-quarter view from the left, 35 mm; she stands at Otto's left edge, the whole locker visible top to floor. Keep the people and the open drawer inside the middle 60 % of the width and 70 % of the height (the site crops the edges).

THE LOCKER (must match exactly):
A SPIND smart device locker made of two modules standing side by side and touching, so they read as one locker: "Otto" on the left (the module with the screen) and "Lotte" on the right (drawers only).
- Shape: each module is a perfectly rectangular box, 200 cm high, about 140 cm wide and about 60 cm deep; together about 280 cm wide. Every edge and corner is a sharp 90-degree angle: flat top, flat vertical sides, flat front. Nothing is curved, rounded, bevelled or bulging. No roof, no plinth curve.
- Finish: matte, nearly white body (very light cool grey, about #F1F3F5); drawer fronts a touch whiter; fine, even light grey gaps (about 4 mm) between all drawer fronts. Only the drawer fronts have a tiny edge radius of 1 to 2 mm; nothing else is rounded.
- Drawers: no handles, no keypads, no hinges, no doors; every compartment is a drawer that slides straight out. Each drawer front has one short, thin horizontal light strip near its lower right corner, light grey when closed.
- Otto, top to bottom: in the upper third, a landscape touch screen (4:3), about two thirds of the module width wide, its top about 10 cm below the top of the locker, its centre about 155 cm above the floor; thin dark frame, sharp 90-degree corners, a faint blue glow around it. Left and right of the screen, centred on its height, sit two identical flat round dark charcoal discs (#1B222C), each with a diameter of one quarter of the screen's height. The left disc is the RFID badge reader and shows a small light grey contactless symbol (three curved arcs). The right disc is the QR code scanner, with a small dark blue glass lens in its centre; a QR code is held just below and in front of it to be scanned. Just below the screen, centred: a thin horizontal dark grey bar about a third of the screen's width. Below it, on the left: a small, barely visible grey outlined "SPIND" stamp. Then a grid of 3 columns x 3 rows of drawers, and at the bottom one wide drawer across the full module width.
- Lotte, top to bottom: a grid of 3 columns x 8 rows of equal drawers, same size and gaps as Otto's.
- The screen is always exactly this, on every picture: a smooth diagonal gradient from slate blue (#1C3658) at the top left to near-black navy (#0A1422) at the bottom right; at the top left the word "SPIND" in white bold sans-serif capitals; below it one long light grey bar and one shorter, dimmer grey bar (stand-ins for text lines); at the bottom left one solid bright blue (#0079FF) rectangular button with no text. Nothing else on the screen.
- Light: only an open drawer glows. Its inside is lit by a really subtle, soft blue light (#2E8EFF) and its little light strip turns soft blue. Closed drawers do not glow. The blue is subtle, never neon.

SCALE AND PEOPLE: the locker is 200 cm tall, so every adult (165 to 185 cm) is a bit shorter than it: the top of the locker is 15 to 35 cm above their head, the screen is at about their eye and chin level, Lotte's top drawers are above their head and Otto's wide bottom drawer is at ankle height. People are real, natural-looking adults with realistic anatomy, skin texture and hands (five fingers, natural grip), normal body proportions and normal size next to the locker; relaxed everyday poses; nobody looks at the camera.

LOOK: photorealistic editorial photography for a European B2B technology company. Bright, airy modern office, soft natural daylight, cool neutral palette (white, light grey, pale ice blue); the only strong colours are the navy screen and the subtle blue light of an open drawer. Shallow depth of field, no harsh shadows, no warm orange cast.

DO NOT INCLUDE: curves or rounded corners on the locker or the screen (except the tiny drawer edge radius); hinged doors, handles, keypads, roofs, coloured, patterned or printed panels; a different screen layout, or any text on the screen other than "SPIND"; discs of different sizes; readable text, logos or brand names anywhere else (devices, clothes, walls, boxes); stickers or labels on devices; people taller than the locker or oddly scaled; distorted hands, fingers or faces; watermarks or AI sparkle marks; a 3D render, cartoon or illustration look.
```

### 10. Service partner → `public/images/set-b/platform-roles-service-partner.png`
Shows: *A service partner opening a drawer with a badge*

```
File name: platform-roles-service-partner.png

Photorealistic photo, 4:3 landscape, 2400 x 1800 px.

CONTEXT: a picture on the website of SPIND, a smart device locker that company IT uses to hand out, swap and take back laptops, phones and tablets without an IT person present.

SUBJECT: a service technician from an external company (man, around 40, plain dark grey work jacket, grey lanyard, no logos, a plain grey service case at his feet) holds a white ID card against the left disc (RFID reader) beside Otto's screen; one drawer in Lotte at hip height has just slid open a few centimetres and glows with the subtle blue light.

COMPOSITION: camera at chest height, three-quarter view, 35 mm; the whole locker visible top to floor, the technician at Otto. Keep the people and the open drawer inside the middle 60 % of the width and 70 % of the height (the site crops the edges).

THE LOCKER (must match exactly):
A SPIND smart device locker made of two modules standing side by side and touching, so they read as one locker: "Otto" on the left (the module with the screen) and "Lotte" on the right (drawers only).
- Shape: each module is a perfectly rectangular box, 200 cm high, about 140 cm wide and about 60 cm deep; together about 280 cm wide. Every edge and corner is a sharp 90-degree angle: flat top, flat vertical sides, flat front. Nothing is curved, rounded, bevelled or bulging. No roof, no plinth curve.
- Finish: matte, nearly white body (very light cool grey, about #F1F3F5); drawer fronts a touch whiter; fine, even light grey gaps (about 4 mm) between all drawer fronts. Only the drawer fronts have a tiny edge radius of 1 to 2 mm; nothing else is rounded.
- Drawers: no handles, no keypads, no hinges, no doors; every compartment is a drawer that slides straight out. Each drawer front has one short, thin horizontal light strip near its lower right corner, light grey when closed.
- Otto, top to bottom: in the upper third, a landscape touch screen (4:3), about two thirds of the module width wide, its top about 10 cm below the top of the locker, its centre about 155 cm above the floor; thin dark frame, sharp 90-degree corners, a faint blue glow around it. Left and right of the screen, centred on its height, sit two identical flat round dark charcoal discs (#1B222C), each with a diameter of one quarter of the screen's height. The left disc is the RFID badge reader and shows a small light grey contactless symbol (three curved arcs). The right disc is the QR code scanner, with a small dark blue glass lens in its centre; a QR code is held just below and in front of it to be scanned. Just below the screen, centred: a thin horizontal dark grey bar about a third of the screen's width. Below it, on the left: a small, barely visible grey outlined "SPIND" stamp. Then a grid of 3 columns x 3 rows of drawers, and at the bottom one wide drawer across the full module width.
- Lotte, top to bottom: a grid of 3 columns x 8 rows of equal drawers, same size and gaps as Otto's.
- The screen is always exactly this, on every picture: a smooth diagonal gradient from slate blue (#1C3658) at the top left to near-black navy (#0A1422) at the bottom right; at the top left the word "SPIND" in white bold sans-serif capitals; below it one long light grey bar and one shorter, dimmer grey bar (stand-ins for text lines); at the bottom left one solid bright blue (#0079FF) rectangular button with no text. Nothing else on the screen.
- Light: only an open drawer glows. Its inside is lit by a really subtle, soft blue light (#2E8EFF) and its little light strip turns soft blue. Closed drawers do not glow. The blue is subtle, never neon.

SCALE AND PEOPLE: the locker is 200 cm tall, so every adult (165 to 185 cm) is a bit shorter than it: the top of the locker is 15 to 35 cm above their head, the screen is at about their eye and chin level, Lotte's top drawers are above their head and Otto's wide bottom drawer is at ankle height. People are real, natural-looking adults with realistic anatomy, skin texture and hands (five fingers, natural grip), normal body proportions and normal size next to the locker; relaxed everyday poses; nobody looks at the camera.

LOOK: photorealistic editorial photography for a European B2B technology company. Bright, airy modern office, soft natural daylight, cool neutral palette (white, light grey, pale ice blue); the only strong colours are the navy screen and the subtle blue light of an open drawer. Shallow depth of field, no harsh shadows, no warm orange cast.

DO NOT INCLUDE: curves or rounded corners on the locker or the screen (except the tiny drawer edge radius); hinged doors, handles, keypads, roofs, coloured, patterned or printed panels; a different screen layout, or any text on the screen other than "SPIND"; discs of different sizes; readable text, logos or brand names anywhere else (devices, clothes, walls, boxes); stickers or labels on devices; people taller than the locker or oddly scaled; distorted hands, fingers or faces; watermarks or AI sparkle marks; a 3D render, cartoon or illustration look.
```

### 11. Company on a shared site → `public/images/set-b/platform-roles-shared-site.png`
Shows: *Employees of two companies using one locker in a shared lobby*

```
File name: platform-roles-shared-site.png

Photorealistic photo, 4:3 landscape, 2400 x 1800 px.

CONTEXT: a picture on the website of SPIND, a smart device locker that company IT uses to hand out, swap and take back laptops, phones and tablets without an IT person present.

SUBJECT: the large shared lobby of a modern office building that houses several companies: glass facade, light stone floor, a seating area, people passing far behind (blurred). Against one wall stands the SPIND locker (Otto and Lotte). Two employees from different companies use it at the same time, a comfortable distance apart, each at their own open, subtly blue-lit drawer: a woman in a dark blazer with a navy lanyard takes a phone from a drawer in Otto's grid; a man in a light knit sweater with a grey lanyard puts a laptop into a drawer in Lotte. They do not interact.

COMPOSITION: camera at eye level, 35 mm, slightly diagonal to the locker front; the whole locker visible top to floor, both people next to it for scale. Keep the people and the open drawer inside the middle 60 % of the width and 70 % of the height (the site crops the edges).

THE LOCKER (must match exactly):
A SPIND smart device locker made of two modules standing side by side and touching, so they read as one locker: "Otto" on the left (the module with the screen) and "Lotte" on the right (drawers only).
- Shape: each module is a perfectly rectangular box, 200 cm high, about 140 cm wide and about 60 cm deep; together about 280 cm wide. Every edge and corner is a sharp 90-degree angle: flat top, flat vertical sides, flat front. Nothing is curved, rounded, bevelled or bulging. No roof, no plinth curve.
- Finish: matte, nearly white body (very light cool grey, about #F1F3F5); drawer fronts a touch whiter; fine, even light grey gaps (about 4 mm) between all drawer fronts. Only the drawer fronts have a tiny edge radius of 1 to 2 mm; nothing else is rounded.
- Drawers: no handles, no keypads, no hinges, no doors; every compartment is a drawer that slides straight out. Each drawer front has one short, thin horizontal light strip near its lower right corner, light grey when closed.
- Otto, top to bottom: in the upper third, a landscape touch screen (4:3), about two thirds of the module width wide, its top about 10 cm below the top of the locker, its centre about 155 cm above the floor; thin dark frame, sharp 90-degree corners, a faint blue glow around it. Left and right of the screen, centred on its height, sit two identical flat round dark charcoal discs (#1B222C), each with a diameter of one quarter of the screen's height. The left disc is the RFID badge reader and shows a small light grey contactless symbol (three curved arcs). The right disc is the QR code scanner, with a small dark blue glass lens in its centre; a QR code is held just below and in front of it to be scanned. Just below the screen, centred: a thin horizontal dark grey bar about a third of the screen's width. Below it, on the left: a small, barely visible grey outlined "SPIND" stamp. Then a grid of 3 columns x 3 rows of drawers, and at the bottom one wide drawer across the full module width.
- Lotte, top to bottom: a grid of 3 columns x 8 rows of equal drawers, same size and gaps as Otto's.
- The screen is always exactly this, on every picture: a smooth diagonal gradient from slate blue (#1C3658) at the top left to near-black navy (#0A1422) at the bottom right; at the top left the word "SPIND" in white bold sans-serif capitals; below it one long light grey bar and one shorter, dimmer grey bar (stand-ins for text lines); at the bottom left one solid bright blue (#0079FF) rectangular button with no text. Nothing else on the screen.
- Light: only an open drawer glows. Its inside is lit by a really subtle, soft blue light (#2E8EFF) and its little light strip turns soft blue. Closed drawers do not glow. The blue is subtle, never neon.

SCALE AND PEOPLE: the locker is 200 cm tall, so every adult (165 to 185 cm) is a bit shorter than it: the top of the locker is 15 to 35 cm above their head, the screen is at about their eye and chin level, Lotte's top drawers are above their head and Otto's wide bottom drawer is at ankle height. People are real, natural-looking adults with realistic anatomy, skin texture and hands (five fingers, natural grip), normal body proportions and normal size next to the locker; relaxed everyday poses; nobody looks at the camera.

LOOK: photorealistic editorial photography for a European B2B technology company. Bright, airy modern office, soft natural daylight, cool neutral palette (white, light grey, pale ice blue); the only strong colours are the navy screen and the subtle blue light of an open drawer. Shallow depth of field, no harsh shadows, no warm orange cast.

DO NOT INCLUDE: curves or rounded corners on the locker or the screen (except the tiny drawer edge radius); hinged doors, handles, keypads, roofs, coloured, patterned or printed panels; a different screen layout, or any text on the screen other than "SPIND"; discs of different sizes; readable text, logos or brand names anywhere else (devices, clothes, walls, boxes); stickers or labels on devices; people taller than the locker or oddly scaled; distorted hands, fingers or faces; watermarks or AI sparkle marks; a 3D render, cartoon or illustration look.
```

---

## Home page and use case pages — Use cases (home) and More use cases (use case pages)

| Size to generate | How the site shows it |
|---|---|
| 4:3, 2000 × 1500 | Whole at 4:3 on home cards; cropped to a square or an upright strip on side-by-side cards. Subject in the middle 50 % of the width. |

### 12. Faulty device → `public/images/set-b/usecases-faulty-device-swap.png`
Shows: *A broken laptop shouldn't cost a working day*

```
File name: usecases-faulty-device-swap.png

Photorealistic photo, 4:3 landscape, 2000 x 1500 px.

CONTEXT: a picture on the website of SPIND, a smart device locker that company IT uses to hand out, swap and take back laptops, phones and tablets without an IT person present.

SUBJECT: a close-up at one drawer in Lotte at waist height, pulled out and glowing with the subtle blue light. A hand (navy sleeve) lifts a new, closed silver laptop out of it, while the other hand holds the old laptop, closed, with a visible hairline crack across its lid, ready to put it in.

COMPOSITION: close-up at drawer height, three-quarter view; the open drawer and both laptops sharp in the centre, neighbouring closed drawers and part of Otto's screen softly visible. The site also crops this picture to a square and to a narrow upright strip, so keep the subject inside the middle 50 % of the width. One clear subject, readable even small.

THE LOCKER (must match exactly):
A SPIND smart device locker made of two modules standing side by side and touching, so they read as one locker: "Otto" on the left (the module with the screen) and "Lotte" on the right (drawers only).
- Shape: each module is a perfectly rectangular box, 200 cm high, about 140 cm wide and about 60 cm deep; together about 280 cm wide. Every edge and corner is a sharp 90-degree angle: flat top, flat vertical sides, flat front. Nothing is curved, rounded, bevelled or bulging. No roof, no plinth curve.
- Finish: matte, nearly white body (very light cool grey, about #F1F3F5); drawer fronts a touch whiter; fine, even light grey gaps (about 4 mm) between all drawer fronts. Only the drawer fronts have a tiny edge radius of 1 to 2 mm; nothing else is rounded.
- Drawers: no handles, no keypads, no hinges, no doors; every compartment is a drawer that slides straight out. Each drawer front has one short, thin horizontal light strip near its lower right corner, light grey when closed.
- Otto, top to bottom: in the upper third, a landscape touch screen (4:3), about two thirds of the module width wide, its top about 10 cm below the top of the locker, its centre about 155 cm above the floor; thin dark frame, sharp 90-degree corners, a faint blue glow around it. Left and right of the screen, centred on its height, sit two identical flat round dark charcoal discs (#1B222C), each with a diameter of one quarter of the screen's height. The left disc is the RFID badge reader and shows a small light grey contactless symbol (three curved arcs). The right disc is the QR code scanner, with a small dark blue glass lens in its centre; a QR code is held just below and in front of it to be scanned. Just below the screen, centred: a thin horizontal dark grey bar about a third of the screen's width. Below it, on the left: a small, barely visible grey outlined "SPIND" stamp. Then a grid of 3 columns x 3 rows of drawers, and at the bottom one wide drawer across the full module width.
- Lotte, top to bottom: a grid of 3 columns x 8 rows of equal drawers, same size and gaps as Otto's.
- The screen is always exactly this, on every picture: a smooth diagonal gradient from slate blue (#1C3658) at the top left to near-black navy (#0A1422) at the bottom right; at the top left the word "SPIND" in white bold sans-serif capitals; below it one long light grey bar and one shorter, dimmer grey bar (stand-ins for text lines); at the bottom left one solid bright blue (#0079FF) rectangular button with no text. Nothing else on the screen.
- Light: only an open drawer glows. Its inside is lit by a really subtle, soft blue light (#2E8EFF) and its little light strip turns soft blue. Closed drawers do not glow. The blue is subtle, never neon.

SCALE AND PEOPLE: the locker is 200 cm tall, so every adult (165 to 185 cm) is a bit shorter than it: the top of the locker is 15 to 35 cm above their head, the screen is at about their eye and chin level, Lotte's top drawers are above their head and Otto's wide bottom drawer is at ankle height. People are real, natural-looking adults with realistic anatomy, skin texture and hands (five fingers, natural grip), normal body proportions and normal size next to the locker; relaxed everyday poses; nobody looks at the camera.

LOOK: photorealistic editorial photography for a European B2B technology company. Bright, airy modern office, soft natural daylight, cool neutral palette (white, light grey, pale ice blue); the only strong colours are the navy screen and the subtle blue light of an open drawer. Shallow depth of field, no harsh shadows, no warm orange cast.

DO NOT INCLUDE: curves or rounded corners on the locker or the screen (except the tiny drawer edge radius); hinged doors, handles, keypads, roofs, coloured, patterned or printed panels; a different screen layout, or any text on the screen other than "SPIND"; discs of different sizes; readable text, logos or brand names anywhere else (devices, clothes, walls, boxes); stickers or labels on devices; people taller than the locker or oddly scaled; distorted hands, fingers or faces; watermarks or AI sparkle marks; a 3D render, cartoon or illustration look.
```

### 13. Temporary device → `public/images/set-b/usecases-temporary-device.png`
Shows: *Lend a device for exactly as long as it is needed*

```
File name: usecases-temporary-device.png

Photorealistic photo, 4:3 landscape, 2000 x 1500 px.

CONTEXT: a picture on the website of SPIND, a smart device locker that company IT uses to hand out, swap and take back laptops, phones and tablets without an IT person present.

SUBJECT: a hand (navy sleeve) slides an ordinary tablet in a plain grey cover back into a small open drawer in Lotte at chest height that glows with the subtle blue light. The tablet and the drawer are sharp, the hand slightly softer.

COMPOSITION: close-up at drawer height, three-quarter view from the left; the drawer in the centre, the closed drawer grid around it. The site also crops this picture to a square and to a narrow upright strip, so keep the subject inside the middle 50 % of the width. One clear subject, readable even small.

THE LOCKER (must match exactly):
A SPIND smart device locker made of two modules standing side by side and touching, so they read as one locker: "Otto" on the left (the module with the screen) and "Lotte" on the right (drawers only).
- Shape: each module is a perfectly rectangular box, 200 cm high, about 140 cm wide and about 60 cm deep; together about 280 cm wide. Every edge and corner is a sharp 90-degree angle: flat top, flat vertical sides, flat front. Nothing is curved, rounded, bevelled or bulging. No roof, no plinth curve.
- Finish: matte, nearly white body (very light cool grey, about #F1F3F5); drawer fronts a touch whiter; fine, even light grey gaps (about 4 mm) between all drawer fronts. Only the drawer fronts have a tiny edge radius of 1 to 2 mm; nothing else is rounded.
- Drawers: no handles, no keypads, no hinges, no doors; every compartment is a drawer that slides straight out. Each drawer front has one short, thin horizontal light strip near its lower right corner, light grey when closed.
- Otto, top to bottom: in the upper third, a landscape touch screen (4:3), about two thirds of the module width wide, its top about 10 cm below the top of the locker, its centre about 155 cm above the floor; thin dark frame, sharp 90-degree corners, a faint blue glow around it. Left and right of the screen, centred on its height, sit two identical flat round dark charcoal discs (#1B222C), each with a diameter of one quarter of the screen's height. The left disc is the RFID badge reader and shows a small light grey contactless symbol (three curved arcs). The right disc is the QR code scanner, with a small dark blue glass lens in its centre; a QR code is held just below and in front of it to be scanned. Just below the screen, centred: a thin horizontal dark grey bar about a third of the screen's width. Below it, on the left: a small, barely visible grey outlined "SPIND" stamp. Then a grid of 3 columns x 3 rows of drawers, and at the bottom one wide drawer across the full module width.
- Lotte, top to bottom: a grid of 3 columns x 8 rows of equal drawers, same size and gaps as Otto's.
- The screen is always exactly this, on every picture: a smooth diagonal gradient from slate blue (#1C3658) at the top left to near-black navy (#0A1422) at the bottom right; at the top left the word "SPIND" in white bold sans-serif capitals; below it one long light grey bar and one shorter, dimmer grey bar (stand-ins for text lines); at the bottom left one solid bright blue (#0079FF) rectangular button with no text. Nothing else on the screen.
- Light: only an open drawer glows. Its inside is lit by a really subtle, soft blue light (#2E8EFF) and its little light strip turns soft blue. Closed drawers do not glow. The blue is subtle, never neon.

SCALE AND PEOPLE: the locker is 200 cm tall, so every adult (165 to 185 cm) is a bit shorter than it: the top of the locker is 15 to 35 cm above their head, the screen is at about their eye and chin level, Lotte's top drawers are above their head and Otto's wide bottom drawer is at ankle height. People are real, natural-looking adults with realistic anatomy, skin texture and hands (five fingers, natural grip), normal body proportions and normal size next to the locker; relaxed everyday poses; nobody looks at the camera.

LOOK: photorealistic editorial photography for a European B2B technology company. Bright, airy modern office, soft natural daylight, cool neutral palette (white, light grey, pale ice blue); the only strong colours are the navy screen and the subtle blue light of an open drawer. Shallow depth of field, no harsh shadows, no warm orange cast.

DO NOT INCLUDE: curves or rounded corners on the locker or the screen (except the tiny drawer edge radius); hinged doors, handles, keypads, roofs, coloured, patterned or printed panels; a different screen layout, or any text on the screen other than "SPIND"; discs of different sizes; readable text, logos or brand names anywhere else (devices, clothes, walls, boxes); stickers or labels on devices; people taller than the locker or oddly scaled; distorted hands, fingers or faces; watermarks or AI sparkle marks; a 3D render, cartoon or illustration look.
```

### 14. Lost device → `public/images/set-b/usecases-lost-device.png`
Shows: *A lost phone shouldn't stop anyone for days*

```
File name: usecases-lost-device.png

Photorealistic photo, 4:3 landscape, 2000 x 1500 px.

CONTEXT: a picture on the website of SPIND, a smart device locker that company IT uses to hand out, swap and take back laptops, phones and tablets without an IT person present.

SUBJECT: a small drawer in Otto's 3 x 3 grid, pulled out and glowing with the subtle blue light. In it lies one new, ordinary smartphone, screen up and lit, showing a simple white padlock shape on dark navy (no text). The phone is the only device in the picture.

COMPOSITION: close-up from slightly above, the open drawer and the phone sharp in the centre; Otto's thin dark bar and the grey SPIND stamp softly visible above. The site also crops this picture to a square and to a narrow upright strip, so keep the subject inside the middle 50 % of the width. One clear subject, readable even small.

THE LOCKER (must match exactly):
A SPIND smart device locker made of two modules standing side by side and touching, so they read as one locker: "Otto" on the left (the module with the screen) and "Lotte" on the right (drawers only).
- Shape: each module is a perfectly rectangular box, 200 cm high, about 140 cm wide and about 60 cm deep; together about 280 cm wide. Every edge and corner is a sharp 90-degree angle: flat top, flat vertical sides, flat front. Nothing is curved, rounded, bevelled or bulging. No roof, no plinth curve.
- Finish: matte, nearly white body (very light cool grey, about #F1F3F5); drawer fronts a touch whiter; fine, even light grey gaps (about 4 mm) between all drawer fronts. Only the drawer fronts have a tiny edge radius of 1 to 2 mm; nothing else is rounded.
- Drawers: no handles, no keypads, no hinges, no doors; every compartment is a drawer that slides straight out. Each drawer front has one short, thin horizontal light strip near its lower right corner, light grey when closed.
- Otto, top to bottom: in the upper third, a landscape touch screen (4:3), about two thirds of the module width wide, its top about 10 cm below the top of the locker, its centre about 155 cm above the floor; thin dark frame, sharp 90-degree corners, a faint blue glow around it. Left and right of the screen, centred on its height, sit two identical flat round dark charcoal discs (#1B222C), each with a diameter of one quarter of the screen's height. The left disc is the RFID badge reader and shows a small light grey contactless symbol (three curved arcs). The right disc is the QR code scanner, with a small dark blue glass lens in its centre; a QR code is held just below and in front of it to be scanned. Just below the screen, centred: a thin horizontal dark grey bar about a third of the screen's width. Below it, on the left: a small, barely visible grey outlined "SPIND" stamp. Then a grid of 3 columns x 3 rows of drawers, and at the bottom one wide drawer across the full module width.
- Lotte, top to bottom: a grid of 3 columns x 8 rows of equal drawers, same size and gaps as Otto's.
- The screen is always exactly this, on every picture: a smooth diagonal gradient from slate blue (#1C3658) at the top left to near-black navy (#0A1422) at the bottom right; at the top left the word "SPIND" in white bold sans-serif capitals; below it one long light grey bar and one shorter, dimmer grey bar (stand-ins for text lines); at the bottom left one solid bright blue (#0079FF) rectangular button with no text. Nothing else on the screen.
- Light: only an open drawer glows. Its inside is lit by a really subtle, soft blue light (#2E8EFF) and its little light strip turns soft blue. Closed drawers do not glow. The blue is subtle, never neon.

SCALE AND PEOPLE: the locker is 200 cm tall, so every adult (165 to 185 cm) is a bit shorter than it: the top of the locker is 15 to 35 cm above their head, the screen is at about their eye and chin level, Lotte's top drawers are above their head and Otto's wide bottom drawer is at ankle height. People are real, natural-looking adults with realistic anatomy, skin texture and hands (five fingers, natural grip), normal body proportions and normal size next to the locker; relaxed everyday poses; nobody looks at the camera.

LOOK: photorealistic editorial photography for a European B2B technology company. Bright, airy modern office, soft natural daylight, cool neutral palette (white, light grey, pale ice blue); the only strong colours are the navy screen and the subtle blue light of an open drawer. Shallow depth of field, no harsh shadows, no warm orange cast.

DO NOT INCLUDE: curves or rounded corners on the locker or the screen (except the tiny drawer edge radius); hinged doors, handles, keypads, roofs, coloured, patterned or printed panels; a different screen layout, or any text on the screen other than "SPIND"; discs of different sizes; readable text, logos or brand names anywhere else (devices, clothes, walls, boxes); stickers or labels on devices; people taller than the locker or oddly scaled; distorted hands, fingers or faces; watermarks or AI sparkle marks; a 3D render, cartoon or illustration look.
```

### 15. Rollout → `public/images/set-b/usecases-eou-rollout.png`
Shows: *Roll out new devices without a single appointment*

```
File name: usecases-eou-rollout.png

Photorealistic photo, 4:3 landscape, 2000 x 1500 px.

CONTEXT: a picture on the website of SPIND, a smart device locker that company IT uses to hand out, swap and take back laptops, phones and tablets without an IT person present.

SUBJECT: Lotte's drawer grid with five drawers pulled out in a loose diagonal, each glowing with the subtle blue light and each holding one identical new, closed silver laptop: a planned refresh, ready for pickup. Otto's screen is softly visible on the left edge.

COMPOSITION: front three-quarter view at chest height; the open drawers sharp in the centre; the rest of the locker soft. The site also crops this picture to a square and to a narrow upright strip, so keep the subject inside the middle 50 % of the width. One clear subject, readable even small.

THE LOCKER (must match exactly):
A SPIND smart device locker made of two modules standing side by side and touching, so they read as one locker: "Otto" on the left (the module with the screen) and "Lotte" on the right (drawers only).
- Shape: each module is a perfectly rectangular box, 200 cm high, about 140 cm wide and about 60 cm deep; together about 280 cm wide. Every edge and corner is a sharp 90-degree angle: flat top, flat vertical sides, flat front. Nothing is curved, rounded, bevelled or bulging. No roof, no plinth curve.
- Finish: matte, nearly white body (very light cool grey, about #F1F3F5); drawer fronts a touch whiter; fine, even light grey gaps (about 4 mm) between all drawer fronts. Only the drawer fronts have a tiny edge radius of 1 to 2 mm; nothing else is rounded.
- Drawers: no handles, no keypads, no hinges, no doors; every compartment is a drawer that slides straight out. Each drawer front has one short, thin horizontal light strip near its lower right corner, light grey when closed.
- Otto, top to bottom: in the upper third, a landscape touch screen (4:3), about two thirds of the module width wide, its top about 10 cm below the top of the locker, its centre about 155 cm above the floor; thin dark frame, sharp 90-degree corners, a faint blue glow around it. Left and right of the screen, centred on its height, sit two identical flat round dark charcoal discs (#1B222C), each with a diameter of one quarter of the screen's height. The left disc is the RFID badge reader and shows a small light grey contactless symbol (three curved arcs). The right disc is the QR code scanner, with a small dark blue glass lens in its centre; a QR code is held just below and in front of it to be scanned. Just below the screen, centred: a thin horizontal dark grey bar about a third of the screen's width. Below it, on the left: a small, barely visible grey outlined "SPIND" stamp. Then a grid of 3 columns x 3 rows of drawers, and at the bottom one wide drawer across the full module width.
- Lotte, top to bottom: a grid of 3 columns x 8 rows of equal drawers, same size and gaps as Otto's.
- The screen is always exactly this, on every picture: a smooth diagonal gradient from slate blue (#1C3658) at the top left to near-black navy (#0A1422) at the bottom right; at the top left the word "SPIND" in white bold sans-serif capitals; below it one long light grey bar and one shorter, dimmer grey bar (stand-ins for text lines); at the bottom left one solid bright blue (#0079FF) rectangular button with no text. Nothing else on the screen.
- Light: only an open drawer glows. Its inside is lit by a really subtle, soft blue light (#2E8EFF) and its little light strip turns soft blue. Closed drawers do not glow. The blue is subtle, never neon.

SCALE AND PEOPLE: the locker is 200 cm tall, so every adult (165 to 185 cm) is a bit shorter than it: the top of the locker is 15 to 35 cm above their head, the screen is at about their eye and chin level, Lotte's top drawers are above their head and Otto's wide bottom drawer is at ankle height. People are real, natural-looking adults with realistic anatomy, skin texture and hands (five fingers, natural grip), normal body proportions and normal size next to the locker; relaxed everyday poses; nobody looks at the camera.

LOOK: photorealistic editorial photography for a European B2B technology company. Bright, airy modern office, soft natural daylight, cool neutral palette (white, light grey, pale ice blue); the only strong colours are the navy screen and the subtle blue light of an open drawer. Shallow depth of field, no harsh shadows, no warm orange cast.

DO NOT INCLUDE: curves or rounded corners on the locker or the screen (except the tiny drawer edge radius); hinged doors, handles, keypads, roofs, coloured, patterned or printed panels; a different screen layout, or any text on the screen other than "SPIND"; discs of different sizes; readable text, logos or brand names anywhere else (devices, clothes, walls, boxes); stickers or labels on devices; people taller than the locker or oddly scaled; distorted hands, fingers or faces; watermarks or AI sparkle marks; a 3D render, cartoon or illustration look.
```

### 16. Onboarding → `public/images/set-b/usecases-onboarding.png`
Shows: *New hires have a working laptop from minute one*

```
File name: usecases-onboarding.png

Photorealistic photo, 4:3 landscape, 2000 x 1500 px.

CONTEXT: a picture on the website of SPIND, a smart device locker that company IT uses to hand out, swap and take back laptops, phones and tablets without an IT person present.

SUBJECT: a wide drawer pulled out and glowing with the subtle blue light, seen from slightly above. Inside, arranged neatly with even gaps: a closed silver laptop, an ordinary smartphone with a dark screen, a pair of white over-ear headphones and a plain white company ID card on a dark blue lanyard: a new hire's starter kit, ready before day one.

COMPOSITION: from slightly above, the drawer contents sharp in the centre, the surrounding drawer fronts soft. The site also crops this picture to a square and to a narrow upright strip, so keep the subject inside the middle 50 % of the width. One clear subject, readable even small.

THE LOCKER (must match exactly):
A SPIND smart device locker made of two modules standing side by side and touching, so they read as one locker: "Otto" on the left (the module with the screen) and "Lotte" on the right (drawers only).
- Shape: each module is a perfectly rectangular box, 200 cm high, about 140 cm wide and about 60 cm deep; together about 280 cm wide. Every edge and corner is a sharp 90-degree angle: flat top, flat vertical sides, flat front. Nothing is curved, rounded, bevelled or bulging. No roof, no plinth curve.
- Finish: matte, nearly white body (very light cool grey, about #F1F3F5); drawer fronts a touch whiter; fine, even light grey gaps (about 4 mm) between all drawer fronts. Only the drawer fronts have a tiny edge radius of 1 to 2 mm; nothing else is rounded.
- Drawers: no handles, no keypads, no hinges, no doors; every compartment is a drawer that slides straight out. Each drawer front has one short, thin horizontal light strip near its lower right corner, light grey when closed.
- Otto, top to bottom: in the upper third, a landscape touch screen (4:3), about two thirds of the module width wide, its top about 10 cm below the top of the locker, its centre about 155 cm above the floor; thin dark frame, sharp 90-degree corners, a faint blue glow around it. Left and right of the screen, centred on its height, sit two identical flat round dark charcoal discs (#1B222C), each with a diameter of one quarter of the screen's height. The left disc is the RFID badge reader and shows a small light grey contactless symbol (three curved arcs). The right disc is the QR code scanner, with a small dark blue glass lens in its centre; a QR code is held just below and in front of it to be scanned. Just below the screen, centred: a thin horizontal dark grey bar about a third of the screen's width. Below it, on the left: a small, barely visible grey outlined "SPIND" stamp. Then a grid of 3 columns x 3 rows of drawers, and at the bottom one wide drawer across the full module width.
- Lotte, top to bottom: a grid of 3 columns x 8 rows of equal drawers, same size and gaps as Otto's.
- The screen is always exactly this, on every picture: a smooth diagonal gradient from slate blue (#1C3658) at the top left to near-black navy (#0A1422) at the bottom right; at the top left the word "SPIND" in white bold sans-serif capitals; below it one long light grey bar and one shorter, dimmer grey bar (stand-ins for text lines); at the bottom left one solid bright blue (#0079FF) rectangular button with no text. Nothing else on the screen.
- Light: only an open drawer glows. Its inside is lit by a really subtle, soft blue light (#2E8EFF) and its little light strip turns soft blue. Closed drawers do not glow. The blue is subtle, never neon.

SCALE AND PEOPLE: the locker is 200 cm tall, so every adult (165 to 185 cm) is a bit shorter than it: the top of the locker is 15 to 35 cm above their head, the screen is at about their eye and chin level, Lotte's top drawers are above their head and Otto's wide bottom drawer is at ankle height. People are real, natural-looking adults with realistic anatomy, skin texture and hands (five fingers, natural grip), normal body proportions and normal size next to the locker; relaxed everyday poses; nobody looks at the camera.

LOOK: photorealistic editorial photography for a European B2B technology company. Bright, airy modern office, soft natural daylight, cool neutral palette (white, light grey, pale ice blue); the only strong colours are the navy screen and the subtle blue light of an open drawer. Shallow depth of field, no harsh shadows, no warm orange cast.

DO NOT INCLUDE: curves or rounded corners on the locker or the screen (except the tiny drawer edge radius); hinged doors, handles, keypads, roofs, coloured, patterned or printed panels; a different screen layout, or any text on the screen other than "SPIND"; discs of different sizes; readable text, logos or brand names anywhere else (devices, clothes, walls, boxes); stickers or labels on devices; people taller than the locker or oddly scaled; distorted hands, fingers or faces; watermarks or AI sparkle marks; a 3D render, cartoon or illustration look.
```

### 17. Offboarding → `public/images/set-b/usecases-offboarding.png`
Shows: *Get every device back when people leave*

```
File name: usecases-offboarding.png

Photorealistic photo, 4:3 landscape, 2000 x 1500 px.

CONTEXT: a picture on the website of SPIND, a smart device locker that company IT uses to hand out, swap and take back laptops, phones and tablets without an IT person present.

SUBJECT: a hand drops a plain white company ID card on a dark blue lanyard into an open drawer in Lotte at waist height that glows with the subtle blue light; a closed silver laptop and a smartphone already lie inside. The card and the drawer are sharp, the hand and navy sleeve slightly softer.

COMPOSITION: close-up at drawer height, three-quarter view; the drawer in the centre, closed drawers around it. The site also crops this picture to a square and to a narrow upright strip, so keep the subject inside the middle 50 % of the width. One clear subject, readable even small.

THE LOCKER (must match exactly):
A SPIND smart device locker made of two modules standing side by side and touching, so they read as one locker: "Otto" on the left (the module with the screen) and "Lotte" on the right (drawers only).
- Shape: each module is a perfectly rectangular box, 200 cm high, about 140 cm wide and about 60 cm deep; together about 280 cm wide. Every edge and corner is a sharp 90-degree angle: flat top, flat vertical sides, flat front. Nothing is curved, rounded, bevelled or bulging. No roof, no plinth curve.
- Finish: matte, nearly white body (very light cool grey, about #F1F3F5); drawer fronts a touch whiter; fine, even light grey gaps (about 4 mm) between all drawer fronts. Only the drawer fronts have a tiny edge radius of 1 to 2 mm; nothing else is rounded.
- Drawers: no handles, no keypads, no hinges, no doors; every compartment is a drawer that slides straight out. Each drawer front has one short, thin horizontal light strip near its lower right corner, light grey when closed.
- Otto, top to bottom: in the upper third, a landscape touch screen (4:3), about two thirds of the module width wide, its top about 10 cm below the top of the locker, its centre about 155 cm above the floor; thin dark frame, sharp 90-degree corners, a faint blue glow around it. Left and right of the screen, centred on its height, sit two identical flat round dark charcoal discs (#1B222C), each with a diameter of one quarter of the screen's height. The left disc is the RFID badge reader and shows a small light grey contactless symbol (three curved arcs). The right disc is the QR code scanner, with a small dark blue glass lens in its centre; a QR code is held just below and in front of it to be scanned. Just below the screen, centred: a thin horizontal dark grey bar about a third of the screen's width. Below it, on the left: a small, barely visible grey outlined "SPIND" stamp. Then a grid of 3 columns x 3 rows of drawers, and at the bottom one wide drawer across the full module width.
- Lotte, top to bottom: a grid of 3 columns x 8 rows of equal drawers, same size and gaps as Otto's.
- The screen is always exactly this, on every picture: a smooth diagonal gradient from slate blue (#1C3658) at the top left to near-black navy (#0A1422) at the bottom right; at the top left the word "SPIND" in white bold sans-serif capitals; below it one long light grey bar and one shorter, dimmer grey bar (stand-ins for text lines); at the bottom left one solid bright blue (#0079FF) rectangular button with no text. Nothing else on the screen.
- Light: only an open drawer glows. Its inside is lit by a really subtle, soft blue light (#2E8EFF) and its little light strip turns soft blue. Closed drawers do not glow. The blue is subtle, never neon.

SCALE AND PEOPLE: the locker is 200 cm tall, so every adult (165 to 185 cm) is a bit shorter than it: the top of the locker is 15 to 35 cm above their head, the screen is at about their eye and chin level, Lotte's top drawers are above their head and Otto's wide bottom drawer is at ankle height. People are real, natural-looking adults with realistic anatomy, skin texture and hands (five fingers, natural grip), normal body proportions and normal size next to the locker; relaxed everyday poses; nobody looks at the camera.

LOOK: photorealistic editorial photography for a European B2B technology company. Bright, airy modern office, soft natural daylight, cool neutral palette (white, light grey, pale ice blue); the only strong colours are the navy screen and the subtle blue light of an open drawer. Shallow depth of field, no harsh shadows, no warm orange cast.

DO NOT INCLUDE: curves or rounded corners on the locker or the screen (except the tiny drawer edge radius); hinged doors, handles, keypads, roofs, coloured, patterned or printed panels; a different screen layout, or any text on the screen other than "SPIND"; discs of different sizes; readable text, logos or brand names anywhere else (devices, clothes, walls, boxes); stickers or labels on devices; people taller than the locker or oddly scaled; distorted hands, fingers or faces; watermarks or AI sparkle marks; a 3D render, cartoon or illustration look.
```

### 18. Multi-site → `public/images/set-b/usecases-multi-site.png`
Shows: *The same IT service at every site*

```
File name: usecases-multi-site.png

Photorealistic photo, 4:3 landscape, 2000 x 1500 px.

CONTEXT: a picture on the website of SPIND, a smart device locker that company IT uses to hand out, swap and take back laptops, phones and tablets without an IT person present.

SUBJECT: the SPIND locker (Otto and Lotte) standing alone near the entrance of a bright, clean warehouse branch: behind it, out of focus, tall white shelving, a roller door with daylight and a forklift far away. A warehouse worker (plain dark workwear, no logos, no hi-vis lettering) walks toward the locker, small in the frame, showing that the locker is taller than a person. The locker is the only thing in sharp focus.

COMPOSITION: wide shot at eye level, the whole locker visible top to floor in the centre of the frame, lots of calm space around it. The site also crops this picture to a square and to a narrow upright strip, so keep the subject inside the middle 50 % of the width. One clear subject, readable even small.

THE LOCKER (must match exactly):
A SPIND smart device locker made of two modules standing side by side and touching, so they read as one locker: "Otto" on the left (the module with the screen) and "Lotte" on the right (drawers only).
- Shape: each module is a perfectly rectangular box, 200 cm high, about 140 cm wide and about 60 cm deep; together about 280 cm wide. Every edge and corner is a sharp 90-degree angle: flat top, flat vertical sides, flat front. Nothing is curved, rounded, bevelled or bulging. No roof, no plinth curve.
- Finish: matte, nearly white body (very light cool grey, about #F1F3F5); drawer fronts a touch whiter; fine, even light grey gaps (about 4 mm) between all drawer fronts. Only the drawer fronts have a tiny edge radius of 1 to 2 mm; nothing else is rounded.
- Drawers: no handles, no keypads, no hinges, no doors; every compartment is a drawer that slides straight out. Each drawer front has one short, thin horizontal light strip near its lower right corner, light grey when closed.
- Otto, top to bottom: in the upper third, a landscape touch screen (4:3), about two thirds of the module width wide, its top about 10 cm below the top of the locker, its centre about 155 cm above the floor; thin dark frame, sharp 90-degree corners, a faint blue glow around it. Left and right of the screen, centred on its height, sit two identical flat round dark charcoal discs (#1B222C), each with a diameter of one quarter of the screen's height. The left disc is the RFID badge reader and shows a small light grey contactless symbol (three curved arcs). The right disc is the QR code scanner, with a small dark blue glass lens in its centre; a QR code is held just below and in front of it to be scanned. Just below the screen, centred: a thin horizontal dark grey bar about a third of the screen's width. Below it, on the left: a small, barely visible grey outlined "SPIND" stamp. Then a grid of 3 columns x 3 rows of drawers, and at the bottom one wide drawer across the full module width.
- Lotte, top to bottom: a grid of 3 columns x 8 rows of equal drawers, same size and gaps as Otto's.
- The screen is always exactly this, on every picture: a smooth diagonal gradient from slate blue (#1C3658) at the top left to near-black navy (#0A1422) at the bottom right; at the top left the word "SPIND" in white bold sans-serif capitals; below it one long light grey bar and one shorter, dimmer grey bar (stand-ins for text lines); at the bottom left one solid bright blue (#0079FF) rectangular button with no text. Nothing else on the screen.
- Light: only an open drawer glows. Its inside is lit by a really subtle, soft blue light (#2E8EFF) and its little light strip turns soft blue. Closed drawers do not glow. The blue is subtle, never neon.

SCALE AND PEOPLE: the locker is 200 cm tall, so every adult (165 to 185 cm) is a bit shorter than it: the top of the locker is 15 to 35 cm above their head, the screen is at about their eye and chin level, Lotte's top drawers are above their head and Otto's wide bottom drawer is at ankle height. People are real, natural-looking adults with realistic anatomy, skin texture and hands (five fingers, natural grip), normal body proportions and normal size next to the locker; relaxed everyday poses; nobody looks at the camera.

LOOK: photorealistic editorial photography for a European B2B technology company. Bright, airy modern office, soft natural daylight, cool neutral palette (white, light grey, pale ice blue); the only strong colours are the navy screen and the subtle blue light of an open drawer. Shallow depth of field, no harsh shadows, no warm orange cast.

DO NOT INCLUDE: curves or rounded corners on the locker or the screen (except the tiny drawer edge radius); hinged doors, handles, keypads, roofs, coloured, patterned or printed panels; a different screen layout, or any text on the screen other than "SPIND"; discs of different sizes; readable text, logos or brand names anywhere else (devices, clothes, walls, boxes); stickers or labels on devices; people taller than the locker or oddly scaled; distorted hands, fingers or faces; watermarks or AI sparkle marks; a 3D render, cartoon or illustration look.
```

---

## Integrations page — Who works at your lockers

| Size to generate | How the site shows it |
|---|---|
| 3:2, 2400 × 1600 | Cropped to fill a large panel. Person and open drawer in the middle 60 % of the width and 70 % of the height. |

### 19. SPIND field service → `public/images/set-b/integrations-partners-field-service.png`
Shows: *Our technician loading new laptops into SPIND drawers*

```
File name: integrations-partners-field-service.png

Photorealistic photo, 3:2 landscape, 2400 x 1600 px.

CONTEXT: a picture on the website of SPIND, a smart device locker that company IT uses to hand out, swap and take back laptops, phones and tablets. This one shows one kind of partner who works at the locker for the customer, in the middle of a task.

SUBJECT: a field service technician (man, around 35, plain dark navy work jacket and trousers, no logos) slides a closed silver laptop into a drawer in Lotte at waist height that is pulled out and glows with the subtle blue light; two more closed laptops wait on a plain grey crate beside him; one more drawer above is already open.

COMPOSITION: technician and open drawers slightly right of centre, Otto with its screen on the left; the whole locker visible top to floor so his height reads against it.

THE LOCKER (must match exactly):
A SPIND smart device locker made of two modules standing side by side and touching, so they read as one locker: "Otto" on the left (the module with the screen) and "Lotte" on the right (drawers only).
- Shape: each module is a perfectly rectangular box, 200 cm high, about 140 cm wide and about 60 cm deep; together about 280 cm wide. Every edge and corner is a sharp 90-degree angle: flat top, flat vertical sides, flat front. Nothing is curved, rounded, bevelled or bulging. No roof, no plinth curve.
- Finish: matte, nearly white body (very light cool grey, about #F1F3F5); drawer fronts a touch whiter; fine, even light grey gaps (about 4 mm) between all drawer fronts. Only the drawer fronts have a tiny edge radius of 1 to 2 mm; nothing else is rounded.
- Drawers: no handles, no keypads, no hinges, no doors; every compartment is a drawer that slides straight out. Each drawer front has one short, thin horizontal light strip near its lower right corner, light grey when closed.
- Otto, top to bottom: in the upper third, a landscape touch screen (4:3), about two thirds of the module width wide, its top about 10 cm below the top of the locker, its centre about 155 cm above the floor; thin dark frame, sharp 90-degree corners, a faint blue glow around it. Left and right of the screen, centred on its height, sit two identical flat round dark charcoal discs (#1B222C), each with a diameter of one quarter of the screen's height. The left disc is the RFID badge reader and shows a small light grey contactless symbol (three curved arcs). The right disc is the QR code scanner, with a small dark blue glass lens in its centre; a QR code is held just below and in front of it to be scanned. Just below the screen, centred: a thin horizontal dark grey bar about a third of the screen's width. Below it, on the left: a small, barely visible grey outlined "SPIND" stamp. Then a grid of 3 columns x 3 rows of drawers, and at the bottom one wide drawer across the full module width.
- Lotte, top to bottom: a grid of 3 columns x 8 rows of equal drawers, same size and gaps as Otto's.
- The screen is always exactly this, on every picture: a smooth diagonal gradient from slate blue (#1C3658) at the top left to near-black navy (#0A1422) at the bottom right; at the top left the word "SPIND" in white bold sans-serif capitals; below it one long light grey bar and one shorter, dimmer grey bar (stand-ins for text lines); at the bottom left one solid bright blue (#0079FF) rectangular button with no text. Nothing else on the screen.
- Light: only an open drawer glows. Its inside is lit by a really subtle, soft blue light (#2E8EFF) and its little light strip turns soft blue. Closed drawers do not glow. The blue is subtle, never neon.

SCALE AND PEOPLE: the locker is 200 cm tall, so every adult (165 to 185 cm) is a bit shorter than it: the top of the locker is 15 to 35 cm above their head, the screen is at about their eye and chin level, Lotte's top drawers are above their head and Otto's wide bottom drawer is at ankle height. People are real, natural-looking adults with realistic anatomy, skin texture and hands (five fingers, natural grip), normal body proportions and normal size next to the locker; relaxed everyday poses; nobody looks at the camera.

LOOK: photorealistic editorial photography for a European B2B technology company. Bright, airy modern office, soft natural daylight, cool neutral palette (white, light grey, pale ice blue); the only strong colours are the navy screen and the subtle blue light of an open drawer. Shallow depth of field, no harsh shadows, no warm orange cast.

DO NOT INCLUDE: curves or rounded corners on the locker or the screen (except the tiny drawer edge radius); hinged doors, handles, keypads, roofs, coloured, patterned or printed panels; a different screen layout, or any text on the screen other than "SPIND"; discs of different sizes; readable text, logos or brand names anywhere else (devices, clothes, walls, boxes); stickers or labels on devices; people taller than the locker or oddly scaled; distorted hands, fingers or faces; watermarks or AI sparkle marks; a 3D render, cartoon or illustration look.
```

### 20. Your service provider → `public/images/set-b/integrations-partners-service-provider.png`
Shows: *A service technician opening a drawer with a badge*

```
File name: integrations-partners-service-provider.png

Photorealistic photo, 3:2 landscape, 2400 x 1600 px.

CONTEXT: a picture on the website of SPIND, a smart device locker that company IT uses to hand out, swap and take back laptops, phones and tablets. This one shows one kind of partner who works at the locker for the customer, in the middle of a task.

SUBJECT: a service technician from an external IT company (woman, around 35, dark grey work jacket over a light shirt, grey lanyard, no logos) holds a plain white ID card flat against the left disc (RFID reader) beside Otto's screen; a drawer in Lotte at hip height has just slid open a few centimetres and glows with the subtle blue light.

COMPOSITION: her hand, the reader and the opening drawer in the middle of the frame; she is seen in profile from the knees up; the top of the locker visible above her head.

THE LOCKER (must match exactly):
A SPIND smart device locker made of two modules standing side by side and touching, so they read as one locker: "Otto" on the left (the module with the screen) and "Lotte" on the right (drawers only).
- Shape: each module is a perfectly rectangular box, 200 cm high, about 140 cm wide and about 60 cm deep; together about 280 cm wide. Every edge and corner is a sharp 90-degree angle: flat top, flat vertical sides, flat front. Nothing is curved, rounded, bevelled or bulging. No roof, no plinth curve.
- Finish: matte, nearly white body (very light cool grey, about #F1F3F5); drawer fronts a touch whiter; fine, even light grey gaps (about 4 mm) between all drawer fronts. Only the drawer fronts have a tiny edge radius of 1 to 2 mm; nothing else is rounded.
- Drawers: no handles, no keypads, no hinges, no doors; every compartment is a drawer that slides straight out. Each drawer front has one short, thin horizontal light strip near its lower right corner, light grey when closed.
- Otto, top to bottom: in the upper third, a landscape touch screen (4:3), about two thirds of the module width wide, its top about 10 cm below the top of the locker, its centre about 155 cm above the floor; thin dark frame, sharp 90-degree corners, a faint blue glow around it. Left and right of the screen, centred on its height, sit two identical flat round dark charcoal discs (#1B222C), each with a diameter of one quarter of the screen's height. The left disc is the RFID badge reader and shows a small light grey contactless symbol (three curved arcs). The right disc is the QR code scanner, with a small dark blue glass lens in its centre; a QR code is held just below and in front of it to be scanned. Just below the screen, centred: a thin horizontal dark grey bar about a third of the screen's width. Below it, on the left: a small, barely visible grey outlined "SPIND" stamp. Then a grid of 3 columns x 3 rows of drawers, and at the bottom one wide drawer across the full module width.
- Lotte, top to bottom: a grid of 3 columns x 8 rows of equal drawers, same size and gaps as Otto's.
- The screen is always exactly this, on every picture: a smooth diagonal gradient from slate blue (#1C3658) at the top left to near-black navy (#0A1422) at the bottom right; at the top left the word "SPIND" in white bold sans-serif capitals; below it one long light grey bar and one shorter, dimmer grey bar (stand-ins for text lines); at the bottom left one solid bright blue (#0079FF) rectangular button with no text. Nothing else on the screen.
- Light: only an open drawer glows. Its inside is lit by a really subtle, soft blue light (#2E8EFF) and its little light strip turns soft blue. Closed drawers do not glow. The blue is subtle, never neon.

SCALE AND PEOPLE: the locker is 200 cm tall, so every adult (165 to 185 cm) is a bit shorter than it: the top of the locker is 15 to 35 cm above their head, the screen is at about their eye and chin level, Lotte's top drawers are above their head and Otto's wide bottom drawer is at ankle height. People are real, natural-looking adults with realistic anatomy, skin texture and hands (five fingers, natural grip), normal body proportions and normal size next to the locker; relaxed everyday poses; nobody looks at the camera.

LOOK: photorealistic editorial photography for a European B2B technology company. Bright, airy modern office, soft natural daylight, cool neutral palette (white, light grey, pale ice blue); the only strong colours are the navy screen and the subtle blue light of an open drawer. Shallow depth of field, no harsh shadows, no warm orange cast.

DO NOT INCLUDE: curves or rounded corners on the locker or the screen (except the tiny drawer edge radius); hinged doors, handles, keypads, roofs, coloured, patterned or printed panels; a different screen layout, or any text on the screen other than "SPIND"; discs of different sizes; readable text, logos or brand names anywhere else (devices, clothes, walls, boxes); stickers or labels on devices; people taller than the locker or oddly scaled; distorted hands, fingers or faces; watermarks or AI sparkle marks; a 3D render, cartoon or illustration look.
```

### 21. Courier service → `public/images/set-b/integrations-partners-courier.png`
Shows: *A courier bringing a trolley of boxed devices to the locker*

```
File name: integrations-partners-courier.png

Photorealistic photo, 3:2 landscape, 2400 x 1600 px.

CONTEXT: a picture on the website of SPIND, a smart device locker that company IT uses to hand out, swap and take back laptops, phones and tablets. This one shows one kind of partner who works at the locker for the customer, in the middle of a task.

SUBJECT: a courier (man, around 30, plain dark polo and trousers, no logos) has pushed a flat grey platform trolley with a neat stack of plain white device boxes up to the locker and places the first box into a wide drawer in Lotte at waist height, pulled out and glowing with the subtle blue light.

COMPOSITION: trolley, courier and open drawer read left to right across the middle of the frame; the whole locker visible top to floor.

THE LOCKER (must match exactly):
A SPIND smart device locker made of two modules standing side by side and touching, so they read as one locker: "Otto" on the left (the module with the screen) and "Lotte" on the right (drawers only).
- Shape: each module is a perfectly rectangular box, 200 cm high, about 140 cm wide and about 60 cm deep; together about 280 cm wide. Every edge and corner is a sharp 90-degree angle: flat top, flat vertical sides, flat front. Nothing is curved, rounded, bevelled or bulging. No roof, no plinth curve.
- Finish: matte, nearly white body (very light cool grey, about #F1F3F5); drawer fronts a touch whiter; fine, even light grey gaps (about 4 mm) between all drawer fronts. Only the drawer fronts have a tiny edge radius of 1 to 2 mm; nothing else is rounded.
- Drawers: no handles, no keypads, no hinges, no doors; every compartment is a drawer that slides straight out. Each drawer front has one short, thin horizontal light strip near its lower right corner, light grey when closed.
- Otto, top to bottom: in the upper third, a landscape touch screen (4:3), about two thirds of the module width wide, its top about 10 cm below the top of the locker, its centre about 155 cm above the floor; thin dark frame, sharp 90-degree corners, a faint blue glow around it. Left and right of the screen, centred on its height, sit two identical flat round dark charcoal discs (#1B222C), each with a diameter of one quarter of the screen's height. The left disc is the RFID badge reader and shows a small light grey contactless symbol (three curved arcs). The right disc is the QR code scanner, with a small dark blue glass lens in its centre; a QR code is held just below and in front of it to be scanned. Just below the screen, centred: a thin horizontal dark grey bar about a third of the screen's width. Below it, on the left: a small, barely visible grey outlined "SPIND" stamp. Then a grid of 3 columns x 3 rows of drawers, and at the bottom one wide drawer across the full module width.
- Lotte, top to bottom: a grid of 3 columns x 8 rows of equal drawers, same size and gaps as Otto's.
- The screen is always exactly this, on every picture: a smooth diagonal gradient from slate blue (#1C3658) at the top left to near-black navy (#0A1422) at the bottom right; at the top left the word "SPIND" in white bold sans-serif capitals; below it one long light grey bar and one shorter, dimmer grey bar (stand-ins for text lines); at the bottom left one solid bright blue (#0079FF) rectangular button with no text. Nothing else on the screen.
- Light: only an open drawer glows. Its inside is lit by a really subtle, soft blue light (#2E8EFF) and its little light strip turns soft blue. Closed drawers do not glow. The blue is subtle, never neon.

SCALE AND PEOPLE: the locker is 200 cm tall, so every adult (165 to 185 cm) is a bit shorter than it: the top of the locker is 15 to 35 cm above their head, the screen is at about their eye and chin level, Lotte's top drawers are above their head and Otto's wide bottom drawer is at ankle height. People are real, natural-looking adults with realistic anatomy, skin texture and hands (five fingers, natural grip), normal body proportions and normal size next to the locker; relaxed everyday poses; nobody looks at the camera.

LOOK: photorealistic editorial photography for a European B2B technology company. Bright, airy modern office, soft natural daylight, cool neutral palette (white, light grey, pale ice blue); the only strong colours are the navy screen and the subtle blue light of an open drawer. Shallow depth of field, no harsh shadows, no warm orange cast.

DO NOT INCLUDE: curves or rounded corners on the locker or the screen (except the tiny drawer edge radius); hinged doors, handles, keypads, roofs, coloured, patterned or printed panels; a different screen layout, or any text on the screen other than "SPIND"; discs of different sizes; readable text, logos or brand names anywhere else (devices, clothes, walls, boxes); stickers or labels on devices; people taller than the locker or oddly scaled; distorted hands, fingers or faces; watermarks or AI sparkle marks; a 3D render, cartoon or illustration look.
```

### 22. Device supplier → `public/images/set-b/integrations-partners-supplier.png`
Shows: *A supplier loading staged laptops from a trolley into a drawer*

```
File name: integrations-partners-supplier.png

Photorealistic photo, 3:2 landscape, 2400 x 1600 px.

CONTEXT: a picture on the website of SPIND, a smart device locker that company IT uses to hand out, swap and take back laptops, phones and tablets. This one shows one kind of partner who works at the locker for the customer, in the middle of a task.

SUBJECT: a supplier's technician (man, around 40, dark navy jacket, no logos) takes a closed silver laptop from a small white service cart and slides it into a drawer in Lotte at chest height, pulled out and glowing with the subtle blue light; more identical laptops lie stacked on the cart.

COMPOSITION: person, cart and open drawer in the middle of the frame, the locker running slightly diagonally; the top of the locker visible above his head.

THE LOCKER (must match exactly):
A SPIND smart device locker made of two modules standing side by side and touching, so they read as one locker: "Otto" on the left (the module with the screen) and "Lotte" on the right (drawers only).
- Shape: each module is a perfectly rectangular box, 200 cm high, about 140 cm wide and about 60 cm deep; together about 280 cm wide. Every edge and corner is a sharp 90-degree angle: flat top, flat vertical sides, flat front. Nothing is curved, rounded, bevelled or bulging. No roof, no plinth curve.
- Finish: matte, nearly white body (very light cool grey, about #F1F3F5); drawer fronts a touch whiter; fine, even light grey gaps (about 4 mm) between all drawer fronts. Only the drawer fronts have a tiny edge radius of 1 to 2 mm; nothing else is rounded.
- Drawers: no handles, no keypads, no hinges, no doors; every compartment is a drawer that slides straight out. Each drawer front has one short, thin horizontal light strip near its lower right corner, light grey when closed.
- Otto, top to bottom: in the upper third, a landscape touch screen (4:3), about two thirds of the module width wide, its top about 10 cm below the top of the locker, its centre about 155 cm above the floor; thin dark frame, sharp 90-degree corners, a faint blue glow around it. Left and right of the screen, centred on its height, sit two identical flat round dark charcoal discs (#1B222C), each with a diameter of one quarter of the screen's height. The left disc is the RFID badge reader and shows a small light grey contactless symbol (three curved arcs). The right disc is the QR code scanner, with a small dark blue glass lens in its centre; a QR code is held just below and in front of it to be scanned. Just below the screen, centred: a thin horizontal dark grey bar about a third of the screen's width. Below it, on the left: a small, barely visible grey outlined "SPIND" stamp. Then a grid of 3 columns x 3 rows of drawers, and at the bottom one wide drawer across the full module width.
- Lotte, top to bottom: a grid of 3 columns x 8 rows of equal drawers, same size and gaps as Otto's.
- The screen is always exactly this, on every picture: a smooth diagonal gradient from slate blue (#1C3658) at the top left to near-black navy (#0A1422) at the bottom right; at the top left the word "SPIND" in white bold sans-serif capitals; below it one long light grey bar and one shorter, dimmer grey bar (stand-ins for text lines); at the bottom left one solid bright blue (#0079FF) rectangular button with no text. Nothing else on the screen.
- Light: only an open drawer glows. Its inside is lit by a really subtle, soft blue light (#2E8EFF) and its little light strip turns soft blue. Closed drawers do not glow. The blue is subtle, never neon.

SCALE AND PEOPLE: the locker is 200 cm tall, so every adult (165 to 185 cm) is a bit shorter than it: the top of the locker is 15 to 35 cm above their head, the screen is at about their eye and chin level, Lotte's top drawers are above their head and Otto's wide bottom drawer is at ankle height. People are real, natural-looking adults with realistic anatomy, skin texture and hands (five fingers, natural grip), normal body proportions and normal size next to the locker; relaxed everyday poses; nobody looks at the camera.

LOOK: photorealistic editorial photography for a European B2B technology company. Bright, airy modern office, soft natural daylight, cool neutral palette (white, light grey, pale ice blue); the only strong colours are the navy screen and the subtle blue light of an open drawer. Shallow depth of field, no harsh shadows, no warm orange cast.

DO NOT INCLUDE: curves or rounded corners on the locker or the screen (except the tiny drawer edge radius); hinged doors, handles, keypads, roofs, coloured, patterned or printed panels; a different screen layout, or any text on the screen other than "SPIND"; discs of different sizes; readable text, logos or brand names anywhere else (devices, clothes, walls, boxes); stickers or labels on devices; people taller than the locker or oddly scaled; distorted hands, fingers or faces; watermarks or AI sparkle marks; a 3D render, cartoon or illustration look.
```

### 23. Repair and refurbishment → `public/images/set-b/integrations-partners-repair.png`
Shows: *A technician taking a faulty laptop out of a drawer and into a crate*

```
File name: integrations-partners-repair.png

Photorealistic photo, 3:2 landscape, 2400 x 1600 px.

CONTEXT: a picture on the website of SPIND, a smart device locker that company IT uses to hand out, swap and take back laptops, phones and tablets. This one shows one kind of partner who works at the locker for the customer, in the middle of a task.

SUBJECT: a repair technician (man, around 50, grey hair, light grey work shirt, no logos) lifts a closed grey laptop out of an open drawer in Lotte at waist height that glows with the subtle blue light, about to place it into a plain dark grey plastic crate on the floor, where another laptop already lies.

COMPOSITION: open drawer, hands and crate in the middle of the frame; Otto's screen softly visible on the left; the top of the locker visible above his head.

THE LOCKER (must match exactly):
A SPIND smart device locker made of two modules standing side by side and touching, so they read as one locker: "Otto" on the left (the module with the screen) and "Lotte" on the right (drawers only).
- Shape: each module is a perfectly rectangular box, 200 cm high, about 140 cm wide and about 60 cm deep; together about 280 cm wide. Every edge and corner is a sharp 90-degree angle: flat top, flat vertical sides, flat front. Nothing is curved, rounded, bevelled or bulging. No roof, no plinth curve.
- Finish: matte, nearly white body (very light cool grey, about #F1F3F5); drawer fronts a touch whiter; fine, even light grey gaps (about 4 mm) between all drawer fronts. Only the drawer fronts have a tiny edge radius of 1 to 2 mm; nothing else is rounded.
- Drawers: no handles, no keypads, no hinges, no doors; every compartment is a drawer that slides straight out. Each drawer front has one short, thin horizontal light strip near its lower right corner, light grey when closed.
- Otto, top to bottom: in the upper third, a landscape touch screen (4:3), about two thirds of the module width wide, its top about 10 cm below the top of the locker, its centre about 155 cm above the floor; thin dark frame, sharp 90-degree corners, a faint blue glow around it. Left and right of the screen, centred on its height, sit two identical flat round dark charcoal discs (#1B222C), each with a diameter of one quarter of the screen's height. The left disc is the RFID badge reader and shows a small light grey contactless symbol (three curved arcs). The right disc is the QR code scanner, with a small dark blue glass lens in its centre; a QR code is held just below and in front of it to be scanned. Just below the screen, centred: a thin horizontal dark grey bar about a third of the screen's width. Below it, on the left: a small, barely visible grey outlined "SPIND" stamp. Then a grid of 3 columns x 3 rows of drawers, and at the bottom one wide drawer across the full module width.
- Lotte, top to bottom: a grid of 3 columns x 8 rows of equal drawers, same size and gaps as Otto's.
- The screen is always exactly this, on every picture: a smooth diagonal gradient from slate blue (#1C3658) at the top left to near-black navy (#0A1422) at the bottom right; at the top left the word "SPIND" in white bold sans-serif capitals; below it one long light grey bar and one shorter, dimmer grey bar (stand-ins for text lines); at the bottom left one solid bright blue (#0079FF) rectangular button with no text. Nothing else on the screen.
- Light: only an open drawer glows. Its inside is lit by a really subtle, soft blue light (#2E8EFF) and its little light strip turns soft blue. Closed drawers do not glow. The blue is subtle, never neon.

SCALE AND PEOPLE: the locker is 200 cm tall, so every adult (165 to 185 cm) is a bit shorter than it: the top of the locker is 15 to 35 cm above their head, the screen is at about their eye and chin level, Lotte's top drawers are above their head and Otto's wide bottom drawer is at ankle height. People are real, natural-looking adults with realistic anatomy, skin texture and hands (five fingers, natural grip), normal body proportions and normal size next to the locker; relaxed everyday poses; nobody looks at the camera.

LOOK: photorealistic editorial photography for a European B2B technology company. Bright, airy modern office, soft natural daylight, cool neutral palette (white, light grey, pale ice blue); the only strong colours are the navy screen and the subtle blue light of an open drawer. Shallow depth of field, no harsh shadows, no warm orange cast.

DO NOT INCLUDE: curves or rounded corners on the locker or the screen (except the tiny drawer edge radius); hinged doors, handles, keypads, roofs, coloured, patterned or printed panels; a different screen layout, or any text on the screen other than "SPIND"; discs of different sizes; readable text, logos or brand names anywhere else (devices, clothes, walls, boxes); stickers or labels on devices; people taller than the locker or oddly scaled; distorted hands, fingers or faces; watermarks or AI sparkle marks; a 3D render, cartoon or illustration look.
```

### 24. Your own IT team → `public/images/set-b/integrations-partners-own-it-team.png`
Shows: *An IT colleague filling the locker with a tablet in hand*

```
File name: integrations-partners-own-it-team.png

Photorealistic photo, 3:2 landscape, 2400 x 1600 px.

CONTEXT: a picture on the website of SPIND, a smart device locker that company IT uses to hand out, swap and take back laptops, phones and tablets. This one shows one kind of partner who works at the locker for the customer, in the middle of a task.

SUBJECT: an IT colleague (woman, around 30, navy blazer over a light top, dark blue lanyard, no logos) stands beside the locker and checks a plain tablet in one hand; a drawer in Lotte at waist height is pulled out with a closed silver laptop inside, glowing with the subtle blue light. She runs the locker herself, relaxed and in control.

COMPOSITION: she stands on the left third beside Otto, the locker and the open drawer to the right; full figure, the whole locker visible top to floor.

THE LOCKER (must match exactly):
A SPIND smart device locker made of two modules standing side by side and touching, so they read as one locker: "Otto" on the left (the module with the screen) and "Lotte" on the right (drawers only).
- Shape: each module is a perfectly rectangular box, 200 cm high, about 140 cm wide and about 60 cm deep; together about 280 cm wide. Every edge and corner is a sharp 90-degree angle: flat top, flat vertical sides, flat front. Nothing is curved, rounded, bevelled or bulging. No roof, no plinth curve.
- Finish: matte, nearly white body (very light cool grey, about #F1F3F5); drawer fronts a touch whiter; fine, even light grey gaps (about 4 mm) between all drawer fronts. Only the drawer fronts have a tiny edge radius of 1 to 2 mm; nothing else is rounded.
- Drawers: no handles, no keypads, no hinges, no doors; every compartment is a drawer that slides straight out. Each drawer front has one short, thin horizontal light strip near its lower right corner, light grey when closed.
- Otto, top to bottom: in the upper third, a landscape touch screen (4:3), about two thirds of the module width wide, its top about 10 cm below the top of the locker, its centre about 155 cm above the floor; thin dark frame, sharp 90-degree corners, a faint blue glow around it. Left and right of the screen, centred on its height, sit two identical flat round dark charcoal discs (#1B222C), each with a diameter of one quarter of the screen's height. The left disc is the RFID badge reader and shows a small light grey contactless symbol (three curved arcs). The right disc is the QR code scanner, with a small dark blue glass lens in its centre; a QR code is held just below and in front of it to be scanned. Just below the screen, centred: a thin horizontal dark grey bar about a third of the screen's width. Below it, on the left: a small, barely visible grey outlined "SPIND" stamp. Then a grid of 3 columns x 3 rows of drawers, and at the bottom one wide drawer across the full module width.
- Lotte, top to bottom: a grid of 3 columns x 8 rows of equal drawers, same size and gaps as Otto's.
- The screen is always exactly this, on every picture: a smooth diagonal gradient from slate blue (#1C3658) at the top left to near-black navy (#0A1422) at the bottom right; at the top left the word "SPIND" in white bold sans-serif capitals; below it one long light grey bar and one shorter, dimmer grey bar (stand-ins for text lines); at the bottom left one solid bright blue (#0079FF) rectangular button with no text. Nothing else on the screen.
- Light: only an open drawer glows. Its inside is lit by a really subtle, soft blue light (#2E8EFF) and its little light strip turns soft blue. Closed drawers do not glow. The blue is subtle, never neon.

SCALE AND PEOPLE: the locker is 200 cm tall, so every adult (165 to 185 cm) is a bit shorter than it: the top of the locker is 15 to 35 cm above their head, the screen is at about their eye and chin level, Lotte's top drawers are above their head and Otto's wide bottom drawer is at ankle height. People are real, natural-looking adults with realistic anatomy, skin texture and hands (five fingers, natural grip), normal body proportions and normal size next to the locker; relaxed everyday poses; nobody looks at the camera.

LOOK: photorealistic editorial photography for a European B2B technology company. Bright, airy modern office, soft natural daylight, cool neutral palette (white, light grey, pale ice blue); the only strong colours are the navy screen and the subtle blue light of an open drawer. Shallow depth of field, no harsh shadows, no warm orange cast.

DO NOT INCLUDE: curves or rounded corners on the locker or the screen (except the tiny drawer edge radius); hinged doors, handles, keypads, roofs, coloured, patterned or printed panels; a different screen layout, or any text on the screen other than "SPIND"; discs of different sizes; readable text, logos or brand names anywhere else (devices, clothes, walls, boxes); stickers or labels on devices; people taller than the locker or oddly scaled; distorted hands, fingers or faces; watermarks or AI sparkle marks; a 3D render, cartoon or illustration look.
```
