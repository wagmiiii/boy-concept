#!/usr/bin/env python3
"""Make the behind-the-scenes photos for site/public/media/bts/.

Sources (read only):
- work/bts/heic_full.jpg  (full-size decode of bts.heic, 3024x4032)
- bts_2.mov               (7.3 s vertical 1080x1920 clip)
"""
import os
import subprocess
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "site", "public", "media", "bts")
os.makedirs(OUT, exist_ok=True)

# 1) Studio interview set (from bts.heic)
im = Image.open(os.path.join(ROOT, "work", "bts", "heic_full.jpg")).convert("RGB")
w, h = im.size
nw = 1400
im.resize((nw, round(h * nw / w)), Image.LANCZOS).save(
    os.path.join(OUT, "studio-set.jpg"), quality=82, optimize=True, progressive=True
)
print("studio-set.jpg", im.size, "->", (nw, round(h * nw / w)))

# 2) Field shoot stills (from bts_2.mov)
STILLS = [("field-01.jpg", 0.5), ("field-02.jpg", 3.5), ("field-03.jpg", 5.0), ("field-04.jpg", 6.5)]
for name, t in STILLS:
    tmp = os.path.join(ROOT, "work", "bts", "_tmp.png")
    subprocess.run([
        "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
        "-ss", str(t), "-i", os.path.join(ROOT, "bts_2.mov"),
        "-frames:v", "1", "-vf", "scale=720:1280", tmp,
    ], check=True)
    Image.open(tmp).convert("RGB").save(
        os.path.join(OUT, name), quality=82, optimize=True, progressive=True
    )
    os.remove(tmp)
    print(name, f"t={t}s")

for f in sorted(os.listdir(OUT)):
    p = os.path.join(OUT, f)
    im = Image.open(p)
    print(f, im.size, round(os.path.getsize(p) / 1024), "KB")
