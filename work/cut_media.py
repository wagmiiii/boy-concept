#!/usr/bin/env python3
"""Cut web copies of the hero reel and the 19 selected films.

- Reads raw_footage/ only. Never edits, moves or renames a source file.
- Writes only to site/public/media/hero/reel.mp4 and site/public/media/films/<id>-<slug>.mp4.
- Keeps the source sound.
- Each file is written to a temp name, then moved into place (a stop never leaves a half file
  with the final name). Existing outputs are skipped unless --force.

Usage:
  python3 work/cut_media.py hero
  python3 work/cut_media.py films [--id 01 --id 03 ...] [--force]
  python3 work/cut_media.py all
"""
import argparse
import json
import os
import re
import subprocess
import sys
import time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = os.path.join(ROOT, "raw_footage")
MEDIA = os.path.join(ROOT, "site", "public", "media")
CAT = json.load(open(os.path.join(ROOT, "work", "catalogue.json")))
LOG = os.path.join(ROOT, "work", "cut_log.txt")
REPORT = os.path.join(ROOT, "work", "cut_report.json")

FADE = 0.25          # hero crossfade, seconds
HERO_FPS = 30
HERO_CRF = 24
HERO_MAXRATE = "4500k"
FILM_CRF_LANDSCAPE = 24
FILM_CRF_VERTICAL = 25
FILM_MAXRATE = "2500k"
END_FADE = 0.6       # fade-out for trimmed films, seconds


def log(msg):
    line = f"[{time.strftime('%H:%M:%S')}] {msg}"
    print(line, flush=True)
    with open(LOG, "a") as fh:
        fh.write(line + "\n")


def slugify(title):
    return re.sub(r"[^a-z0-9]+", "-", title.lower()).strip("-")


def cut_len(x):
    c = x.get("cut_seconds")
    return c if c and c < x["duration_s"] else x["duration_s"]


def ffprobe(path):
    out = subprocess.check_output([
        "ffprobe", "-v", "error", "-print_format", "json",
        "-show_format", "-show_streams", path,
    ])
    d = json.loads(out)
    info = {"duration_s": round(float(d["format"]["duration"]), 2),
            "size_mb": round(int(d["format"]["size"]) / 1e6, 1)}
    for s in d["streams"]:
        if s["codec_type"] == "video":
            info["video"] = f"{s['codec_name']} {s['width']}x{s['height']} {s.get('r_frame_rate')}"
        elif s["codec_type"] == "audio":
            info["audio"] = f"{s['codec_name']} {s.get('channels')}ch {s.get('sample_rate')}Hz"
    return info


def load_report():
    if os.path.exists(REPORT):
        return json.load(open(REPORT))
    return {}


def save_report(r):
    json.dump(r, open(REPORT, "w"), indent=1)


def add_report(key, info, target, seconds):
    r = load_report()
    r[key] = {"out": target, **info, "encode_s": round(seconds, 1)}
    save_report(r)


def encode(cmd, out, tmp):
    t0 = time.time()
    p = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
    if p.returncode != 0:
        tail = "\n".join(p.stdout.strip().splitlines()[-15:])
        raise RuntimeError(f"ffmpeg failed for {out}:\n{tail}")
    os.replace(tmp, out)
    return time.time() - t0


# ---------------------------------------------------------------- hero reel

def build_hero(force=False):
    out = os.path.join(MEDIA, "hero", "reel.mp4")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    if os.path.exists(out) and not force:
        log(f"skip hero (exists): {out}")
        return ffprobe(out)

    shots = CAT["hero"]
    cmd = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y"]
    fc = []
    for i, s in enumerate(shots):
        cmd += ["-ss", f"{s['start_s']:.3f}", "-t", f"{s['length_s']:.3f}",
                "-i", os.path.join(RAW, s["file"])]
        # 16:9 frame: fill then crop. 4:3 sources are scaled to 1920x1440 and
        # cropped with the heads kept at y=180 (checked in work/hero_frames/at_crop.jpg).
        if s["file"].startswith("AT love story"):
            vf = "scale=1920:1440:force_original_aspect_ratio=increase,crop=1920:1080:0:180"
        else:
            vf = "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080"
        fc.append(
            f"[{i}:v]{vf},setpts=PTS-STARTPTS,fps={HERO_FPS},format=yuv420p,setsar=1[v{i}]"
        )
        fc.append(
            f"[{i}:a]aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo,"
            f"loudnorm=I=-15:TP=-1.5:LRA=11,aresample=48000,asetpts=PTS-STARTPTS[a{i}]"
        )

    # video chain: xfade
    vprev = "v0"
    off = 0.0
    for i in range(1, len(shots)):
        off = off + shots[i - 1]["length_s"] - FADE
        fc.append(f"[{vprev}][v{i}]xfade=transition=fade:duration={FADE}:offset={off:.3f}[vx{i}]")
        vprev = f"vx{i}"
    # audio chain: acrossfade
    aprev = "a0"
    for i in range(1, len(shots)):
        fc.append(f"[{aprev}][a{i}]acrossfade=d={FADE}:c1=tri:c2=tri[ax{i}]")
        aprev = f"ax{i}"

    tmp = out + ".tmp.mp4"
    cmd = cmd + [
        "-filter_complex", ";".join(fc),
        "-map", f"[{vprev}]", "-map", f"[{aprev}]",
        "-c:v", "libx264", "-preset", "medium", "-crf", str(HERO_CRF),
        "-maxrate", HERO_MAXRATE, "-bufsize", "9000k",
        "-pix_fmt", "yuv420p", "-profile:v", "high", "-level", "4.1",
        "-c:a", "aac", "-b:a", "160k", "-ar", "48000", "-ac", "2",
        "-movflags", "+faststart", "-t", f"{CAT['hero_total_s']:.3f}",
        tmp,
    ]
    log(f"hero: {len(shots)} shots, {CAT['hero_total_s']}s raw -> encode")
    secs = encode(cmd, out, tmp)
    info = ffprobe(out)
    add_report("hero", info, "/media/hero/reel.mp4", secs)
    log(f"hero done in {secs:.1f}s: {info}")
    return info


# ---------------------------------------------------------------- films

def build_film(x, force=False):
    slug = slugify(x["title"])
    name = f"{x['id']}-{slug}.mp4"
    out = os.path.join(MEDIA, "films", name)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    if os.path.exists(out) and not force:
        log(f"skip {name} (exists)")
        return ffprobe(out)

    src = os.path.join(RAW, x["file"])
    dur = x["duration_s"]
    end = cut_len(x)
    trimmed = end < dur - 0.05
    vertical = x["orientation"] == "vertical"
    fps_num, fps_den = [float(v) for v in str(x["fps"]).split("/")] if "/" in str(x["fps"]) else (float(x["fps"]), 1.0)
    fps = fps_num / fps_den if fps_den else 30.0

    if vertical:
        W, H = 1080, 1920
    elif abs(x["width"] / x["height"] - 16 / 9) < 0.05:
        W, H = 1920, 1080
    else:
        W, H = x["width"], x["height"]          # e.g. 4:3 keeps its own frame

    vf = [f"scale={W}:{H}:force_original_aspect_ratio=decrease:force_divisible_by=2",
          f"pad={W}:{H}:(ow-iw)/2:(oh-ih)/2:black",
          "setsar=1", "format=yuv420p"]
    if fps > 31:
        vf.append("fps=30")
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
    log(f"film {x['id']} {name}: {dur}s -> {end:.1f}s ({W}x{H}, {'vertical' if vertical else 'landscape'})")
    secs = encode(cmd, out, tmp)
    info = ffprobe(out)
    add_report(f"film-{x['id']}", info, f"/media/films/{name}", secs)
    log(f"film {x['id']} done in {secs:.1f}s: {info}")
    return info


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("target", choices=["hero", "films", "all"])
    ap.add_argument("--id", action="append", default=[])
    ap.add_argument("--force", action="store_true")
    a = ap.parse_args()
    os.makedirs(MEDIA, exist_ok=True)
    try:
        if a.target in ("hero", "all"):
            build_hero(a.force)
        if a.target in ("films", "all"):
            films = sorted((x for x in CAT["items"] if x["tier"] == 2), key=lambda x: int(x["id"]))
            if a.id:
                want = {f"{int(i):02d}" if i.isdigit() else i for i in a.id}
                films = [x for x in films if x["id"] in want]
            for x in films:
                build_film(x, a.force)
    except Exception as e:
        log(f"ERROR: {e}")
        sys.exit(1)
    log("done: " + a.target)


if __name__ == "__main__":
    main()
