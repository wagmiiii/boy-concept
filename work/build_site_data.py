#!/usr/bin/env python3
"""Write site/src/data/portfolio.ts from work/catalogue.json.

Years are the year of the file date (draft, from file metadata).
Unknown facts stay "TBD".
"""
import json, re

cat = json.load(open("work/catalogue.json"))


def slugify(title: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", title.lower()).strip("-")


def cut_len(x):
    c = x.get("cut_seconds")
    return c if c and c < x["duration_s"] else x["duration_s"]


def ts(v):
    """JSON value -> TypeScript literal."""
    return json.dumps(v, ensure_ascii=False)


films = sorted((x for x in cat["items"] if x["tier"] == 2), key=lambda x: int(x["id"]))
arch = sorted((x for x in cat["items"] if x["tier"] == 3), key=lambda x: x["title"].lower())

out = []
out.append("// Generated from work/catalogue.json by work/build_site_data.py. Unknown facts are \"TBD\".")
out.append("// Year = year of the source file date (draft).")
out.append("""export type Category =
  | "brand-commercial"
  | "cultural-festival"
  | "wedding"
  | "documentary-event"
  | "portrait-fashion"
  | "music"
  | "other";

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

export type ArchiveItem = {
  id: string;
  title: string;
  role: string;
  client: string;
  year: string;
  category: Category;
  sourceFile: string;
  durationS: number;
};

export const categoryLabels: Record<Category, string> = {
  "brand-commercial": "Brand & Commercial",
  "cultural-festival": "Cultural & Festival",
  wedding: "Wedding",
  "documentary-event": "Documentary & Event",
  "portrait-fashion": "Portrait & Fashion",
  music: "Music",
  other: "Other",
};

export const categoryOrder: Category[] = [
  "brand-commercial",
  "cultural-festival",
  "wedding",
  "documentary-event",
  "portrait-fashion",
  "music",
  "other",
];
""")
out.append("export const films: Film[] = [")
for x in films:
    s = slugify(x["title"])
    d = cut_len(x)
    d = int(d) if float(d).is_integer() else round(d, 1)
    out.append(
        f'  {{ id: {ts(x["id"])}, slug: {ts(s)}, title: {ts(x["title"])}, role: {ts(x["role"])}, client: {ts(x["client"])}, year: {ts(x["year"])}, category: {ts(x["category"])}, orientation: {ts(x["orientation"])}, poster: {ts(f"/media/films/{x['id']}-{s}.jpg")}, video: {ts(f"/media/films/{x['id']}-{s}.mp4")}, durationS: {d} }},'
    )
out.append("];")
out.append("")
out.append("export const archive: ArchiveItem[] = [")
for x in arch:
    d = x["duration_s"]
    d = int(d) if float(d).is_integer() else round(d, 1)
    out.append(
        f'  {{ id: {ts(x["id"])}, title: {ts(x["title"])}, role: {ts(x["role"])}, client: {ts(x["client"])}, year: {ts(x["year"])}, category: {ts(x["category"])}, sourceFile: {ts(x["file"])}, durationS: {d} }},'
    )
out.append("];")
out.append("")

open("site/src/data/portfolio.ts", "w").write("\n".join(out))
print("wrote site/src/data/portfolio.ts:", len(films), "films,", len(arch), "archive")
