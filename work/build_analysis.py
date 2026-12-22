#!/usr/bin/env python3
"""Write analysis/inventory.csv and analysis/manifest.csv from work/ files (read-only over raw_footage).

Facts come only from existing project data: probe.json, catalogue.json, cut_report.json.
Unknown values stay "TBD".
"""
import csv, json, os, re

probe = json.load(open("work/inventory/probe.json"))
cat = json.load(open("work/catalogue.json"))["items"]
cuts = json.load(open("work/cut_report.json"))

os.makedirs("analysis", exist_ok=True)


def orientation(w, h):
    if w == h:
        return "square"
    return "landscape" if w > h else "vertical"


def slugify(title):
    return re.sub(r"[^a-z0-9]+", "-", title.lower()).strip("-")


# --- inventory.csv -----------------------------------------------------------
with open("analysis/inventory.csv", "w", newline="") as f:
    w = csv.writer(f)
    w.writerow(["file", "duration_s", "width", "height", "fps", "orientation", "size_mb", "has_audio", "video_codec"])
    for p in probe:
        w.writerow([
            p["file"], p["duration_s"], p["width"], p["height"], p["fps"],
            orientation(p["width"], p["height"]), p["size_mb"],
            "yes" if p["has_audio"] else "no", p["vcodec"],
        ])

# --- manifest.csv ------------------------------------------------------------
hero = cuts.get("hero", {})
with open("analysis/manifest.csv", "w", newline="") as f:
    w = csv.writer(f)
    w.writerow([
        "id", "title", "category", "role", "year", "tier", "orientation", "full_file", "loop_file",
        "poster_file", "duration", "source_file", "source_start", "source_end", "faces", "notes",
    ])
    if hero:
        w.writerow([
            "hero", "Hero reel", "hero-reel", "TBD", "2026", "1", "landscape",
            "/media/hero/reel.mp4", "", "/media/hero/poster.jpg",
            hero.get("duration_s", "TBD"), "17 clips (see work/plan.md)", 0, "TBD", "TBD",
            "17 shots; source sound kept",
        ])
    for x in sorted(cat, key=lambda i: int(i["id"])):
        tier = x["tier"]
        if tier == 2:
            slug = f'{x["id"]}-{slugify(x["title"])}'
            rep = cuts.get(f'film-{x["id"]}', {})
            dur = rep.get("duration_s", x.get("cut_seconds") or x["duration_s"])
            full = f"/media/films/{slug}.mp4"
            poster = f"/media/films/{slug}.jpg"
            end = dur
        else:
            dur = x["duration_s"]
            full = poster = ""
            end = ""
        w.writerow([
            x["id"], x["title"], x["category"], x["role"], x["year"], tier, x["orientation"],
            full, "", poster, dur, x["file"], 0 if tier == 2 else "", end, "TBD", x.get("note", ""),
        ])

print("wrote analysis/inventory.csv and analysis/manifest.csv")
