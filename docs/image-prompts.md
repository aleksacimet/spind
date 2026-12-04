# Image prompts for the SPIND website

Every **photo** the site shows today, page by page, with a ready prompt for each. Visuals are left out on purpose: the 3D lockers and devices, the animated cards, icons, logos and the clay renders that stand in until a photo exists.

Every prompt is **self-contained**: copy one block into an image model (ChatGPT / GPT-image, Gemini / Imagen, Midjourney, Firefly, Figma AI), generate, and save the result as JPG at the path given. The site picks the new file up at that path on the next deploy (a use case photo replaces its clay render automatically).

_Updated 2026-12-04. Replaces the earlier list, which also held prompts for slots the site no longer shows (see the end of this file)._

**Tips**
- Generate 3–4 variants per prompt and keep the one where the locker matches the description: white, box-shaped, no handles, screen on the first cabinet, blue light only on the open drawer.
- Check hands, fingers, badges and phones closely; regenerate anything distorted.
- Generate one group in one session with the same model, and give it one existing photo as a style reference (e.g. `public/images/how/open.jpg`), so each group looks like one shoot.
- Crop out or regenerate any readable text, logo or watermark, including the small sparkle some models add in a corner.

## Overview

| Page (EN + DE) | Section | Images | Files |
|---|---|---|---|
| Home `/` | Use cases | 7 | `use-cases/*.jpg` (#10–16) |
| Locker `/locker` | From request to device in 4 steps | 4 | `how/*.jpg` (#4–7) |
| Locker `/locker` | What every SPIND has on board | 3 | `locker/{screen,badge,qr}.jpg` (#1–3) |
| Platform `/platform` | Everyone sees only their own work | 4 | `roles/{employee,tenant}.jpg` (#8–9) + `partners/{filling,partner}.jpg` (#22, #18) |
| Integrations `/integrations` | Who works at your lockers | 6 | `partners/*.jpg` (#17–22) |
| Use case pages `/use-cases/<slug>` | More use cases | 6 per page | the other `use-cases/*.jpg` (#10–16) |
| Use case pages, Contact `/contact` | Expert banner / contact card | 1 | `pera-jovicki.png`: a real portrait, **not generated** |

All paths are under `public/images/`. Pages with no photos: Workflows, Security, Partners, Business case, Customers (list and stories), Impressum, Privacy.

**Not on the site for the MVP:** the video poster (`video-poster.jpg`); the film overlay is switched off (`src/content/flags.ts`).

---

## Locker page — "What every SPIND has on board"

| Files | Size to generate | How the site shows it |
|---|---|---|
| `public/images/locker/{screen,badge,qr}.jpg` | 4:3, 2000 × 1500 | Whole image on a grey stage, up to 560 × 420 px. |

### 1. Touch screen → `public/images/locker/screen.jpg`
Shows: *Close-up of Otto's touch screen guiding a pickup*

```
Photorealistic close-up product photo, 4:3 landscape, 2000 x 1500 px.

Subject: the upper part of a modern smart device locker used by company IT departments to hand out laptops and phones. The locker is a cabinet with a matte white / very light grey finish, softly rounded edges and no handles. Set into its front is a black glass touch screen about 33 x 20 cm. To the left of the screen sits a round badge reader with a thin glowing blue ring; to the right a small round camera lens (QR scanner). Below the screen, the top row of small drawers is visible: drawer fronts slightly lighter than the cabinet, separated by fine soft grey gaps, each with a tiny light strip in its lower right corner.

The screen shows a simple pickup step on a dark navy background: one large rounded tile highlighted in soft yellow (#FFD369), a thin progress bar and three small step dots, built from simple shapes only. An employee's index finger reaches in from the right, about to tap the yellow tile.

Composition: camera at screen height, turned about 20 degrees from the left; the screen sits slightly right of centre and fills about half of the frame; shallow depth of field, the bright office behind is softly blurred.

Look: clean editorial photo for a B2B technology website. Bright, airy modern European office, soft natural daylight, cool neutral palette (white, light grey, pale ice blue) with small blue accents (#2E8EFF). No harsh shadows, no warm orange cast.

Do not include: any readable text, letters, numbers or logos anywhere (the screen shows shapes only); brand names on devices; watermarks or AI sparkle marks; handles, keypads or coloured panels on the locker; distorted fingers; a sci-fi or cartoon look.
```

### 2. Badge reader → `public/images/locker/badge.jpg`
Shows: *An employee tapping a company badge on the reader*

```
Photorealistic product-in-use photo, 4:3 landscape, 2000 x 1500 px.

Subject: an employee taps a plain white plastic company ID card on the round badge reader of a modern smart device locker. The locker is a box-shaped cabinet with a flat top, straight sides and only slightly rounded corners (not a curved or bulging body), matte white / very light grey finish, no handles. On its first module, a black glass touch screen sits in the upper part, the round badge reader (thin ring glowing soft blue) to the left of the screen, a small round camera lens to the right; below, small drawers with fine soft grey gaps and tiny light strips. The screen shows simple abstract shapes on dark navy, no text.

The tap is a small, relaxed everyday gesture, not a reach or a punch: the person stands right next to the locker, side-on, upper arm hanging close to the body and the elbow bent, so only the forearm lifts to the reader. The card is held loosely between thumb and the first two fingers, the other fingers soft and open (no clenched fist, no knuckles pointed at the camera), and the card lies flat against the reader, in sharp focus; the ring around the reader glows a little brighter blue. The person wears business casual clothes and a dark lanyard; show the hand, the bent arm and part of the torso at the frame edge (no full face), so the hand and card are the subject.

Composition: card and reader on the left third of the frame, the glowing screen softly visible to the right, camera slightly above and to the side so the arm runs along the locker front, not toward the camera; close-up; bright office softly blurred behind.

Look: clean editorial photo for a B2B technology website. Bright, airy modern European office, soft natural daylight, cool neutral palette (white, light grey, pale ice blue) with small blue accents (#2E8EFF). No harsh shadows, no warm orange cast.

Do not include: any readable text, letters, numbers or logos (the ID card shows only a blank photo square and two grey bars); brand names; watermarks or AI sparkle marks; handles or keypads on the locker; distorted fingers; a straight outstretched arm, a fist or a punching pose; a sci-fi or cartoon look.
```

### 3. QR scanner → `public/images/locker/qr.jpg`
Shows: *A phone with a QR code held up to the scanner*

```
Photorealistic close-up photo, 4:3 landscape, 2000 x 1500 px.

Subject: a hand holds a plain modern smartphone (no logo, thin dark bezel) up to the small round camera lens of a smart device locker, about 10 cm away. The phone screen shows a QR-code-like square pattern (black modules on white, it does not need to be scannable) on a dark navy app screen. The locker is a cabinet with a matte white / very light grey finish and softly rounded edges; the lens sits to the right of a black glass touch screen, which shows a simple scanning frame (four thin white corner brackets) on dark navy and no text.

Composition: phone and lens right of centre, the edge of the touch screen visible on the left, camera at the height of the lens, shallow depth of field; bright office blurred behind.

Look: clean editorial photo for a B2B technology website. Bright, airy modern European office, soft natural daylight, cool neutral palette (white, light grey, pale ice blue) with small blue accents (#2E8EFF). No harsh shadows, no warm orange cast.

Do not include: any readable text, letters, numbers or logos; brand names on the phone; watermarks or AI sparkle marks; handles or keypads on the locker; distorted fingers; a sci-fi or cartoon look.
```

---

## Locker page — "From request to device in 4 steps"

| Files | Size to generate | How the site shows it |
|---|---|---|
| `public/images/how/{request,identify,open,tracked}.jpg` | 4:3, 2000 × 1500 | Whole at 4:3 at the top of each card (about 600 × 450 px on desktop). Keep a little air around the subject. |

One story told by one employee: use the same person (woman, around 30, navy blazer over a light top, dark blue lanyard) in 4–6.

### 4. Request → `public/images/how/request.jpg`
Card: *The employee asks in the app or in their work chat, or simply walks up to the locker.*

```
Photorealistic editorial photo, 4:3 landscape, 2000 x 1500 px.

Context (so you understand the scene): this picture sits at the top of a small card on a B2B website for a smart device locker used by company IT. The card is step 1 of 4: an employee whose laptop just stopped working asks for a replacement on her phone, in a chat app. The picture must show "asking for a device takes ten seconds, from where I am".

Subject: an employee (woman, around 30, navy blazer over a light top, dark blue lanyard, no logos) sits at a bright desk in a modern office. In front of her stands her normal silver laptop, open, its screen dark (switched off). She holds an ordinary modern smartphone in one hand, the kind everyone uses, and types a message with her thumb. The phone shows a normal-looking chat conversation with a few message bubbles; the text is far too small to read. Her expression is calm and relaxed, a slight smile.

Composition: camera slightly above desk height, 50 mm look, three-quarter view from her right so the phone is clearly visible in her hand. The person, phone and laptop are the clear subject in the middle of the frame, with a little soft office around them (white walls, a window, a plant). Shallow depth of field.

Look: clean editorial photography for a European B2B technology company, the same series as the existing photos of this white smart locker in a bright office. Bright, airy, soft natural daylight, cool neutral palette (white, light grey, pale ice blue) with small blue accents (#2E8EFF). No harsh shadows, no warm orange cast.

Do not include: readable text, app names or logos anywhere (on the phone, laptop or clothes); notes, stickers or labels on any device; watermarks or AI sparkle marks in the corners; distorted hands or fingers; cartoon, 3D render or illustration styles.
```

### 5. Identify → `public/images/how/identify.jpg`
Card: *They tap their RFID badge, or scan the QR code or enter the PIN from the request.*

```
Photorealistic editorial photo, 4:3 landscape, 2000 x 1500 px.

Context (so you understand the scene): this picture sits at the top of a small card on a B2B website for a smart device locker used by company IT. The card is step 2 of 4: at the locker, the employee proves who she is by tapping her company badge. The picture must show "one tap and the locker knows me".

Subject: the same employee (woman, around 30, navy blazer over a light top, dark blue lanyard, no logos) stands at a smart device locker in a bright office and holds a plain white plastic ID card flat against its round badge reader. The locker is a waist-high, box-shaped cabinet (about 90 cm) with a matte white / very light grey finish: a flat front, straight vertical sides and a flat top, only the corners slightly rounded (small radius, like furniture), never a curved, bulging or capsule-shaped body; no handles. In its upper part sits a black glass touch screen; a round badge reader with a thin glowing blue ring is to the left of the screen, a small round camera lens to the right. Below, a grid of drawers with fine soft grey gaps, each with a tiny light strip in its lower right corner. The ring glows a little brighter as the card touches it. The screen shows simple abstract shapes on dark navy (a rounded tile and a thin progress bar), no text.

Composition: camera at chest height, three-quarter view from the left, 50 mm look. Hand, card, reader and screen are the subject in the middle of the frame; show her from the shoulders down or in profile. A little soft, out-of-focus office around them. Shallow depth of field.

Look: clean editorial photography for a European B2B technology company, the same series as the existing photos of this white smart locker in a bright office. Bright, airy, soft natural daylight, cool neutral palette (white, light grey, pale ice blue) with small blue accents (#2E8EFF). No harsh shadows, no warm orange cast.

Do not include: any readable text, letters, numbers or logos (the ID card shows only a blank photo square and two grey bars); brand names; watermarks or AI sparkle marks; handles or keypads on the locker; a curved, rounded or bulging locker body; distorted hands or fingers; cartoon, 3D render or illustration styles.
```

### 6. Open → `public/images/how/open.jpg`
Card: *SPIND opens the right drawer: they take the new device and leave the old one.*

```
Photorealistic editorial photo, 4:3 landscape, 2000 x 1500 px.

Context (so you understand the scene): this picture sits at the top of a small card on a B2B website for a smart device locker used by company IT. The card is step 3 of 4: the locker opens exactly one drawer, the employee takes the new laptop out and puts the old one in. The picture must show "the right drawer is open, swap done in seconds".

Subject: a smart device locker in a bright office: a row of cabinets with a matte white / very light grey finish, softly rounded edges and no handles, drawers separated by fine soft grey gaps. One wide drawer is pulled out about 25 cm and glows soft blue from inside (#2E8EFF); the small light strip on its front glows blue too. All other drawers are closed. The same employee (navy blazer sleeve, dark blue lanyard visible) lifts a normal silver laptop, closed, out of the open drawer with one hand while holding her old laptop, also closed, in the other, ready to put it in. Her hands, forearms and part of the torso are in the frame. The blue light softly reflects on the laptop lid.

Composition: three-quarter view from the left at drawer height, 50 mm look; the open drawer and the hands are the subject in the middle of the frame; neighbouring closed drawers lead the eye toward it. Shallow depth of field.

Look: clean editorial photography for a European B2B technology company, the same series as the existing photos of this white smart locker in a bright office. Bright, airy, soft natural daylight, cool neutral palette (white, light grey, pale ice blue) with the blue drawer light as the strongest colour. No harsh shadows, no warm orange cast.

Do not include: any readable text, letters, numbers or logos (a small, barely visible light grey wordmark on the cabinet is fine but must not be readable); notes, stickers or labels on the laptops; watermarks or AI sparkle marks; handles or keypads; distorted hands or fingers; cartoon, 3D render or illustration styles.
```

### 7. Track → `public/images/how/tracked.jpg`
Card: *Every action is logged with person, device, drawer and time, so IT sees each handover.*

```
Photorealistic editorial photo, 4:3 landscape, 2000 x 1500 px.

Context (so you understand the scene): this picture sits at the top of a small card on a B2B website for a smart device locker used by company IT. The card is step 4 of 4: the swap the employee just made appears in the IT team's application, with person, device, drawer and time, without IT doing anything. The picture must show "IT sees it, without being there".

Subject: an IT manager (man, around 40, smart casual, plain grey knit, no logos) sits at a clean desk in a bright IT office and looks at a normal laptop or a large monitor with a relaxed, satisfied look, a coffee cup beside the keyboard. The screen shows a normal-looking light business application: a list of rows with small avatars, device icons and small blue status labels (#2E8EFF), the top row freshly highlighted in pale blue; the text is too small to read. Nobody else is around.

Composition: camera behind and to the side of his shoulder, 35-50 mm look, so the screen and his profile both read; they are the subject in the middle of the frame, with a little soft office around them (white walls, window, plant). Shallow depth of field, the screen sharp.

Look: clean editorial photography for a European B2B technology company, the same series as the existing photos of this white smart locker in a bright office. Bright, airy, soft natural daylight, cool neutral palette (white, light grey, pale ice blue) with small blue accents (#2E8EFF). No harsh shadows, no warm orange cast.

Do not include: readable text, dates or logos (on the screen, keyboard, cup or clothes); notes, stickers or labels on any device; watermarks or AI sparkle marks; distorted hands or faces; cartoon, 3D render or illustration styles.
```

---

## Platform page — "Everyone sees only their own work"

Four role cards. Employee and Company on a shared site use the two photos below; IT team and Service partner reuse the partner photos `partners/filling.jpg` (#22) and `partners/partner.jpg` (#18), so keep all six in the same look.

| Files | Size to generate | How the site shows it |
|---|---|---|
| `public/images/roles/{employee,tenant}.jpg` | 4:3, 2400 × 1800 | Cropped to fill: about 1.15 : 1 on desktop, 1.4 : 1 on phones. Keep the subject in the middle 60 % of the width and 70 % of the height. |

### 8. Employee → `public/images/roles/employee.jpg`
Shows: *An employee picking up a laptop from an open, blue-lit drawer*

```
Photorealistic editorial photo, 4:3 landscape, 2400 x 1800 px.

Scene: a bright modern office in daylight, large windows, light floor, a few desks and plants far behind and softly blurred. Against a wall stands a smart device locker for company IT: a row of three cabinets with a matte white / very light grey finish, softly rounded edges and no handles. The first cabinet has a black glass touch screen in its upper part with a round badge reader (thin blue ring) to the left of the screen and a small round camera lens to the right; below it a grid of small drawers and one wide drawer. The other cabinets are grids of drawers, separated by fine soft grey gaps. One wide drawer is pulled out and glows soft blue from inside (#2E8EFF).

An employee in smart casual clothes (around 30, relaxed, company badge on a lanyard) lifts a closed, plain silver-white laptop out of the open blue-lit drawer with both hands, glancing down at it. Quick, everyday moment, no IT person around.

Composition: person and open drawer in the middle of the frame, all important elements within the central 60 % of the width and 70 % of the height (the site crops the edges to about 1.15 : 1 on desktop and 1.4 : 1 on phones); camera at chest height, three-quarter view, 35 to 50 mm.

Look: clean editorial photo for a B2B technology website, soft natural daylight, cool neutral palette (white, light grey, pale ice blue) with the blue drawer light as the strongest colour; natural pose, person not looking at the camera. No harsh shadows, no warm orange cast.

Do not include: readable text, logos or company names (also not on the badge or laptop); watermarks or AI sparkle marks; handles or keypads on the locker; distorted hands; a sci-fi or cartoon look.
```

### 9. Company on a shared site → `public/images/roles/tenant.jpg`
Shows: *Employees of two companies using one locker in a shared lobby*

```
Photorealistic editorial photo, 4:3 landscape, 2400 x 1800 px.

Scene: the large shared lobby of a modern office building that houses several companies, in daylight: glass facade, light stone floor, exposed concrete, a seating area and people passing far behind (blurred). Along one wall stands a long smart device locker for company IT: a row of four cabinets with a matte white / very light grey finish, softly rounded edges and no handles. The first cabinet has a black glass touch screen in its upper part with a round badge reader (thin blue ring) to the left of it; the others are grids of small and wide drawers separated by fine soft grey gaps. Two drawers at opposite ends of the row are open and glow soft blue from inside (#2E8EFF).

Two employees from different companies use the locker at the same time, a comfortable distance apart, each at their own drawer: one woman in a dark blazer with a navy lanyard takes a phone out of a small drawer on the left, one man in a light knit sweater with a grey lanyard places a laptop into a wide drawer on the right. They do not interact; it reads as one shared locker, used independently.

Composition: the locker row runs slightly diagonally through the middle of the frame, both people within the central 60 % of the width and 70 % of the height (the site crops the edges to about 1.15 : 1 on desktop and 1.4 : 1 on phones); camera at eye level, 35 mm.

Look: clean editorial photo for a B2B technology website, soft natural daylight, cool neutral palette (white, light grey, concrete, pale ice blue) with blue accents; natural poses, nobody looking at the camera. No harsh shadows, no warm orange cast.

Do not include: readable text, signage, logos or company names (also not on lanyards); watermarks or AI sparkle marks; handles or keypads on the locker; distorted hands; a sci-fi or cartoon look.
```

---

## Home page and use case pages — use case pictures

The home "Use cases" grid shows all seven; each use case page shows the other six under "More use cases".

| Files | Size to generate | How the site shows it |
|---|---|---|
| `public/images/use-cases/{faulty-device-swap,temporary-device,lost-device,eou-rollout,onboarding,offboarding,multi-site}.jpg` | 4:3, 2000 × 1500 | Whole at 4:3 on the home cards; cropped to about a square or an upright strip on side-by-side cards. Keep the subject in the middle 50 % of the width. |

One subject in sharp focus per picture, no faces, ordinary devices with nothing stuck on them.

### 10. Faulty device → `public/images/use-cases/faulty-device-swap.jpg`
Card: *A broken laptop shouldn’t cost a working day*

```
Photorealistic product photo, 4:3 landscape, 2000 x 1500 px.

Context (so you understand the scene): this picture illustrates a use case on a B2B website for a smart device locker used by company IT: a broken laptop is swapped for a working one at the locker, the same day. It must read in one second, even small: one clear subject, nothing complicated.

Subject: One wide locker drawer, pulled out about 25 cm and glowing soft blue from inside (#2E8EFF). In it lies a new, closed, ordinary silver laptop, in sharp focus. A hand is just placing a second laptop, closed, on top of the locker next to the drawer: the old one going back. Only the hand and forearm are visible, in a navy sleeve. The locker is matte white / very light grey with softly rounded edges and no handles; drawers are separated by fine soft grey gaps, each with a tiny light strip in its lower right corner.

Composition: 4:3, the subject sharp and in the centre, filling about half of the frame; everything else soft and out of focus. The site also shows this picture cropped to a square and to a narrow upright strip, so keep the subject inside the middle 50 % of the width.

Look: clean, techy product photography for a European B2B technology company, the same series as the site's photos of a white smart locker in a bright office. Bright, airy, soft daylight, cool neutral palette (white, light grey, pale ice blue) with one soft blue light accent (#2E8EFF). Calm and minimal, lots of clean empty space. No harsh shadows, no warm orange cast.

Do not include: readable text, letters, numbers or logos anywhere; notes, stickers or labels on devices; extra clutter or more objects than described; watermarks or AI sparkle marks in the corners; distorted hands or fingers; cartoon, 3D render or illustration styles.
```

### 11. Temporary device → `public/images/use-cases/temporary-device.jpg`
Card: *Lend a device for exactly as long as it is needed*

```
Photorealistic product photo, 4:3 landscape, 2000 x 1500 px.

Context (so you understand the scene): this picture illustrates a use case on a B2B website for a smart device locker used by company IT: a loan device is borrowed and returned to the locker when the project ends. It must read in one second, even small: one clear subject, nothing complicated.

Subject: A hand slides an ordinary tablet in a plain grey cover back into a small open locker drawer that glows soft blue from inside (#2E8EFF). The tablet and the drawer are in sharp focus, the hand and navy sleeve slightly softer. The locker is matte white / very light grey with softly rounded edges and no handles; drawers are separated by fine soft grey gaps, each with a tiny light strip in its lower right corner.

Composition: 4:3, the subject sharp and in the centre, filling about half of the frame; everything else soft and out of focus. The site also shows this picture cropped to a square and to a narrow upright strip, so keep the subject inside the middle 50 % of the width.

Look: clean, techy product photography for a European B2B technology company, the same series as the site's photos of a white smart locker in a bright office. Bright, airy, soft daylight, cool neutral palette (white, light grey, pale ice blue) with one soft blue light accent (#2E8EFF). Calm and minimal, lots of clean empty space. No harsh shadows, no warm orange cast.

Do not include: readable text, letters, numbers or logos anywhere; notes, stickers or labels on devices; extra clutter or more objects than described; watermarks or AI sparkle marks in the corners; distorted hands or fingers; cartoon, 3D render or illustration styles.
```

### 12. Lost device → `public/images/use-cases/lost-device.jpg`
Card: *A lost phone shouldn’t stop anyone for days*

```
Photorealistic product photo, 4:3 landscape, 2000 x 1500 px.

Context (so you understand the scene): this picture illustrates a use case on a B2B website for a smart device locker used by company IT: a lost phone is blocked and a replacement waits in the nearest locker. It must read in one second, even small: one clear subject, nothing complicated.

Subject: A small locker drawer, open and glowing soft blue from inside (#2E8EFF). In it lies one new, ordinary modern smartphone, screen up and lit, showing a simple white padlock shape on a dark navy screen (no text). The phone is in sharp focus and is the only device in the picture. The locker is matte white / very light grey with softly rounded edges and no handles; drawers are separated by fine soft grey gaps, each with a tiny light strip in its lower right corner.

Composition: 4:3, the subject sharp and in the centre, filling about half of the frame; everything else soft and out of focus. The site also shows this picture cropped to a square and to a narrow upright strip, so keep the subject inside the middle 50 % of the width.

Look: clean, techy product photography for a European B2B technology company, the same series as the site's photos of a white smart locker in a bright office. Bright, airy, soft daylight, cool neutral palette (white, light grey, pale ice blue) with one soft blue light accent (#2E8EFF). Calm and minimal, lots of clean empty space. No harsh shadows, no warm orange cast.

Do not include: readable text, letters, numbers or logos anywhere; notes, stickers or labels on devices; extra clutter or more objects than described; watermarks or AI sparkle marks in the corners; distorted hands or fingers; cartoon, 3D render or illustration styles.
```

### 13. Rollout → `public/images/use-cases/eou-rollout.jpg`
Card: *Roll out new devices without a single appointment*

```
Photorealistic product photo, 4:3 landscape, 2000 x 1500 px.

Context (so you understand the scene): this picture illustrates a use case on a B2B website for a smart device locker used by company IT: hundreds of old laptops are replaced by new ones in a planned refresh. It must read in one second, even small: one clear subject, nothing complicated.

Subject: A clean row of identical new, closed, ordinary silver laptops standing upright in a simple white charging rack, seen at a slight angle so the row runs into the depth of the frame. The nearest laptop is in sharp focus with a thin soft blue light line along its edge (#2E8EFF); the others fade softly out of focus.

Composition: 4:3, the subject sharp and in the centre, filling about half of the frame; everything else soft and out of focus. The site also shows this picture cropped to a square and to a narrow upright strip, so keep the subject inside the middle 50 % of the width.

Look: clean, techy product photography for a European B2B technology company, the same series as the site's photos of a white smart locker in a bright office. Bright, airy, soft daylight, cool neutral palette (white, light grey, pale ice blue) with one soft blue light accent (#2E8EFF). Calm and minimal, lots of clean empty space. No harsh shadows, no warm orange cast.

Do not include: readable text, letters, numbers or logos anywhere; notes, stickers or labels on devices; extra clutter or more objects than described; watermarks or AI sparkle marks in the corners; distorted hands or fingers; cartoon, 3D render or illustration styles.
```

### 14. Onboarding → `public/images/use-cases/onboarding.jpg`
Card: *New hires have a working laptop from minute one*

```
Photorealistic product photo, 4:3 landscape, 2000 x 1500 px.

Context (so you understand the scene): this picture illustrates a use case on a B2B website for a smart device locker used by company IT: a new employee's starter kit is ready in the locker before day one. It must read in one second, even small: one clear subject, nothing complicated.

Subject: A neat starter kit seen from slightly above on a matte white surface: a closed ordinary silver laptop, an ordinary smartphone with a dark screen and a pair of white over-ear headphones, arranged with even gaps. A plain white company ID card with a dark blue lanyard lies beside them. Soft blue light (#2E8EFF) glows faintly from the edge of the surface, as if it were the floor of an open locker drawer. All objects sharp, the background soft.

Composition: 4:3, the subject sharp and in the centre, filling about half of the frame; everything else soft and out of focus. The site also shows this picture cropped to a square and to a narrow upright strip, so keep the subject inside the middle 50 % of the width.

Look: clean, techy product photography for a European B2B technology company, the same series as the site's photos of a white smart locker in a bright office. Bright, airy, soft daylight, cool neutral palette (white, light grey, pale ice blue) with one soft blue light accent (#2E8EFF). Calm and minimal, lots of clean empty space. No harsh shadows, no warm orange cast.

Do not include: readable text, letters, numbers or logos anywhere; notes, stickers or labels on devices; extra clutter or more objects than described; watermarks or AI sparkle marks in the corners; distorted hands or fingers; cartoon, 3D render or illustration styles.
```

### 15. Offboarding → `public/images/use-cases/offboarding.jpg`
Card: *Get every device back when people leave*

```
Photorealistic product photo, 4:3 landscape, 2000 x 1500 px.

Context (so you understand the scene): this picture illustrates a use case on a B2B website for a smart device locker used by company IT: a leaving employee drops all their devices into a locker drawer, at any hour. It must read in one second, even small: one clear subject, nothing complicated.

Subject: A hand drops a plain white company ID card with a dark blue lanyard into a wide open locker drawer that glows soft blue from inside (#2E8EFF). A closed, ordinary silver laptop and a smartphone already lie in the drawer. The card and the drawer are in sharp focus, the hand and navy sleeve slightly softer. The locker is matte white / very light grey with softly rounded edges and no handles; drawers are separated by fine soft grey gaps, each with a tiny light strip in its lower right corner.

Composition: 4:3, the subject sharp and in the centre, filling about half of the frame; everything else soft and out of focus. The site also shows this picture cropped to a square and to a narrow upright strip, so keep the subject inside the middle 50 % of the width.

Look: clean, techy product photography for a European B2B technology company, the same series as the site's photos of a white smart locker in a bright office. Bright, airy, soft daylight, cool neutral palette (white, light grey, pale ice blue) with one soft blue light accent (#2E8EFF). Calm and minimal, lots of clean empty space. No harsh shadows, no warm orange cast.

Do not include: readable text, letters, numbers or logos anywhere; notes, stickers or labels on devices; extra clutter or more objects than described; watermarks or AI sparkle marks in the corners; distorted hands or fingers; cartoon, 3D render or illustration styles.
```

### 16. Multi-site → `public/images/use-cases/multi-site.jpg`
Card: *The same IT service at every site*

```
Photorealistic product photo, 4:3 landscape, 2000 x 1500 px.

Context (so you understand the scene): this picture illustrates a use case on a B2B website for a smart device locker used by company IT: branches, plants and warehouses without IT staff get the same service through a locker. It must read in one second, even small: one clear subject, nothing complicated.

Subject: One smart device locker standing alone near the entrance of a bright, clean warehouse branch: a waist-high row of two cabinets, the first with a black glass touch screen in its upper part, a round badge reader with a thin glowing blue ring to the left of the screen. The locker is matte white / very light grey with softly rounded edges and no handles; drawers are separated by fine soft grey gaps, each with a tiny light strip in its lower right corner. Behind it, out of focus, tall white shelving, a roller door with daylight and a forklift far away. The locker is in sharp focus and is the only thing that reads clearly.

Composition: 4:3, the subject sharp and in the centre, filling about half of the frame; everything else soft and out of focus. The site also shows this picture cropped to a square and to a narrow upright strip, so keep the subject inside the middle 50 % of the width.

Look: clean, techy product photography for a European B2B technology company, the same series as the site's photos of a white smart locker in a bright office. Bright, airy, soft daylight, cool neutral palette (white, light grey, pale ice blue) with one soft blue light accent (#2E8EFF). Calm and minimal, lots of clean empty space. No harsh shadows, no warm orange cast.

Do not include: readable text, letters, numbers or logos anywhere; notes, stickers or labels on devices; extra clutter or more objects than described; watermarks or AI sparkle marks in the corners; distorted hands or fingers; cartoon, 3D render or illustration styles.
```

---

## Integrations page — "Who works at your lockers"

Six partners, shown one at a time beside a photo that switches every few seconds. `partner.jpg` and `filling.jpg` also appear on the Platform page.

| Files | Size to generate | How the site shows it |
|---|---|---|
| `public/images/partners/{service,partner,logistics,supplier,repair,filling}.jpg` | 3:2, 2400 × 1600 (like the current files) | Cropped to fill a large panel beside the text. Keep the person and the open drawer in the middle 60 % of the width and 70 % of the height. |

Same shoot as the rest of the site: white locker, bright office, soft daylight, blue drawer light. Different person per partner, each mid-task.

### 17. SPIND field service → `public/images/partners/service.jpg`
Text: *Fills the drawers, collects faulty and returned devices and maintains the lockers.*
Shows: *Our technician loading new laptops into SPIND drawers*

```
Photorealistic editorial photo, 3:2 landscape, 2400 x 1600 px.

Context (so you understand the scene): this picture sits beside a short text on a B2B website for a smart device locker used by company IT. It shows one kind of partner who works at the locker for the customer.

Scene: a bright modern office or building lobby in daylight, large windows, light floor, softly blurred desks and plants far behind. The locker is a row of box-shaped cabinets about 90 cm high with a flat top, straight sides and only slightly rounded corners, matte white / very light grey finish, no handles. The first cabinet has a black glass touch screen in its upper part with a round badge reader (thin glowing blue ring) to the left of the screen and a small round camera lens to the right; below and in the other cabinets, grids of small and wide drawers separated by fine soft grey gaps, each with a tiny light strip in its lower right corner. The screen shows simple abstract shapes on dark navy, no text.

Subject: a field service technician (man, around 35, plain dark navy work jacket and trousers, no logos) crouches at the locker and slides a closed, plain silver laptop into a wide drawer that is pulled out and glows soft blue from inside (#2E8EFF). A small stack of two more closed laptops rests on his knee or on a plain grey crate beside him. Focused, routine, calm.

Composition: Technician and open drawer slightly right of centre, the screen cabinet on the left. Person and open drawer within the central 60 % of the width and 70 % of the height (the site crops the edges); camera at chest height, three-quarter view, 35 to 50 mm, shallow depth of field.

Look: clean editorial photography for a European B2B technology company, the same series as the existing photos of this white smart locker in a bright office. Bright, airy, soft natural daylight, cool neutral palette (white, light grey, pale ice blue) with the blue drawer light as the strongest colour (#2E8EFF); natural pose, person not looking at the camera. No harsh shadows, no warm orange cast.

Do not include: readable text, letters, numbers, logos or company names anywhere (clothes, boxes, devices, vehicles, the locker); notes, stickers or labels on devices; watermarks or AI sparkle marks in the corners; handles or keypads on the locker; a curved or bulging locker body; distorted hands or faces; cartoon, 3D render or illustration styles.
```

### 18. Your service provider → `public/images/partners/partner.jpg`
Text: *Keeps working for you, now at the locker with its own role, so your contracts stay as they are.*
Shows: *A service technician opening a drawer with a badge*

```
Photorealistic editorial photo, 3:2 landscape, 2400 x 1600 px.

Context (so you understand the scene): this picture sits beside a short text on a B2B website for a smart device locker used by company IT. It shows one kind of partner who works at the locker for the customer.

Scene: a bright modern office or building lobby in daylight, large windows, light floor, softly blurred desks and plants far behind. The locker is a row of box-shaped cabinets about 90 cm high with a flat top, straight sides and only slightly rounded corners, matte white / very light grey finish, no handles. The first cabinet has a black glass touch screen in its upper part with a round badge reader (thin glowing blue ring) to the left of the screen and a small round camera lens to the right; below and in the other cabinets, grids of small and wide drawers separated by fine soft grey gaps, each with a tiny light strip in its lower right corner. The screen shows simple abstract shapes on dark navy, no text.

Subject: a service technician from an external IT company (woman, around 35, dark grey work jacket over a light shirt, grey lanyard, no logos) holds a plain white ID card flat against the round badge reader; next to the screen, one drawer has just sprung open a few centimetres and glows soft blue (#2E8EFF). Relaxed bent-arm gesture, card held loosely between thumb and fingers.

Composition: Hand, reader and opening drawer in the middle of the frame; the person in profile or from the shoulders down. Person and open drawer within the central 60 % of the width and 70 % of the height (the site crops the edges); camera at chest height, three-quarter view, 35 to 50 mm, shallow depth of field.

Look: clean editorial photography for a European B2B technology company, the same series as the existing photos of this white smart locker in a bright office. Bright, airy, soft natural daylight, cool neutral palette (white, light grey, pale ice blue) with the blue drawer light as the strongest colour (#2E8EFF); natural pose, person not looking at the camera. No harsh shadows, no warm orange cast.

Do not include: readable text, letters, numbers, logos or company names anywhere (clothes, boxes, devices, vehicles, the locker); notes, stickers or labels on devices; watermarks or AI sparkle marks in the corners; handles or keypads on the locker; a curved or bulging locker body; distorted hands or faces; cartoon, 3D render or illustration styles.
```

### 19. Courier service → `public/images/partners/logistics.jpg`
Text: *Delivers devices straight into a drawer and picks up returns, without a stop at reception.*
Shows: *A courier bringing a trolley of boxed devices to the locker*

```
Photorealistic editorial photo, 3:2 landscape, 2400 x 1600 px.

Context (so you understand the scene): this picture sits beside a short text on a B2B website for a smart device locker used by company IT. It shows one kind of partner who works at the locker for the customer.

Scene: a bright modern office or building lobby in daylight, large windows, light floor, softly blurred desks and plants far behind. The locker is a row of box-shaped cabinets about 90 cm high with a flat top, straight sides and only slightly rounded corners, matte white / very light grey finish, no handles. The first cabinet has a black glass touch screen in its upper part with a round badge reader (thin glowing blue ring) to the left of the screen and a small round camera lens to the right; below and in the other cabinets, grids of small and wide drawers separated by fine soft grey gaps, each with a tiny light strip in its lower right corner. The screen shows simple abstract shapes on dark navy, no text.

Subject: a courier (man, around 30, plain dark polo and trousers, no logos) pushes a flat grey platform trolley loaded with a neat stack of plain white device boxes up to the locker; one wide drawer is open and glows soft blue (#2E8EFF), ready for the first box. Mid-motion, everyday.

Composition: Trolley, courier and open drawer read left to right across the middle of the frame. Person and open drawer within the central 60 % of the width and 70 % of the height (the site crops the edges); camera at chest height, three-quarter view, 35 to 50 mm, shallow depth of field.

Look: clean editorial photography for a European B2B technology company, the same series as the existing photos of this white smart locker in a bright office. Bright, airy, soft natural daylight, cool neutral palette (white, light grey, pale ice blue) with the blue drawer light as the strongest colour (#2E8EFF); natural pose, person not looking at the camera. No harsh shadows, no warm orange cast.

Do not include: readable text, letters, numbers, logos or company names anywhere (clothes, boxes, devices, vehicles, the locker); notes, stickers or labels on devices; watermarks or AI sparkle marks in the corners; handles or keypads on the locker; a curved or bulging locker body; distorted hands or faces; cartoon, 3D render or illustration styles.
```

### 20. Device supplier → `public/images/partners/supplier.jpg`
Text: *Loads staged, ready-to-use devices into the drawers, so they skip the detour via headquarters.*
Shows: *A supplier loading staged laptops from a trolley into a drawer*

```
Photorealistic editorial photo, 3:2 landscape, 2400 x 1600 px.

Context (so you understand the scene): this picture sits beside a short text on a B2B website for a smart device locker used by company IT. It shows one kind of partner who works at the locker for the customer.

Scene: a bright modern office or building lobby in daylight, large windows, light floor, softly blurred desks and plants far behind. The locker is a row of box-shaped cabinets about 90 cm high with a flat top, straight sides and only slightly rounded corners, matte white / very light grey finish, no handles. The first cabinet has a black glass touch screen in its upper part with a round badge reader (thin glowing blue ring) to the left of the screen and a small round camera lens to the right; below and in the other cabinets, grids of small and wide drawers separated by fine soft grey gaps, each with a tiny light strip in its lower right corner. The screen shows simple abstract shapes on dark navy, no text.

Subject: a supplier's technician (man, around 40, dark navy jacket, no logos) bends to slide a closed, plain silver laptop from a small white service cart into a wide drawer that is pulled out and glows soft blue (#2E8EFF). On the cart, a few more identical closed laptops lie stacked, ready.

Composition: Person, cart and open drawer in the middle of the frame, the locker running slightly diagonally. Person and open drawer within the central 60 % of the width and 70 % of the height (the site crops the edges); camera at chest height, three-quarter view, 35 to 50 mm, shallow depth of field.

Look: clean editorial photography for a European B2B technology company, the same series as the existing photos of this white smart locker in a bright office. Bright, airy, soft natural daylight, cool neutral palette (white, light grey, pale ice blue) with the blue drawer light as the strongest colour (#2E8EFF); natural pose, person not looking at the camera. No harsh shadows, no warm orange cast.

Do not include: readable text, letters, numbers, logos or company names anywhere (clothes, boxes, devices, vehicles, the locker); notes, stickers or labels on devices; watermarks or AI sparkle marks in the corners; handles or keypads on the locker; a curved or bulging locker body; distorted hands or faces; cartoon, 3D render or illustration styles.
```

### 21. Repair and refurbishment → `public/images/partners/repair.jpg`
Text: *Collects faulty and end-of-use devices, wipes them and sends them back to the pool.*
Shows: *A technician taking a faulty laptop out of a drawer and into a crate*

```
Photorealistic editorial photo, 3:2 landscape, 2400 x 1600 px.

Context (so you understand the scene): this picture sits beside a short text on a B2B website for a smart device locker used by company IT. It shows one kind of partner who works at the locker for the customer.

Scene: a bright modern office or building lobby in daylight, large windows, light floor, softly blurred desks and plants far behind. The locker is a row of box-shaped cabinets about 90 cm high with a flat top, straight sides and only slightly rounded corners, matte white / very light grey finish, no handles. The first cabinet has a black glass touch screen in its upper part with a round badge reader (thin glowing blue ring) to the left of the screen and a small round camera lens to the right; below and in the other cabinets, grids of small and wide drawers separated by fine soft grey gaps, each with a tiny light strip in its lower right corner. The screen shows simple abstract shapes on dark navy, no text.

Subject: a repair technician (man, around 50, grey hair, light grey work shirt, no logos) lifts a closed, plain grey laptop out of an open drawer that glows soft blue (#2E8EFF) and is about to place it into a plain dark grey plastic crate standing on the floor, where another laptop already lies.

Composition: Open drawer, hands and crate in the middle of the frame; the screen cabinet softly visible on the left. Person and open drawer within the central 60 % of the width and 70 % of the height (the site crops the edges); camera at chest height, three-quarter view, 35 to 50 mm, shallow depth of field.

Look: clean editorial photography for a European B2B technology company, the same series as the existing photos of this white smart locker in a bright office. Bright, airy, soft natural daylight, cool neutral palette (white, light grey, pale ice blue) with the blue drawer light as the strongest colour (#2E8EFF); natural pose, person not looking at the camera. No harsh shadows, no warm orange cast.

Do not include: readable text, letters, numbers, logos or company names anywhere (clothes, boxes, devices, vehicles, the locker); notes, stickers or labels on devices; watermarks or AI sparkle marks in the corners; handles or keypads on the locker; a curved or bulging locker body; distorted hands or faces; cartoon, 3D render or illustration styles.
```

### 22. Your own IT team → `public/images/partners/filling.jpg`
Text: *Fills and empties the lockers itself for a lower price, with the same requests and log.*
Shows: *An IT colleague filling the locker with a tablet in hand*

```
Photorealistic editorial photo, 3:2 landscape, 2400 x 1600 px.

Context (so you understand the scene): this picture sits beside a short text on a B2B website for a smart device locker used by company IT. It shows one kind of partner who works at the locker for the customer.

Scene: a bright modern office or building lobby in daylight, large windows, light floor, softly blurred desks and plants far behind. The locker is a row of box-shaped cabinets about 90 cm high with a flat top, straight sides and only slightly rounded corners, matte white / very light grey finish, no handles. The first cabinet has a black glass touch screen in its upper part with a round badge reader (thin glowing blue ring) to the left of the screen and a small round camera lens to the right; below and in the other cabinets, grids of small and wide drawers separated by fine soft grey gaps, each with a tiny light strip in its lower right corner. The screen shows simple abstract shapes on dark navy, no text.

Subject: an IT colleague (woman, around 30, navy blazer over a light top, dark blue lanyard, no logos) stands next to the locker and checks a plain tablet in one hand; a wide drawer beside her is pulled out and glows soft blue (#2E8EFF), with a closed silver laptop inside. She looks at the tablet, relaxed and in control. The locker is a long row, so it reads as 'she runs it herself'.

Composition: Person on the left third, the locker row and open drawer to the right; full figure or knees up. Person and open drawer within the central 60 % of the width and 70 % of the height (the site crops the edges); camera at chest height, three-quarter view, 35 to 50 mm, shallow depth of field.

Look: clean editorial photography for a European B2B technology company, the same series as the existing photos of this white smart locker in a bright office. Bright, airy, soft natural daylight, cool neutral palette (white, light grey, pale ice blue) with the blue drawer light as the strongest colour (#2E8EFF); natural pose, person not looking at the camera. No harsh shadows, no warm orange cast.

Do not include: readable text, letters, numbers, logos or company names anywhere (clothes, boxes, devices, vehicles, the locker); notes, stickers or labels on devices; watermarks or AI sparkle marks in the corners; handles or keypads on the locker; a curved or bulging locker body; distorted hands or faces; cartoon, 3D render or illustration styles.
```

---

## Not generated

- **Pera Jovicki portrait** → `public/images/pera-jovicki.png`. A real person (expert banner on the use case pages, contact card on the Contact page): use a real photo, never a generated one.

## Slots the site no longer shows

Their prompts are in the git history of this file (before 2026-12-04) if they come back:
- Video poster → `video-poster.jpg` (video switched off for the MVP).
- Home "The problem" pictures → `problem/{waste,hybrid,sites,offhours}.jpg` (the animated cards show instead).
- Drawer lights → `locker/light.jpg` (the "On board" list has three items now).
- Home resource covers → `resources/*.jpg` (the Resources section was removed).
