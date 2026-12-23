#!/usr/bin/env python3
"""Cut web copies of the new showreel films, hero reel and BTS clips.

- Reads showreel/ and bts/ only. Never edits, moves or renames a source file.
- Writes to site/public/media/{films,hero,bts}/ and site/src/data/portfolio.ts.
- Keeps source sound for films and hero. BTS clips are silent (ambient, looped).
- Writes to a temp name, then moves into place.

Usage: python3 work/new/cut_all.py [films|hero|bts|data|all] [--force]
"""
import argparse
import json
import os
import re
import subprocess
import sys
import time

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SR = os.path.join(ROOT, "showreel")
RAW = os.path.join(ROOT, "raw_footage")
BTS = os.path.join(ROOT, "bts")
MEDIA = os.path.join(ROOT, "site", "public", "media")
CAT = json.load(open(os.path.join(ROOT, "work", "new", "catalogue.json")))
LOG = os.path.join(ROOT, "work", "new", "cut_log.txt")

FADE = 0.25
HERO_FPS = 30
HERO_CRF = 24
HERO_MAXRATE = "4500k"
FILM_CRF_LANDSCAPE = 24
FILM_CRF_VERTICAL = 25
FILM_MAXRATE = "2500k"
END_FADE = 0.6
BTS_CRF = 26
BTS_MAXRATE = "1800k"


def log(msg):
    line = f"[{time.strftime('%H:%M:%S')}] {msg}"
    print(line, flush=True)
    os.makedirs(os.path.dirname(LOG), exist_ok=True)
    with open(LOG, "a") as fh:
        fh.write(line + "\n")


def slugify(title):
    return re.sub(r"[^a-z0-9]+", "-", title.lower()).strip("-")


def encode(cmd, out, tmp):
    t0 = time.time()
    p = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
    if p.returncode != 0:
        tail = "\n".join(p.stdout.strip().splitlines()[-15:])
        raise RuntimeError(f"ffmpeg failed for {out}:\n{tail}")
    os.replace(tmp, out)
    return time.time() - t0


def poster(src, t, out, width):
    tmp = out + ".tmp.jpg"
    cmd = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-ss", f"{t:.2f}", "-i", src,
           "-frames:v", "1", "-vf", f"scale={width}:-2", "-q:v", "3", tmp]
    subprocess.run(cmd, check=True)
    os.replace(tmp, out)


# ------------------------------------------------------------------ films

def build_film(x, force=False):
    slug = slugify(x["title"])
    name = f"{x['id']}-{slug}.mp4"
    out = os.path.join(MEDIA, "films", name)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    poster_path = out[:-4] + ".jpg"
    if os.path.exists(out) and not force:
        log(f"skip {name} (exists)")
        return
    src = os.path.join(SR, x["file"])
    dur = x["source_duration_s"]
    end = min(float(x["cut_seconds"]), dur)
    trimmed = end < dur - 0.05
    vertical = x["orientation"] == "vertical"
    W, H = (1080, 1920) if vertical else (1920, 1080)

    vf = [f"scale={W}:{H}:force_original_aspect_ratio=decrease:force_divisible_by=2",
          f"pad={W}:{H}:(ow-iw)/2:(oh-ih)/2:black",
          "setsar=1", "fps=30", "format=yuv420p"]
    if trimmed:
        vf.append(f"fade=t=out:st={end - END_FADE:.3f}:d={END_FADE}")
    af = ["aresample=48000", "aformat=sample_fmts=fltp:channel_layouts=stereo"]
    if trimmed:
        af.append(f"afade=t=out:st={end - END_FADE:.3f}:d={END_FADE}")

    crf = FILM_CRF_VERTICAL if vertical else FILM_CRF_LANDSCAPE
    tmp = out + ".tmp.mp4"
    cmd = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", src,
           "-vf", ",".join(vf), "-af", ",".join(af),
           "-t", f"{end:.3f}",
           "-c:v", "libx264", "-preset", "medium", "-crf", str(crf),
           "-maxrate", FILM_MAXRATE, "-bufsize", "5000k",
           "-pix_fmt", "yuv420p", "-profile:v", "high",
           "-c:a", "aac", "-b:a", "128k", "-ar", "48000", "-ac", "2",
           "-movflags", "+faststart", tmp]
    log(f"film {x['id']} {name}: {dur:.1f}s -> {end:.1f}s ({W}x{H})")
    secs = encode(cmd, out, tmp)
    poster(src, max(0.1, end * float(x.get("poster_t", 0.3))), poster_path, 720 if vertical else 1280)
    log(f"film {x['id']} done in {secs:.1f}s")


# ------------------------------------------------------------------ hero

def build_hero(force=False):
    out = os.path.join(MEDIA, "hero", "reel.mp4")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    if os.path.exists(out) and not force:
        log("skip hero (exists)")
        return
    shots = CAT["hero"]
    cmd = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y"]
    fc = []
    for i, s in enumerate(shots):
        root = RAW if s.get("root") == "raw" else SR
        cmd += ["-ss", f"{s['start_s']:.3f}", "-t", f"{s['length_s']:.3f}",
                "-i", os.path.join(root, s["file"])]
        if s["aspect"] == "43":
            vf = "scale=1920:1440:force_original_aspect_ratio=increase,crop=1920:1080:0:180"
        else:
            vf = "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080"
        fc.append(f"[{i}:v]{vf},setpts=PTS-STARTPTS,fps={HERO_FPS},format=yuv420p,setsar=1[v{i}]")
        fc.append(f"[{i}:a]aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo,"
                  f"loudnorm=I=-15:TP=-1.5:LRA=11,aresample=48000,asetpts=PTS-STARTPTS[a{i}]")
    vprev = "v0"
    off = 0.0
    for i in range(1, len(shots)):
        off = off + shots[i - 1]["length_s"] - FADE
        fc.append(f"[{vprev}][v{i}]xfade=transition=fade:duration={FADE}:offset={off:.3f}[vx{i}]")
        vprev = f"vx{i}"
    aprev = "a0"
    for i in range(1, len(shots)):
        fc.append(f"[{aprev}][a{i}]acrossfade=d={FADE}:c1=tri:c2=tri[ax{i}]")
        aprev = f"ax{i}"
    total = sum(s["length_s"] for s in shots) - (len(shots) - 1) * FADE
    tmp = out + ".tmp.mp4"
    cmd += ["-filter_complex", ";".join(fc),
            "-map", f"[{vprev}]", "-map", f"[{aprev}]",
            "-c:v", "libx264", "-preset", "medium", "-crf", str(HERO_CRF),
            "-maxrate", HERO_MAXRATE, "-bufsize", "9000k",
            "-pix_fmt", "yuv420p", "-profile:v", "high", "-level", "4.1",
            "-c:a", "aac", "-b:a", "160k", "-ar", "48000", "-ac", "2",
            "-movflags", "+faststart", "-t", f"{total:.3f}", tmp]
    log(f"hero: {len(shots)} shots, {total:.1f}s -> encode")
    secs = encode(cmd, out, tmp)
    poster(out, float(CAT.get("hero_poster_t", 1.6)), os.path.join(MEDIA, "hero", "poster.jpg"), 1920)
    log(f"hero done in {secs:.1f}s")


# ------------------------------------------------------------------ bts

def build_bts(force=False):
    for x in CAT["bts"]:
        out = os.path.join(MEDIA, "bts", x["slug"] + ".mp4")
        os.makedirs(os.path.dirname(out), exist_ok=True)
        poster_path = out[:-4] + ".jpg"
        if os.path.exists(out) and not force:
            log(f"skip bts {x['slug']} (exists)")
            continue
        src = os.path.join(BTS, x["file"])
        vf = ("scale=720:1280:force_original_aspect_ratio=decrease:force_divisible_by=2,"
              "pad=720:1280:(ow-iw)/2:(oh-ih)/2:black,setsar=1,fps=30,format=yuv420p")
        tmp = out + ".tmp.mp4"
        cmd = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", src,
               "-vf", vf, "-an",
               "-c:v", "libx264", "-preset", "medium", "-crf", str(BTS_CRF),
               "-maxrate", BTS_MAXRATE, "-bufsize", "3600k",
               "-pix_fmt", "yuv420p", "-profile:v", "high",
               "-movflags", "+faststart", tmp]
        log(f"bts {x['slug']}: {x['file']}")
        secs = encode(cmd, out, tmp)
        # poster time is a share of the clip; use source duration via ffprobe
        d = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries",
                                           "format=duration", "-of", "csv=p=0", src], text=True).strip())
        poster(src, max(0.1, d * float(x.get("poster_t", 0.4))), poster_path, 720)
        log(f"bts {x['slug']} done in {secs:.1f}s")


# ------------------------------------------------------------------ data

def ts(v):
    return json.dumps(v, ensure_ascii=False)


def write_data():
    films = sorted(CAT["films"], key=lambda x: int(x["id"]))
    out = []
    out.append("// Generated from work/new/catalogue.json by work/new/cut_all.py. Unknown facts are \"TBD\".")
    out.append("// Year = file date year unless the resume gives the year.")
    out.append("""export type Category =
  | "brand-commercial"
  | "cultural-festival"
  | "wedding"
  | "documentary-event"
  | "portrait-fashion"
  | "talks";

export type Film = {
  id: string;
  slug: string;
  title: string;
  role: string;
  client: string;
  year: string;
  category: Category;
  orientation: "vertical" | "landscape";
  poster: string;
  video: string;
  durationS: number;
};

export const categoryLabels: Record<Category, string> = {
  "brand-commercial": "Brand & Commercial",
  "cultural-festival": "Festivals & Culture",
  wedding: "Wedding",
  "documentary-event": "Documentary & Events",
  "portrait-fashion": "Fashion & Portrait",
  talks: "Talks & Podcasts",
};

export const categoryOrder: Category[] = [
  "brand-commercial",
  "documentary-event",
  "portrait-fashion",
  "cultural-festival",
  "wedding",
  "talks",
];

export const films: Film[] = [""")
    for x in films:
        slug = slugify(x["title"])
        dur = min(float(x["cut_seconds"]), float(x["source_duration_s"]))
        out.append(
            "  { " + ", ".join([
                f"id: {ts(x['id'])}",
                f"slug: {ts(slug)}",
                f"title: {ts(x['title'])}",
                f"role: {ts(x['role'])}",
                f"client: {ts(x['client'])}",
                f"year: {ts(x['year'])}",
                f"category: {ts(x['category'])}",
                f"orientation: {ts(x['orientation'])}",
                f"poster: {ts('/media/films/' + x['id'] + '-' + slug + '.jpg')}",
                f"video: {ts('/media/films/' + x['id'] + '-' + slug + '.mp4')}",
                f"durationS: {round(dur, 1)}",
            ]) + " },"
        )
    out.append("];")
    out.append("")
    out.append("export type BtsClip = {")
    out.append("  slug: string;")
    out.append("  tag: string;")
    out.append("  caption: string;")
    out.append("  video: string;")
    out.append("  poster: string;")
    out.append("};")
    out.append("")
    out.append("export const btsClips: BtsClip[] = [")
    for x in CAT["bts"]:
        out.append("  { " + ", ".join([
            f"slug: {ts(x['slug'])}",
            f"tag: {ts(x['tag'])}",
            f"caption: {ts(x['caption'])}",
            f"video: {ts('/media/bts/' + x['slug'] + '.mp4')}",
            f"poster: {ts('/media/bts/' + x['slug'] + '.jpg')}",
        ]) + " },")
    out.append("];")
    out.append("")
    path = os.path.join(ROOT, "site", "src", "data", "portfolio.ts")
    open(path, "w").write("\n".join(out))
    log(f"wrote {path}: {len(films)} films, {len(CAT['bts'])} bts clips")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("target", choices=["films", "hero", "bts", "data", "all"])
    ap.add_argument("--force", action="store_true")
    a = ap.parse_args()
    try:
        if a.target in ("films", "all"):
            for x in CAT["films"]:
                build_film(x, a.force)
        if a.target in ("hero", "all"):
            build_hero(a.force)
        if a.target in ("bts", "all"):
            build_bts(a.force)
        if a.target in ("data", "all"):
            write_data()
    except Exception as e:
        log(f"ERROR: {e}")
        sys.exit(1)
    log("done: " + a.target)


if __name__ == "__main__":
    main()
