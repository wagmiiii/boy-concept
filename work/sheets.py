import json, subprocess, os, sys
from PIL import Image, ImageDraw
probe = json.load(open("work/inventory/probe.json"))
os.makedirs("work/thumbs/frames", exist_ok=True)
os.makedirs("work/sheets", exist_ok=True)
TW, TH = 360, 240
def grab(path, t, out):
    subprocess.run(["ffmpeg","-y","-v","error","-ss",f"{t:.2f}","-i",path,"-frames:v","1","-vf",f"scale={TW}:{TH}:force_original_aspect_ratio=decrease,pad={TW}:{TH}:(ow-iw)/2:(oh-ih)/2:black",out],capture_output=True)
items=[]
for i,x in enumerate(probe):
    slug=f"{i:02d}"
    if os.path.exists(f"work/thumbs/{slug}.jpg"):
        items.append(slug); continue
    d=x["duration_s"]
    times=[d*f for f in (0.06,0.33,0.63,0.9)]
    frames=[]
    for j,t in enumerate(times):
        fp=f"work/thumbs/frames/{slug}_{j}.jpg"
        grab(os.path.join("raw_footage",x["file"]), t, fp)
        if os.path.exists(fp): frames.append(fp)
    if not frames:
        print("FAIL",x["file"]); continue
    sheet=Image.new("RGB",(TW*2, TH*2),(0,0,0))
    for j,fp in enumerate(frames[:4]):
        sheet.paste(Image.open(fp).convert("RGB"),((j%2)*TW,(j//2)*TH))
    sheet.save(f"work/thumbs/{slug}.jpg",quality=80)
    items.append(slug)
# make sheets of 6 videos: 3 cols x 2 rows of video-sheets, each scaled to 320x? 
GS_W, GS_H = 300, 200  # per frame tile in group sheet
PER=6
for g in range(0,len(items),PER):
    chunk=items[g:g+PER]
    W=GS_W*4; H=(GS_H*2+22)*((len(chunk)+1)//2)
    canvas=Image.new("RGB",(W,H),(20,20,24))
    dr=ImageDraw.Draw(canvas)
    for k,slug in enumerate(chunk):
        x0=(k%2)*(GS_W*2); y0=(k//2)*(GS_H*2+22)
        idx=int(slug); x=probe[idx]
        label=f"#{slug} {x['file'][:34]} | {x['duration_s']}s | {x['width']}x{x['height']}"
        dr.text((x0+4,y0+4),label,fill=(255,255,255))
        im=Image.open(f"work/thumbs/{slug}.jpg").resize((GS_W*2,GS_H*2))
        canvas.paste(im,(x0,y0+22))
    canvas.save(f"work/sheets/group_{g//PER+1:02d}.jpg",quality=82)
print("done", len(items))
