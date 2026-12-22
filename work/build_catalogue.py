#!/usr/bin/env python3
"""Build the portfolio catalogue (read-only over raw_footage).

Facts come only from: the file name, file metadata, and what is visible on screen.
Anything not proven is "TBD".
"""
import json, re, os

probe = {x["file"]: x for x in json.load(open("work/inventory/probe.json"))}

# file -> (title, role, client, category, tier, cut_seconds, note)
# tier: 1 hero reel source, 2 selected film, 3 archive only
O = {
 "ARFF Day 2 Reel .mp4": ("ARFF Day 2 Reel", "TBD", "Arewa International Film Festival", "cultural-festival", 2, None, "On-screen ARFF logo"),
 "AT love story 2.mp4": ("AT Love Story 2", "TBD", "TBD", "wedding", 3, None, "Stored sideways; superseded by corrected version"),
 "AT love story corected .mp4": ("AT Love Story", "TBD", "TBD", "wedding", 2, None, ""),
 "Arewa Filmfest Appreciation.mp4": ("Arewa Filmfest Appreciation", "TBD", "Arewa International Film Festival", "cultural-festival", 3, None, "Vertical talking head"),
 "BRISTOL 10TH Anniversary.mp4": ("Bristol 10th Anniversary", "TBD", "Bristol Palace", "documentary-event", 3, None, ""),
 "COderina Day 1.mp4": ("COderina Day 1", "TBD", "TBD", "documentary-event", 3, None, "Conference; Dow / AGE booths visible"),
 "Chuz on top 2nd reel .mp4": ("Chuz on Top", "TBD", "TBD", "music", 2, 40, "Vertical artist reel"),
 "DAy 2 highlight .mp4": ("Day 2 Highlight", "TBD", "TBD", "documentary-event", 3, None, "School award day (seen on screen)"),
 "DJI_0412.mp4": ("Kano From Above", "TBD", "TBD", "documentary-event", 1, 6, "Aerial city + Kano gate"),
 "DMY FRANCE .mp4": ("DMY France", "TBD", "DMY Luxe", "brand-commercial", 2, None, "Also hero source"),
 "DMY HAnd SHake .mp4": ("DMY Handshake", "TBD", "DMY Luxe", "brand-commercial", 3, None, "Vertical"),
 "DMY LAUNCH DATE.mp4": ("DMY Launch Date", "TBD", "DMY Luxe", "brand-commercial", 3, None, "Save the date film"),
 "DMy Luxe GDWN .mp4": ("DMY Luxe GDWN", "TBD", "DMY Luxe", "portrait-fashion", 3, None, "Vertical"),
 "DMy Sweatshirt  1.mp4": ("DMY Sweatshirt 1", "TBD", "DMY Luxe", "portrait-fashion", 3, None, "Vertical"),
 "DMy sweatshirt group .mp4": ("DMY Sweatshirt Group", "TBD", "DMY Luxe", "portrait-fashion", 3, None, "Vertical"),
 "Dmy Argetina video .mp4": ("DMY Argentina", "TBD", "DMY Luxe", "brand-commercial", 2, 40, "Also hero source"),
 "Dmy Rotate GDWN .mp4": ("DMY Rotate GDWN", "TBD", "DMY Luxe", "portrait-fashion", 3, None, "Vertical"),
 "Dmy Sweat Shirt (E Drips) 1.mp4": ("DMY Sweatshirt: E Drips", "TBD", "DMY Luxe", "portrait-fashion", 3, None, "Vertical; title spelling kept from file"),
 "Dmy Sweatshirt ( Nana ) .mp4": ("DMY Sweatshirt: Nana", "TBD", "DMY Luxe", "portrait-fashion", 3, None, "Vertical"),
 "Dmy Sweatshirt ( Transition).mp4": ("DMY Sweatshirt: Transition", "TBD", "DMY Luxe", "portrait-fashion", 2, None, "Vertical"),
 "Dmy Sweatshirt (Adeleke ).mp4": ("DMY Sweatshirt: Adeleke", "TBD", "DMY Luxe", "portrait-fashion", 3, None, "Vertical"),
 "Dmy Sweatshirt (Adeleke )2.mp4": ("DMY Sweatshirt: Adeleke 2", "TBD", "DMY Luxe", "portrait-fashion", 3, None, "Vertical"),
 "Dmy Weekly Routine .mp4": ("DMY Weekly Routine", "TBD", "DMY Luxe", "portrait-fashion", 3, None, "Vertical"),
 "Dmy sweatshirt ( hauwa )1.mp4": ("DMY Sweatshirt: Hauwa", "TBD", "DMY Luxe", "portrait-fashion", 3, None, "Vertical"),
 "Dmy sweatshirt ( saxy ).mp4": ("DMY Sweatshirt: Saxy", "TBD", "DMY Luxe", "portrait-fashion", 3, None, "Vertical"),
 "Dmy tanktop .mp4": ("DMY Tanktop", "TBD", "DMY Luxe", "portrait-fashion", 3, None, "Vertical"),
 "EL quest children day adjusted .mp4": ("EL Quest Children's Day", "TBD", "TBD", "documentary-event", 2, 45, "Black-and-white film"),
 "Favor Proposal video.mp4": ("Favor Proposal", "TBD", "TBD", "wedding", 3, None, "Vertical 4K"),
 "Gifting .mp4": ("Gifting", "TBD", "TBD", "portrait-fashion", 3, None, "Vertical"),
 "IMG_2562.mp4": ("Relationships Today", "TBD", "TBD", "documentary-event", 3, None, "Podcast clip; letterboxed"),
 "KAM Airport welcome-.mp4": ("KAM Airport Welcome", "TBD", "TBD", "wedding", 3, None, "Vertical"),
 "Kaduna Wedding .mp4": ("Kaduna Wedding", "TBD", "TBD", "wedding", 2, 40, "Also hero source"),
 "Kalangu night .mp4": ("Kalangu Night", "TBD", "Arewa International Film Festival", "cultural-festival", 2, 40, "On-screen ARFF logo"),
 "MO .mp4": ("MO", "TBD", "TBD", "other", 3, None, "Green screen; 4:3"),
 "Mc Anthony Tex X .mp4": ("Mc Anthony Tex X", "TBD", "TBD", "other", 3, None, "Vertical theatre piece"),
 "Mr Blue Wedding highlight .mp4": ("Mr Blue Wedding", "TBD", "TBD", "wedding", 2, 45, "Also hero source"),
 "New wema bank .mp4": ("Wema Bank (New)", "TBD", "Wema Bank", "documentary-event", 3, None, "On-screen Wema Bank branding"),
 "Nike talking head video-.mp4": ("Nike Talking Head", "TBD", "Nike", "brand-commercial", 3, None, "Talking head interview"),
 "Nne Living .mp4": ("Nne Living", "TBD", "TBD", "documentary-event", 2, 45, "Also hero source"),
 "Rooted and built .mp4": ("Rooted and Built", "TBD", "TBD", "documentary-event", 3, None, "Vertical"),
 "SECONG GUEST TRAILER -.mp4": ("Second Guest Trailer", "TBD", "TBD", "documentary-event", 3, None, "Podcast trailer; letterboxed"),
 "SHafy Video 1 adjust.mp4": ("Shafy", "TBD", "Shafy", "portrait-fashion", 2, 35, "Vertical 4K"),
 "Sequence 01.mp4": ("Sequence 01", "TBD", "TBD", "documentary-event", 3, None, "Large gathering"),
 "Shafy Job 3.mp4": ("Shafy Job 3", "TBD", "Shafy", "portrait-fashion", 3, None, "Vertical 4K"),
 "The Hadassah .mp4": ("The Hadassah", "TBD", "Hadassah", "portrait-fashion", 2, 40, "Vertical"),
 "airte main jb.mp4": ("Airtel", "TBD", "Airtel", "brand-commercial", 2, 40, "On-screen Airtel branding"),
 "another mbk.mp4": ("MBK", "TBD", "MBK", "brand-commercial", 3, None, "Football pitch film"),
 "arewa film fest day 2 highlight -.mp4": ("Arewa Film Fest Day 2 Highlight", "TBD", "Arewa International Film Festival", "cultural-festival", 3, None, "Vertical file stored sideways"),
 "carlos medics .mp4": ("Carlos Medics", "TBD", "Carlos Pharmaceuticals", "brand-commercial", 2, None, "On-screen Carlos branding"),
 "cool jallabiya .mp4": ("Cool Jallabiya", "TBD", "Cool Jallabiya", "portrait-fashion", 3, None, "Vertical; on-screen logo"),
 "cool jallabiya 1.mp4": ("Cool Jallabiya 1", "TBD", "Cool Jallabiya", "portrait-fashion", 3, None, "Vertical; on-screen logo"),
 "cool jallabiya zoo 1.mp4": ("Cool Jallabiya: Zoo", "TBD", "Cool Jallabiya", "portrait-fashion", 2, 34, "Vertical; on-screen logo"),
 "dmy model shoot .mp4": ("DMY Model Shoot", "TBD", "DMY Luxe", "portrait-fashion", 3, None, "Vertical"),
 "dmy runway video .mp4": ("DMY Runway", "TBD", "DMY Luxe", "portrait-fashion", 3, None, "Vertical"),
 "dmy sweat shirt .mp4": ("DMY Sweatshirt", "TBD", "DMY Luxe", "portrait-fashion", 3, None, "Vertical"),
 "dmy sweat shirt 1.mp4": ("DMY Sweatshirt 1 (Alt)", "TBD", "DMY Luxe", "portrait-fashion", 3, None, "Vertical"),
 "dmy sweeatshirt 2.mp4": ("DMY Sweatshirt 2", "TBD", "DMY Luxe", "portrait-fashion", 3, None, "Vertical"),
 "dmy tank top.mp4": ("DMY Tank Top", "TBD", "DMY Luxe", "portrait-fashion", 3, None, "Vertical"),
 "dmy throw cloth.mp4": ("DMY Throw Cloth", "TBD", "DMY Luxe", "portrait-fashion", 3, None, "Vertical"),
 "drone boy .mp4": ("Drone Boy", "TBD", "TBD", "documentary-event", 3, None, ""),
 "filmfest dAY 1 HIGHLIGHT.mp4": ("Arewa Film Festival: Day 1 Highlight", "TBD", "Arewa International Film Festival", "cultural-festival", 2, 45, "On-screen ARFF logo; also hero source"),
 "flying guy.mp4": ("Flying Guy", "TBD", "TBD", "documentary-event", 3, None, "Aerial; 2688x1512"),
 "gyb drone boy .mp4": ("GYB Drone Boy", "TBD", "TBD", "documentary-event", 3, None, "Aerial; 8.8s"),
 "interview .mp4": ("Interview", "TBD", "TBD", "wedding", 3, None, "Vertical couple interview"),
 "kano apostolic meeting corrected.mp4": ("Kano Apostolic Meeting", "TBD", "TBD", "documentary-event", 3, None, ""),
 "light nation highlight .mp4": ("Light Nation Highlight", "TBD", "TBD", "documentary-event", 2, 45, "Also hero source"),
 "lonerzone .mp4": ("Lonerzone", "TBD", "TBD", "music", 3, None, "Vertical night piece"),
 "ope highlight.mp4": ("Ope Highlight", "TBD", "TBD", "documentary-event", 3, None, ""),
 "recap-.mp4": ("2025 Recap", "TBD", "TBD", "documentary-event", 3, None, "On-screen '2025 comes to an end'"),
 "wema bank commissioning.mp4": ("Wema Bank Commissioning", "TBD", "Wema Bank", "documentary-event", 2, 45, "On-screen Wema Bank branding; also hero source"),
}

# Hero reel shot list: (file, start_s, length_s)
# In-points checked against frames (work/hero_frames/).
HERO = [
 ("DJI_0412.mp4", 0.0, 6.0),
 ("DMY FRANCE .mp4", 12.0, 4.0),
 ("Kaduna Wedding .mp4", 22.0, 4.0),
 ("Dmy Argetina video .mp4", 6.0, 5.0),
 ("Nne Living .mp4", 97.0, 5.0),
 ("filmfest dAY 1 HIGHLIGHT.mp4", 57.0, 5.0),
 ("Mr Blue Wedding highlight .mp4", 40.0, 4.0),
 ("light nation highlight .mp4", 89.0, 5.0),
 ("EL quest children day adjusted .mp4", 90.0, 4.0),
 ("DMY FRANCE .mp4", 28.0, 4.0),
 ("Kalangu night .mp4", 15.0, 4.0),
 ("wema bank commissioning.mp4", 8.0, 4.0),
 ("AT love story corected .mp4", 8.0, 4.0),
 ("drone boy .mp4", 1.0, 4.0),
 ("filmfest dAY 1 HIGHLIGHT.mp4", 108.0, 5.0),
 ("Nne Living .mp4", 74.0, 4.0),
 ("DJI_0412.mp4", 26.0, 6.0),
]

items = []
missing = set(probe) - set(O)
if missing:
    raise SystemExit("No override for: " + ", ".join(missing))
order = list(probe)
for i, f in enumerate(order):
    x = probe[f]
    title, role, client, cat, tier, cut, note = O[f]
    m = re.search(r"(\d{4})-\d{2}-\d{2}", x.get("creation_time") or "")
    items.append({
        "id": f"{i+1:02d}",
        "file": f,
        "title": title,
        "role": role,
        "client": client,
        "category": cat,
        "tier": tier,
        "cut_seconds": cut,
        "year": m.group(1) if m else "TBD",
        "source_year": m.group(1) if m else "TBD",
        "file_date": (x.get("creation_time") or "TBD")[:10],
        "duration_s": x["duration_s"],
        "size_mb": x["size_mb"],
        "width": x["width"], "height": x["height"],
        "fps": x["fps"],
        "orientation": "vertical" if (x["height"] or 0) > (x["width"] or 0) else "landscape",
        "note": note,
    })

hero = [{"file": f, "start_s": s, "length_s": l} for f, s, l in HERO]
cat = {"items": items, "hero": hero, "hero_total_s": sum(l for _, _, l in HERO)}
os.makedirs("work", exist_ok=True)
json.dump(cat, open("work/catalogue.json", "w"), indent=1)
t2 = [x for x in items if x["tier"] == 2]
t1 = [x for x in items if x["tier"] == 1]
print("total", len(items), "tier1", [x["id"] for x in t1], "tier2", len(t2), "tier3", len([x for x in items if x["tier"] == 3]), "hero_s", cat["hero_total_s"])
for x in t2:
    print(" ", x["id"], x["category"], "|", x["title"], "|", x["duration_s"], "->", x["cut_seconds"] or x["duration_s"])

# Sheet for the client: same facts, one row per clip.
import csv
with open("work/cuts_plan.csv", "w", newline="") as fh:
    w = csv.writer(fh)
    w.writerow(["id", "tier", "category", "title", "role", "client", "year", "source_file", "source_duration_s", "planned_cut_s", "source_wxh", "orientation", "file_date", "note"])
    for x in sorted(items, key=lambda it: int(it["id"])):
        w.writerow([x["id"], x["tier"], x["category"], x["title"], x["role"], x["client"], x["year"], x["file"], x["duration_s"], x["cut_seconds"] or x["duration_s"], f"{x['width']}x{x['height']}", x["orientation"], x["file_date"], x["note"]])
