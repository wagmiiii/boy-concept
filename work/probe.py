import json, subprocess, os, sys
raw = "raw_footage"
out = []
for name in sorted(os.listdir(raw)):
    p = os.path.join(raw, name)
    if not os.path.isfile(p): continue
    r = subprocess.run(["ffprobe","-v","error","-print_format","json","-show_format","-show_streams",p],capture_output=True,text=True)
    d = json.loads(r.stdout or "{}")
    v = next((s for s in d.get("streams",[]) if s.get("codec_type")=="video"), {})
    a = next((s for s in d.get("streams",[]) if s.get("codec_type")=="audio"), None)
    fmt = d.get("format",{})
    out.append({
        "file": name,
        "size_mb": round(os.path.getsize(p)/1048576,1),
        "duration_s": round(float(fmt.get("duration",0) or 0),1),
        "width": v.get("width"), "height": v.get("height"),
        "fps": v.get("r_frame_rate"),
        "vcodec": v.get("codec_name"),
        "acodec": a.get("codec_name") if a else None,
        "has_audio": bool(a),
        "bitrate_kbps": round(float(fmt.get("bit_rate",0) or 0)/1000),
        "creation_time": fmt.get("tags",{}).get("creation_time"),
        "title_tag": fmt.get("tags",{}).get("title"),
        "comment": fmt.get("tags",{}).get("comment"),
        "encoder": fmt.get("tags",{}).get("encoder"),
    })
json.dump(out, open("work/inventory/probe.json","w"), indent=1)
print(len(out))
