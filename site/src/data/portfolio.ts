// Generated from work/new/catalogue.json by work/new/cut_all.py. Unknown facts are "TBD".
// Year = file date year unless the resume gives the year.
export type Category =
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

export const films: Film[] = [
  { id: "01", slug: "at-love-story", title: "AT Love Story", role: "Creative Director, DOP & Editor", client: "TBD", year: "2026", category: "wedding", orientation: "landscape", poster: "/media/films/01-at-love-story.jpg", video: "/media/films/01-at-love-story.mp4", durationS: 38.1 },
  { id: "02", slug: "arewa-film-festival-day-1", title: "Arewa Film Festival: Day 1", role: "Creative Director, DOP & Editor", client: "Arewa Film Festival", year: "2026", category: "cultural-festival", orientation: "landscape", poster: "/media/films/02-arewa-film-festival-day-1.jpg", video: "/media/films/02-arewa-film-festival-day-1.mp4", durationS: 45.0 },
  { id: "04", slug: "hfm-annual-programme", title: "HFM Annual Programme", role: "Creative Director, DOP & Editor", client: "HFM Trading Company", year: "2025", category: "documentary-event", orientation: "landscape", poster: "/media/films/04-hfm-annual-programme.jpg", video: "/media/films/04-hfm-annual-programme.mp4", durationS: 45.0 },
  { id: "05", slug: "wema-bank-commissioning", title: "Wema Bank Commissioning", role: "DOP & Editor", client: "Wema Bank", year: "2026", category: "documentary-event", orientation: "landscape", poster: "/media/films/05-wema-bank-commissioning.jpg", video: "/media/films/05-wema-bank-commissioning.mp4", durationS: 45.0 },
  { id: "06", slug: "matrix-scent-ad", title: "Matrix Scent Ad", role: "Creative Director, DOP & Editor", client: "Matrix", year: "2026", category: "brand-commercial", orientation: "landscape", poster: "/media/films/06-matrix-scent-ad.jpg", video: "/media/films/06-matrix-scent-ad.mp4", durationS: 45.0 },
  // Fills the 6th slot on desktop so six landscape cards make two full rows.
  { id: "20", slug: "community-the-bucket-list", title: "Community: The Bucket List", role: "Creative Director, DOP & Editor", client: "TBD", year: "2026", category: "documentary-event", orientation: "landscape", poster: "/media/films/20-community-the-bucket-list.jpg", video: "/media/films/20-community-the-bucket-list.mp4", durationS: 45.0 },
  { id: "07", slug: "nike-talking-head", title: "Nike: Talking Head", role: "Creative Director, DOP & Editor", client: "Nike", year: "2026", category: "brand-commercial", orientation: "landscape", poster: "/media/films/07-nike-talking-head.jpg", video: "/media/films/07-nike-talking-head.mp4", durationS: 45.0 },
  { id: "08", slug: "jamie-paje", title: "Jamie Paje", role: "Creative Director, DOP & Editor", client: "TBD", year: "2026", category: "brand-commercial", orientation: "landscape", poster: "/media/films/08-jamie-paje.jpg", video: "/media/films/08-jamie-paje.mp4", durationS: 45.0 },
  { id: "09", slug: "nimeche-arrival", title: "Nimeche Arrival", role: "Creative Director, DOP & Editor", client: "Nimeche", year: "2026", category: "brand-commercial", orientation: "landscape", poster: "/media/films/09-nimeche-arrival.jpg", video: "/media/films/09-nimeche-arrival.mp4", durationS: 45.0 },
  // Kano After Dark is vertical and tall, so it sits below the landscape cards.
  { id: "03", slug: "kano-after-dark", title: "Kano After Dark", role: "Creative Director, DOP & Editor", client: "TBD", year: "2026", category: "cultural-festival", orientation: "vertical", poster: "/media/films/03-kano-after-dark.jpg", video: "/media/films/03-kano-after-dark.mp4", durationS: 29.7 },
  { id: "10", slug: "dmy-sweatshirt-nana", title: "DMY Sweatshirt: Nana", role: "Creative Director, DOP & Editor", client: "DMY Luxe", year: "2026", category: "portrait-fashion", orientation: "vertical", poster: "/media/films/10-dmy-sweatshirt-nana.jpg", video: "/media/films/10-dmy-sweatshirt-nana.mp4", durationS: 19.4 },
  { id: "11", slug: "dmy-sweatshirt-transition", title: "DMY Sweatshirt: Transition", role: "Creative Director, DOP & Editor", client: "DMY Luxe", year: "2026", category: "portrait-fashion", orientation: "vertical", poster: "/media/films/11-dmy-sweatshirt-transition.jpg", video: "/media/films/11-dmy-sweatshirt-transition.mp4", durationS: 36.7 },
  { id: "12", slug: "dmy-sweatshirt-adeleke", title: "DMY Sweatshirt: Adeleke", role: "Creative Director, DOP & Editor", client: "DMY Luxe", year: "2026", category: "portrait-fashion", orientation: "vertical", poster: "/media/films/12-dmy-sweatshirt-adeleke.jpg", video: "/media/films/12-dmy-sweatshirt-adeleke.mp4", durationS: 28.5 },
  { id: "13", slug: "shafy-job-3", title: "Shafy Job 3", role: "Creative Director, DOP & Editor", client: "Shafy", year: "2026", category: "portrait-fashion", orientation: "vertical", poster: "/media/films/13-shafy-job-3.jpg", video: "/media/films/13-shafy-job-3.mp4", durationS: 34.4 },
  { id: "14", slug: "cool-jallabiya-1", title: "Cool Jallabiya 1", role: "Creative Director, DOP & Editor", client: "Cool Jallabiya", year: "2026", category: "portrait-fashion", orientation: "vertical", poster: "/media/films/14-cool-jallabiya-1.jpg", video: "/media/films/14-cool-jallabiya-1.mp4", durationS: 45.0 },
  { id: "15", slug: "cool-jallabiya-zoo", title: "Cool Jallabiya: Zoo", role: "Creative Director, DOP & Editor", client: "Cool Jallabiya", year: "2026", category: "portrait-fashion", orientation: "vertical", poster: "/media/films/15-cool-jallabiya-zoo.jpg", video: "/media/films/15-cool-jallabiya-zoo.mp4", durationS: 45.0 },
  { id: "16", slug: "coderina-day-1", title: "Coderina Day 1", role: "Creative Director, DOP & Editor", client: "Coderina EdTech", year: "2026", category: "documentary-event", orientation: "landscape", poster: "/media/films/16-coderina-day-1.jpg", video: "/media/films/16-coderina-day-1.mp4", durationS: 45.0 },
  { id: "17", slug: "coderina-day-2", title: "Coderina Day 2", role: "Creative Director, DOP & Editor", client: "Coderina EdTech", year: "2026", category: "documentary-event", orientation: "landscape", poster: "/media/films/17-coderina-day-2.jpg", video: "/media/films/17-coderina-day-2.mp4", durationS: 45.0 },
  { id: "18", slug: "coderina-couch-day-1", title: "Coderina Couch: Day 1", role: "Creative Director, DOP & Editor", client: "Coderina Couch", year: "2026", category: "documentary-event", orientation: "landscape", poster: "/media/films/18-coderina-couch-day-1.jpg", video: "/media/films/18-coderina-couch-day-1.mp4", durationS: 45.0 },
  { id: "19", slug: "coderina-couch-day-2", title: "Coderina Couch: Day 2", role: "Creative Director, DOP & Editor", client: "Coderina Couch", year: "2026", category: "documentary-event", orientation: "landscape", poster: "/media/films/19-coderina-couch-day-2.jpg", video: "/media/films/19-coderina-couch-day-2.mp4", durationS: 45.0 },
  { id: "21", slug: "ipi-youth-leadership-summit", title: "IPI Youth Leadership Summit", role: "Creative Director, DOP & Editor", client: "IPI", year: "2026", category: "documentary-event", orientation: "landscape", poster: "/media/films/21-ipi-youth-leadership-summit.jpg", video: "/media/films/21-ipi-youth-leadership-summit.mp4", durationS: 45.0 },
  { id: "22", slug: "mc-anthony-tedx-talk", title: "Mc Anthony: TEDx Talk", role: "Creative Director, DOP & Editor", client: "TEDx", year: "2026", category: "talks", orientation: "vertical", poster: "/media/films/22-mc-anthony-tedx-talk.jpg", video: "/media/films/22-mc-anthony-tedx-talk.mp4", durationS: 45.0 },
  { id: "23", slug: "relationships-first-guest", title: "Relationships: First Guest", role: "Creative Director, DOP & Editor", client: "TBD", year: "2026", category: "talks", orientation: "landscape", poster: "/media/films/23-relationships-first-guest.jpg", video: "/media/films/23-relationships-first-guest.mp4", durationS: 21.8 },
  { id: "24", slug: "relationships-second-guest-trailer", title: "Relationships: Second Guest Trailer", role: "Creative Director, DOP & Editor", client: "TBD", year: "2026", category: "talks", orientation: "landscape", poster: "/media/films/24-relationships-second-guest-trailer.jpg", video: "/media/films/24-relationships-second-guest-trailer.mp4", durationS: 38.4 },
  { id: "25", slug: "adustech-5th-convocation", title: "ADUSTECH 5th Convocation", role: "Creative Director, DOP & Editor", client: "ADUSTECH", year: "2025", category: "documentary-event", orientation: "landscape", poster: "/media/films/25-adustech-5th-convocation.jpg", video: "/media/films/25-adustech-5th-convocation.mp4", durationS: 45.0 },
  { id: "26", slug: "stories-of-rebirth-saki-cloth", title: "Stories of Rebirth: Saki Cloth", role: "Creative Director, DOP & Editor", client: "TBD", year: "2026", category: "documentary-event", orientation: "landscape", poster: "/media/films/26-stories-of-rebirth-saki-cloth.jpg", video: "/media/films/26-stories-of-rebirth-saki-cloth.mp4", durationS: 45.0 },
];

export type BtsClip = {
  slug: string;
  tag: string;
  caption: string;
  video: string;
  poster: string;
};

export const btsClips: BtsClip[] = [
  { slug: "camera-rig", tag: "Handheld", caption: "The camera operator follows guests at an indoor event, lit by a softbox and warm bulbs.", video: "/media/bts/camera-rig.mp4", poster: "/media/bts/camera-rig.jpg" },
  { slug: "park-rehearsal", tag: "Rehearsal", caption: "Walking the path with the couple while the camera follows.", video: "/media/bts/park-rehearsal.mp4", poster: "/media/bts/park-rehearsal.jpg" },
  { slug: "couple-shoot", tag: "Couple shoot", caption: "Behind the lens on an outdoor couple shoot. The crew follows the pair along the path.", video: "/media/bts/couple-shoot.mp4", poster: "/media/bts/couple-shoot.jpg" },
  { slug: "henna-night", tag: "Henna night", caption: "Guests dance and pose at a henna party while the camera moves through the room.", video: "/media/bts/henna-night.mp4", poster: "/media/bts/henna-night.jpg" },
  { slug: "wide-setup", tag: "Wide setup", caption: "A wide setup in a courtyard. The crew frames a seated subject against a wall.", video: "/media/bts/wide-setup.mp4", poster: "/media/bts/wide-setup.jpg" },
  { slug: "event-crew", tag: "On location", caption: "The camera lines up guests in matching outfits as they pose with gift bags at an outdoor event.", video: "/media/bts/event-crew.mp4", poster: "/media/bts/event-crew.jpg" },
  { slug: "studio-prep", tag: "Studio prep", caption: "Studio prep: a guest poses in an archway while the crew checks the room.", video: "/media/bts/studio-prep.mp4", poster: "/media/bts/studio-prep.jpg" },
];
