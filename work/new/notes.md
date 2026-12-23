# New showreel + BTS pass (local only, no push)

Sources: `showreel/` (26 videos) and `bts/` (8 videos + 3 photos). Raw files were only read.
Scripts: `work/new/cut_all.py`, data in `work/new/catalogue.json`, contact sheets in `work/new/sheets/`.

## Films (26) -> site/public/media/films/<id>-<slug>.mp4 + .jpg
Cuts: H.264/AAC, landscape 1920x1080, vertical 1080x1920, 30 fps cap, source sound kept.
Long clips cut to 45 s with a 0.6 s fade. Year = file date year unless the CV gives one.

| # | Title | Category | Client | Year | Cut |
|---|---|---|---|---|---|
| 01 | AT Love Story | wedding | TBD | 2026 | 38s full |
| 02 | Arewa Film Festival: Day 1 | cultural-festival | Arewa Film Festival | 2026 | 45s |
| 03 | Kano After Dark | cultural-festival | TBD | 2026 | 30s full |
| 04 | HFM Annual Programme | documentary-event | HFM Trading Company | 2025 (CV) | 45s |
| 05 | Wema Bank Commissioning | documentary-event | Wema Bank | 2026 | 45s |
| 06 | Matrix Scent Ad | brand-commercial | Matrix | 2026 | 45s |
| 07 | Nike: Talking Head | brand-commercial | Nike | 2026 | 45s |
| 08 | Jamie Paje | brand-commercial | TBD | 2026 | 45s |
| 09 | Nimeche Arrival | brand-commercial | Nimeche | 2026 | 45s |
| 10 | DMY Sweatshirt: Nana | portrait-fashion | DMY Luxe | 2026 | 19s full |
| 11 | DMY Sweatshirt: Transition | portrait-fashion | DMY Luxe | 2026 | 37s full |
| 12 | DMY Sweatshirt: Adeleke | portrait-fashion | DMY Luxe | 2026 | 29s full |
| 13 | Shafy Job 3 | portrait-fashion | Shafy | 2026 | 34s full |
| 14 | Cool Jallabiya 1 | portrait-fashion | Cool Jallabiya | 2026 | 45s |
| 15 | Cool Jallabiya: Zoo | portrait-fashion | Cool Jallabiya | 2026 | 45s |
| 16 | Coderina Day 1 | documentary-event | Coderina EdTech | 2026 | 45s |
| 17 | Coderina Day 2 | documentary-event | Coderina EdTech | 2026 | 45s |
| 18 | Coderina Couch: Day 1 | documentary-event | Coderina Couch | 2026 | 45s |
| 19 | Coderina Couch: Day 2 | documentary-event | Coderina Couch | 2026 | 45s |
| 20 | Community: The Bucket List | documentary-event | TBD | 2026 | 45s |
| 21 | IPI Youth Leadership Summit | documentary-event | IPI | 2026 | 45s |
| 22 | Mc Anthony: TEDx Talk | talks | TEDx | 2026 | 45s |
| 23 | Relationships: First Guest | talks | TBD | 2026 | 22s full |
| 24 | Relationships: Second Guest Trailer | talks | TBD | 2026 | 38s full |
| 25 | ADUSTECH 5th Convocation | documentary-event | ADUSTECH | 2025 | 45s |
| 26 | Stories of Rebirth: Saki Cloth | documentary-event | TBD | 2026 | 45s |

Role: CV gives "DOP & Editor" for Wema Bank; other titles use the CV role "Creative Director, DOP & Editor".

## Hero reel -> site/public/media/hero/reel.mp4 + poster.jpg
Drone shots (old raw_footage) plus the first 10 s of four showreel films. 8 shots, 0.25 s crossfades -> 53.4 s,
1920x1080, 30 fps, loudnorm -15 LUFS, sound kept. No Kano night clip. No gyb drone boy clip.
Sources: DJI_0412 (daytime city aerial, 1.4-5.4 s), flying guy (2688x1512: 10.0-12.9, 18.0-23.2, 26.2-29.2),
then Matrix scent Ads, Coderina Day 1 (COderina Day 1.mp4),
wema bank commissioning and hmf adjusted (HFM Annual Programme) each 0.0-10.0 s.
Removed: the gyb drone boy shot (0.2-5.2 s) and the three flying guy shots with the blue-roof building
(32.4-36.3, 38.0-42.6, 44.0-49.6 s).
Source transitions in "flying guy" (~13.2-14.3, 14.5-15.5, 36.5-37.3, 50.5-51.5) were left out.
Duplicate check: sampled 68 frames across all 11 shots (1 per second). No two shots share a near-identical
frame (smallest dHash distance 73/256). gyb drone boy frames do not match any reel frame.

## Selected work wall stills -> site/public/media/work/wall-<id>.jpg
7 full-size stills (1920x1200, JPEG q2) cut from the source videos, not the film posters:
02 (ARFF group), 06 (Matrix), 01 (AT Love Story), 26 (Saki Cloth), 08 (Jamie Paje), 25 (ADUSTECH), 09 (Nimeche).

## BTS (7 clips) -> site/public/media/bts/<slug>.mp4 + .jpg
Vertical 720x1280, 30 fps, silent, looped, full length. Poster = video frame (not used as the section media).
`bts_vid_7` was left out: it is an Instagram story screen recording with burned-in text ("Day in the life", "Kano, Nigeria") and story UI.

Section: desktop pins the section and vertical scroll moves the strip sideways (GSAP ScrollTrigger, progress bar + hint);
mobile uses native snap swipe. Clips play only while on screen. No captions under the clips (tag + counter only).

## Favicon
site/src/app/icon.png (512x512) and apple-icon.png (180x180) cut from boy_concept_headshot.png.
The default favicon.ico was removed.

## Site facts aligned to the CV
- Role: Creative Director, DOP & Editor. Location: Nigeria (Kano removed as location; film title kept).
- Email: alphamoviesproduction@gmail.com. WhatsApp number kept as given earlier (+2347018109718); CV lists +234 703 992 2663.
- About: bio from CV, career highlights (300+ productions since 2022, ~30 brands/clients, 3 major festivals),
  experience (Alpha Movies, 2022 - Present), education (ADUSTECH B.Eng 2026), services, software, equipment, selected clients.
- Meta title/description updated.

## Open questions
- CV phone (+234 703 992 2663) differs from the WhatsApp number on the site.
- Some clients stay TBD (AT Love Story, Jamie Paje, Bucket List, Relationships, Saki Cloth).
- "Nike" and "Matrix" clients come from the file names only.
