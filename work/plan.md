# Boy Concept portfolio — plan (v2, approved)

Status: **approved and built.** The hero reel and the 19 selected films are cut. Sound is kept.
Year = year of the source file date. Nothing in `raw_footage/` was changed.

## Files
- `work/catalogue.json` — all 70 clips: title, role, client, year, category, tier, note.
- `work/cuts_plan.csv` — same data as a sheet to fill in (role, client, year).
- `work/inventory/probe.json` — read-only ffprobe data (duration, size, fps, resolution).
- `work/thumbs/`, `work/sheets/` — contact sheets (4 frames per clip) used to classify.
- `work/hero_frames/` — frames used to check the hero in-points.
- `work/build_catalogue.py` — source of truth for tiers, categories, hero list. Writes `catalogue.json` and `cuts_plan.csv`.
- `work/build_site_data.py` — writes `site/src/data/portfolio.ts` from `catalogue.json`.
- `work/cut_media.py` — cuts the hero reel and the films into `site/public/media/`. Keeps sound.
- `work/cut_log.txt`, `work/cut_report.json` — encode log and ffprobe of each output.
- `work/build_bts.py` — makes the behind-the-scenes photos from `bts.heic` and `bts_2.mov`.
- `work/bts/heic_full.jpg` — full-size decode of `bts.heic` (3024x4032).
- `work/shot.mjs` — headless Chrome screenshot helper (args: url, out, w, h, full, sel).
- `site/` — Next.js + Tailwind site. Builds clean. `npm run dev` to view.
- `site/public/media/films/<id>-<slug>.mp4` — 19 selected films. Posters (`.jpg`) sit next to them.
- `site/public/media/hero/reel.mp4` — hero reel. Poster: `hero/poster.jpg`.
- `site/public/media/bts/*.jpg` — 5 behind-the-scenes photos.
- `site/public/media/site/headshot.jpg` — about photo.

## Tier 1 — hero reel (73s after crossfades, 1920x1080, 30 fps)
In-points checked against frames. Source sound kept, with 0.25 s crossfades and loudness set to -15 LUFS.

| # | Source clip | Time |
|---|---|---|
| 1 | DJI_0412 (aerial city) | 0:00–0:06 |
| 2 | DMY France (newspaper) | 0:12–0:16 |
| 3 | Kaduna Wedding (bride) | 0:22–0:26 |
| 4 | DMY Argentina (wall) | 0:06–0:11 |
| 5 | Nne Living (window) | 1:37–1:42 |
| 6 | Arewa Film Fest Day 1 (parade) | 0:57–1:02 |
| 7 | Mr Blue Wedding (couple) | 0:40–0:44 |
| 8 | Light Nation (dancers) | 1:29–1:34 |
| 9 | EL Quest (b&w children) | 1:30–1:34 |
| 10 | DMY France (table detail) | 0:28–0:32 |
| 11 | Kalangu Night (dancers) | 0:15–0:19 |
| 12 | Wema Bank Commissioning (men walking) | 0:08–0:12 |
| 13 | AT Love Story (couple) — 4:3, cropped to 16:9 at y=180 | 0:08–0:12 |
| 14 | Drone Boy (two men, box) | 0:01–0:05 |
| 15 | Arewa Film Fest Day 1 (couple at ARFF wall) | 1:48–1:53 |
| 16 | Nne Living (wall frame) | 1:14–1:18 |
| 17 | DJI_0412 (children) | 0:26–0:32 |

## Tier 2 — 19 selected films (cut to web size)
MP4 (H.264 + AAC), 1080p class, faststart, source sound kept.
- Landscape: 1920x1080 (AT Love Story keeps 1440x1080). CRF 24, maxrate 2500k.
- Vertical: 1080x1920. CRF 25, maxrate 2500k.
- Frames above 30 fps are set to 30 fps.
- Trimmed films start at 0:00 and end with a 0.6 s fade on video and sound.

| # | Film | Category | Year | From | Cut |
|---|---|---|---|---|---|
| 01 | ARFF Day 2 Reel | cultural-festival | 2026 | 35.5s | full |
| 03 | AT Love Story | wedding | 2026 | 38.1s | full |
| 07 | Chuz on Top | music | 2026 | 53.3s | 40s |
| 10 | DMY France | brand-commercial | 2026 | 40.1s | full |
| 16 | DMY Argentina | brand-commercial | 2026 | 62.5s | 40s |
| 20 | DMY Sweatshirt: Transition | portrait-fashion | 2026 | 36.7s | full |
| 27 | EL Quest Children's Day | documentary-event | 2026 | 148.2s | 45s |
| 32 | Kaduna Wedding | wedding | 2026 | 80.5s | 40s |
| 33 | Kalangu Night | cultural-festival | 2026 | 83.5s | 40s |
| 36 | Mr Blue Wedding | wedding | 2026 | 175.0s | 45s |
| 39 | Nne Living | documentary-event | 2026 | 136.5s | 45s |
| 42 | Shafy | portrait-fashion | 2026 | 49.1s | 35s |
| 45 | The Hadassah | portrait-fashion | 2026 | 86.8s | 40s |
| 46 | Airtel | brand-commercial | 2025 | 141.9s | 40s |
| 49 | Carlos Medics | brand-commercial | 2025 | 31.1s | full |
| 52 | Cool Jallabiya: Zoo | portrait-fashion | 2026 | 34.4s | 34s |
| 61 | Arewa Film Festival: Day 1 Highlight | cultural-festival | 2026 | 203.9s | 45s |
| 66 | Light Nation Highlight | documentary-event | 2025 | 145.7s | 45s |
| 70 | Wema Bank Commissioning | documentary-event | 2026 | 252.5s | 45s |

Tier-2 mix: brand 4, cultural 3, wedding 3, documentary 4 + portrait/fashion 4 + music 1 = 19.

## Tier 3 — archive list (50 clips)
Text only: title + role + client + year + category. No video on the grid.

## Behind the scenes (new)
Section `04 — Behind the scenes` on the site, between the archive and about.
- 5 photos: 1 studio set (`bts.heic`) and 4 stills from `bts_2.mov` (a couple shoot outdoors).
- Short 3-step text: Set up, Frame and light, Shoot.
- Captions only describe what is visible in the frame. No names, client or place guessed.

## Facts
- role: TBD for every clip.
- client: TBD where the brand is not on the file name or on screen.
- year: year of the file date (draft, from file metadata). Change it in `work/build_catalogue.py` if a project year is known.
- contact: email, phone, Instagram are TBD.

## Flags
- `AT love story 2.mp4` and `arewa film fest day 2 highlight -.mp4` are stored sideways with no rotation flag.
- `MO .mp4`, `AT love story*.mp4` are 1440x1080 (4:3). `Favor Proposal`, `Shafy*` are vertical 4K (2160x3840).
- `Chuz on top 2nd reel`, `Kalangu night`, `Wema Bank` have burned-in titles/logos.
