// Generated from work/catalogue.json by work/build_site_data.py. Unknown facts are "TBD".
// Year = year of the source file date (draft).
export type Category =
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

export const films: Film[] = [
  { id: "01", slug: "arff-day-2-reel", title: "ARFF Day 2 Reel", role: "TBD", client: "Arewa International Film Festival", year: "2026", category: "cultural-festival", orientation: "landscape", poster: "/media/films/01-arff-day-2-reel.jpg", video: "/media/films/01-arff-day-2-reel.mp4", durationS: 35.5 },
  { id: "03", slug: "at-love-story", title: "AT Love Story", role: "TBD", client: "TBD", year: "2026", category: "wedding", orientation: "landscape", poster: "/media/films/03-at-love-story.jpg", video: "/media/films/03-at-love-story.mp4", durationS: 38.1 },
  { id: "07", slug: "chuz-on-top", title: "Chuz on Top", role: "TBD", client: "TBD", year: "2026", category: "music", orientation: "vertical", poster: "/media/films/07-chuz-on-top.jpg", video: "/media/films/07-chuz-on-top.mp4", durationS: 40 },
  { id: "10", slug: "dmy-france", title: "DMY France", role: "TBD", client: "DMY Luxe", year: "2026", category: "brand-commercial", orientation: "landscape", poster: "/media/films/10-dmy-france.jpg", video: "/media/films/10-dmy-france.mp4", durationS: 40.1 },
  { id: "16", slug: "dmy-argentina", title: "DMY Argentina", role: "TBD", client: "DMY Luxe", year: "2026", category: "brand-commercial", orientation: "landscape", poster: "/media/films/16-dmy-argentina.jpg", video: "/media/films/16-dmy-argentina.mp4", durationS: 40 },
  { id: "20", slug: "dmy-sweatshirt-transition", title: "DMY Sweatshirt: Transition", role: "TBD", client: "DMY Luxe", year: "2026", category: "portrait-fashion", orientation: "vertical", poster: "/media/films/20-dmy-sweatshirt-transition.jpg", video: "/media/films/20-dmy-sweatshirt-transition.mp4", durationS: 36.7 },
  { id: "27", slug: "el-quest-children-s-day", title: "EL Quest Children's Day", role: "TBD", client: "TBD", year: "2026", category: "documentary-event", orientation: "landscape", poster: "/media/films/27-el-quest-children-s-day.jpg", video: "/media/films/27-el-quest-children-s-day.mp4", durationS: 45 },
  { id: "32", slug: "kaduna-wedding", title: "Kaduna Wedding", role: "TBD", client: "TBD", year: "2026", category: "wedding", orientation: "landscape", poster: "/media/films/32-kaduna-wedding.jpg", video: "/media/films/32-kaduna-wedding.mp4", durationS: 40 },
  { id: "33", slug: "kalangu-night", title: "Kalangu Night", role: "TBD", client: "Arewa International Film Festival", year: "2026", category: "cultural-festival", orientation: "landscape", poster: "/media/films/33-kalangu-night.jpg", video: "/media/films/33-kalangu-night.mp4", durationS: 40 },
  { id: "36", slug: "mr-blue-wedding", title: "Mr Blue Wedding", role: "TBD", client: "TBD", year: "2026", category: "wedding", orientation: "landscape", poster: "/media/films/36-mr-blue-wedding.jpg", video: "/media/films/36-mr-blue-wedding.mp4", durationS: 45 },
  { id: "39", slug: "nne-living", title: "Nne Living", role: "TBD", client: "TBD", year: "2026", category: "documentary-event", orientation: "landscape", poster: "/media/films/39-nne-living.jpg", video: "/media/films/39-nne-living.mp4", durationS: 45 },
  { id: "42", slug: "shafy", title: "Shafy", role: "TBD", client: "Shafy", year: "2026", category: "portrait-fashion", orientation: "vertical", poster: "/media/films/42-shafy.jpg", video: "/media/films/42-shafy.mp4", durationS: 35 },
  { id: "45", slug: "the-hadassah", title: "The Hadassah", role: "TBD", client: "Hadassah", year: "2026", category: "portrait-fashion", orientation: "vertical", poster: "/media/films/45-the-hadassah.jpg", video: "/media/films/45-the-hadassah.mp4", durationS: 40 },
  { id: "46", slug: "airtel", title: "Airtel", role: "TBD", client: "Airtel", year: "2025", category: "brand-commercial", orientation: "landscape", poster: "/media/films/46-airtel.jpg", video: "/media/films/46-airtel.mp4", durationS: 40 },
  { id: "49", slug: "carlos-medics", title: "Carlos Medics", role: "TBD", client: "Carlos Pharmaceuticals", year: "2025", category: "brand-commercial", orientation: "landscape", poster: "/media/films/49-carlos-medics.jpg", video: "/media/films/49-carlos-medics.mp4", durationS: 31.1 },
  { id: "52", slug: "cool-jallabiya-zoo", title: "Cool Jallabiya: Zoo", role: "TBD", client: "Cool Jallabiya", year: "2026", category: "portrait-fashion", orientation: "vertical", poster: "/media/films/52-cool-jallabiya-zoo.jpg", video: "/media/films/52-cool-jallabiya-zoo.mp4", durationS: 34 },
  { id: "61", slug: "arewa-film-festival-day-1-highlight", title: "Arewa Film Festival: Day 1 Highlight", role: "TBD", client: "Arewa International Film Festival", year: "2026", category: "cultural-festival", orientation: "landscape", poster: "/media/films/61-arewa-film-festival-day-1-highlight.jpg", video: "/media/films/61-arewa-film-festival-day-1-highlight.mp4", durationS: 45 },
  { id: "66", slug: "light-nation-highlight", title: "Light Nation Highlight", role: "TBD", client: "TBD", year: "2025", category: "documentary-event", orientation: "landscape", poster: "/media/films/66-light-nation-highlight.jpg", video: "/media/films/66-light-nation-highlight.mp4", durationS: 45 },
  { id: "70", slug: "wema-bank-commissioning", title: "Wema Bank Commissioning", role: "TBD", client: "Wema Bank", year: "2026", category: "documentary-event", orientation: "landscape", poster: "/media/films/70-wema-bank-commissioning.jpg", video: "/media/films/70-wema-bank-commissioning.mp4", durationS: 45 },
];

export const archive: ArchiveItem[] = [
  { id: "69", title: "2025 Recap", role: "TBD", client: "TBD", year: "2025", category: "documentary-event", sourceFile: "recap-.mp4", durationS: 58.9 },
  { id: "48", title: "Arewa Film Fest Day 2 Highlight", role: "TBD", client: "Arewa International Film Festival", year: "2026", category: "cultural-festival", sourceFile: "arewa film fest day 2 highlight -.mp4", durationS: 219.2 },
  { id: "04", title: "Arewa Filmfest Appreciation", role: "TBD", client: "Arewa International Film Festival", year: "2026", category: "cultural-festival", sourceFile: "Arewa Filmfest Appreciation.mp4", durationS: 54.7 },
  { id: "02", title: "AT Love Story 2", role: "TBD", client: "TBD", year: "2026", category: "wedding", sourceFile: "AT love story 2.mp4", durationS: 28 },
  { id: "05", title: "Bristol 10th Anniversary", role: "TBD", client: "Bristol Palace", year: "2026", category: "documentary-event", sourceFile: "BRISTOL 10TH Anniversary.mp4", durationS: 159.8 },
  { id: "06", title: "COderina Day 1", role: "TBD", client: "TBD", year: "2026", category: "documentary-event", sourceFile: "COderina Day 1.mp4", durationS: 126.1 },
  { id: "50", title: "Cool Jallabiya", role: "TBD", client: "Cool Jallabiya", year: "2026", category: "portrait-fashion", sourceFile: "cool jallabiya .mp4", durationS: 38.1 },
  { id: "51", title: "Cool Jallabiya 1", role: "TBD", client: "Cool Jallabiya", year: "2026", category: "portrait-fashion", sourceFile: "cool jallabiya 1.mp4", durationS: 45 },
  { id: "08", title: "Day 2 Highlight", role: "TBD", client: "TBD", year: "2026", category: "documentary-event", sourceFile: "DAy 2 highlight .mp4", durationS: 152.4 },
  { id: "11", title: "DMY Handshake", role: "TBD", client: "DMY Luxe", year: "2025", category: "brand-commercial", sourceFile: "DMY HAnd SHake .mp4", durationS: 28.2 },
  { id: "12", title: "DMY Launch Date", role: "TBD", client: "DMY Luxe", year: "2025", category: "brand-commercial", sourceFile: "DMY LAUNCH DATE.mp4", durationS: 81.4 },
  { id: "13", title: "DMY Luxe GDWN", role: "TBD", client: "DMY Luxe", year: "2026", category: "portrait-fashion", sourceFile: "DMy Luxe GDWN .mp4", durationS: 13.8 },
  { id: "53", title: "DMY Model Shoot", role: "TBD", client: "DMY Luxe", year: "2025", category: "portrait-fashion", sourceFile: "dmy model shoot .mp4", durationS: 37.3 },
  { id: "17", title: "DMY Rotate GDWN", role: "TBD", client: "DMY Luxe", year: "2026", category: "portrait-fashion", sourceFile: "Dmy Rotate GDWN .mp4", durationS: 10.5 },
  { id: "54", title: "DMY Runway", role: "TBD", client: "DMY Luxe", year: "2025", category: "portrait-fashion", sourceFile: "dmy runway video .mp4", durationS: 41 },
  { id: "55", title: "DMY Sweatshirt", role: "TBD", client: "DMY Luxe", year: "2026", category: "portrait-fashion", sourceFile: "dmy sweat shirt .mp4", durationS: 22.9 },
  { id: "14", title: "DMY Sweatshirt 1", role: "TBD", client: "DMY Luxe", year: "2026", category: "portrait-fashion", sourceFile: "DMy Sweatshirt  1.mp4", durationS: 13.4 },
  { id: "56", title: "DMY Sweatshirt 1 (Alt)", role: "TBD", client: "DMY Luxe", year: "2026", category: "portrait-fashion", sourceFile: "dmy sweat shirt 1.mp4", durationS: 29.5 },
  { id: "57", title: "DMY Sweatshirt 2", role: "TBD", client: "DMY Luxe", year: "2026", category: "portrait-fashion", sourceFile: "dmy sweeatshirt 2.mp4", durationS: 37.6 },
  { id: "15", title: "DMY Sweatshirt Group", role: "TBD", client: "DMY Luxe", year: "2026", category: "portrait-fashion", sourceFile: "DMy sweatshirt group .mp4", durationS: 25.2 },
  { id: "21", title: "DMY Sweatshirt: Adeleke", role: "TBD", client: "DMY Luxe", year: "2026", category: "portrait-fashion", sourceFile: "Dmy Sweatshirt (Adeleke ).mp4", durationS: 41.2 },
  { id: "22", title: "DMY Sweatshirt: Adeleke 2", role: "TBD", client: "DMY Luxe", year: "2026", category: "portrait-fashion", sourceFile: "Dmy Sweatshirt (Adeleke )2.mp4", durationS: 28.5 },
  { id: "18", title: "DMY Sweatshirt: E Drips", role: "TBD", client: "DMY Luxe", year: "2026", category: "portrait-fashion", sourceFile: "Dmy Sweat Shirt (E Drips) 1.mp4", durationS: 12.4 },
  { id: "24", title: "DMY Sweatshirt: Hauwa", role: "TBD", client: "DMY Luxe", year: "2026", category: "portrait-fashion", sourceFile: "Dmy sweatshirt ( hauwa )1.mp4", durationS: 15.5 },
  { id: "19", title: "DMY Sweatshirt: Nana", role: "TBD", client: "DMY Luxe", year: "2026", category: "portrait-fashion", sourceFile: "Dmy Sweatshirt ( Nana ) .mp4", durationS: 19.4 },
  { id: "25", title: "DMY Sweatshirt: Saxy", role: "TBD", client: "DMY Luxe", year: "2026", category: "portrait-fashion", sourceFile: "Dmy sweatshirt ( saxy ).mp4", durationS: 17.7 },
  { id: "58", title: "DMY Tank Top", role: "TBD", client: "DMY Luxe", year: "2026", category: "portrait-fashion", sourceFile: "dmy tank top.mp4", durationS: 24.3 },
  { id: "26", title: "DMY Tanktop", role: "TBD", client: "DMY Luxe", year: "2026", category: "portrait-fashion", sourceFile: "Dmy tanktop .mp4", durationS: 23.7 },
  { id: "59", title: "DMY Throw Cloth", role: "TBD", client: "DMY Luxe", year: "2026", category: "portrait-fashion", sourceFile: "dmy throw cloth.mp4", durationS: 18 },
  { id: "23", title: "DMY Weekly Routine", role: "TBD", client: "DMY Luxe", year: "2026", category: "portrait-fashion", sourceFile: "Dmy Weekly Routine .mp4", durationS: 11.5 },
  { id: "60", title: "Drone Boy", role: "TBD", client: "TBD", year: "2025", category: "documentary-event", sourceFile: "drone boy .mp4", durationS: 33.6 },
  { id: "28", title: "Favor Proposal", role: "TBD", client: "TBD", year: "2026", category: "wedding", sourceFile: "Favor Proposal video.mp4", durationS: 188.1 },
  { id: "62", title: "Flying Guy", role: "TBD", client: "TBD", year: "2024", category: "documentary-event", sourceFile: "flying guy.mp4", durationS: 57.5 },
  { id: "29", title: "Gifting", role: "TBD", client: "TBD", year: "2026", category: "portrait-fashion", sourceFile: "Gifting .mp4", durationS: 35.8 },
  { id: "63", title: "GYB Drone Boy", role: "TBD", client: "TBD", year: "2025", category: "documentary-event", sourceFile: "gyb drone boy .mp4", durationS: 8.8 },
  { id: "64", title: "Interview", role: "TBD", client: "TBD", year: "2026", category: "wedding", sourceFile: "interview .mp4", durationS: 95.5 },
  { id: "31", title: "KAM Airport Welcome", role: "TBD", client: "TBD", year: "2025", category: "wedding", sourceFile: "KAM Airport welcome-.mp4", durationS: 257.1 },
  { id: "65", title: "Kano Apostolic Meeting", role: "TBD", client: "TBD", year: "2025", category: "documentary-event", sourceFile: "kano apostolic meeting corrected.mp4", durationS: 176.6 },
  { id: "67", title: "Lonerzone", role: "TBD", client: "TBD", year: "2026", category: "music", sourceFile: "lonerzone .mp4", durationS: 103.7 },
  { id: "47", title: "MBK", role: "TBD", client: "MBK", year: "2025", category: "brand-commercial", sourceFile: "another mbk.mp4", durationS: 42.7 },
  { id: "35", title: "Mc Anthony Tex X", role: "TBD", client: "TBD", year: "2026", category: "other", sourceFile: "Mc Anthony Tex X .mp4", durationS: 219.2 },
  { id: "34", title: "MO", role: "TBD", client: "TBD", year: "2026", category: "other", sourceFile: "MO .mp4", durationS: 33.1 },
  { id: "38", title: "Nike Talking Head", role: "TBD", client: "Nike", year: "2026", category: "brand-commercial", sourceFile: "Nike talking head video-.mp4", durationS: 139.4 },
  { id: "68", title: "Ope Highlight", role: "TBD", client: "TBD", year: "2026", category: "documentary-event", sourceFile: "ope highlight.mp4", durationS: 64.2 },
  { id: "30", title: "Relationships Today", role: "TBD", client: "TBD", year: "2026", category: "documentary-event", sourceFile: "IMG_2562.mp4", durationS: 21.8 },
  { id: "40", title: "Rooted and Built", role: "TBD", client: "TBD", year: "2026", category: "documentary-event", sourceFile: "Rooted and built .mp4", durationS: 44.5 },
  { id: "41", title: "Second Guest Trailer", role: "TBD", client: "TBD", year: "2026", category: "documentary-event", sourceFile: "SECONG GUEST TRAILER -.mp4", durationS: 38.4 },
  { id: "43", title: "Sequence 01", role: "TBD", client: "TBD", year: "2025", category: "documentary-event", sourceFile: "Sequence 01.mp4", durationS: 171.8 },
  { id: "44", title: "Shafy Job 3", role: "TBD", client: "Shafy", year: "2026", category: "portrait-fashion", sourceFile: "Shafy Job 3.mp4", durationS: 34.4 },
  { id: "37", title: "Wema Bank (New)", role: "TBD", client: "Wema Bank", year: "2026", category: "documentary-event", sourceFile: "New wema bank .mp4", durationS: 279.2 },
];
