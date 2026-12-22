# Boy Concept — portfolio site

Single-page portfolio for Emmanuel Feranmi Odeyale (Boy Concept). Next.js (App Router) + Tailwind CSS. Deploy on Vercel.

## Run

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy

Push to a Git repo and import it in Vercel. No environment variables are needed. Media lives in `public/media/`.

## Data

- `src/data/portfolio.ts` — films (Tier 2) and archive list (Tier 3). Generated from `../work/catalogue.json` by `../work/build_site_data.py`.
- `src/data/site.ts` — name, bio, contact details, hero reel path, behind-the-scenes photos and captions.
- Unknown facts are `"TBD"`. Year is the year of the source file date (draft).
- To change tiers, categories, hero shots or years: edit `../work/build_catalogue.py`, then run `python3 work/build_catalogue.py` and `python3 work/build_site_data.py`.

## Media

- `public/media/hero/reel.mp4` — hero reel, 73 s, 1920x1080, with sound. Poster: `hero/poster.jpg`.
- `public/media/films/<id>-<slug>.mp4` — 19 selected films (H.264 + AAC, sound kept). Posters (`.jpg`) sit next to them.
- `public/media/bts/*.jpg` — behind-the-scenes photos (1 studio set + 4 stills from `bts_2.mov`), made by `../work/build_bts.py`.
- `public/media/site/headshot.jpg` — about photo.

## Pages

1. Hero (reel, sound toggle)
2. 01 — Selected work (wall)
3. 02 — Selected films (grid with category filter and player)
4. 03 — Archive (text table)
5. 04 — Behind the scenes (5 photos + 3 steps)
6. 05 — About
7. 06 — Contact

## Re-cut media

The raw files in `../raw_footage/` are never changed. `../work/cut_media.py` writes web copies only:

```bash
python3 work/cut_media.py hero            # site/public/media/hero/reel.mp4
python3 work/cut_media.py films           # all 19 films (skips files already made)
python3 work/cut_media.py films --id 07 --force   # one film, cut again
```
