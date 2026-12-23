// Site-level facts. Source: client CV "Emmy Odeyale Creative Director CV" (2026) + client notes.
// Anything not confirmed stays "TBD".
export const site = {
  name: "Boy Concept",
  fullName: "Emmanuel Feranmi Odeyale",
  cvName: "Emmy Odeyale",
  role: "Creative Director, DOP & Editor",
  location: "Nigeria",
  travel: "Open to travel",
  company: "Alpha Movies Ltd.",
  // Bio: the first paragraph is the client's own intro. The rest comes from the CV.
  bio: [
    "Hi, I’m Emmanuel — the creative director of Alpha Movies Ltd., helping creators and brands tell better stories through sharp, engaging edits.",
    "I am a creative director, director of photography and editor. Since 2022 I have made 300+ video productions for about 30 brands and individuals. I shoot and edit my own work, taking it from concept to final colour grade, across commercial, documentary, event and fashion films.",
    "Boy Concept is my personal work. I studied Mechanical Engineering at Aliko Dangote University of Science and Technology (ADUSTECH), Wudil, and finished my B.Eng. in 2026.",
  ],
  // CV "Career Highlights": the three headline numbers.
  highlights: [
    { value: "300+", label: "video productions since 2022" },
    { value: "~30", label: "brands and individual clients" },
    { value: "3", label: "major festivals covered" },
  ],
  experience: [
    {
      role: "Creative Director, DOP & Editor",
      org: "Alpha Movies",
      period: "2022 – Present",
      note: "Develop concepts with clients, plan and run productions, film and edit commercial, corporate, documentary, event and social-first videos.",
    },
  ],
  education: "B.Eng. Mechanical Engineering, ADUSTECH Wudil · 2026",
  email: "alphamoviesproduction@gmail.com",
  whatsapp: "+2347018109718",
  instagram: [
    { handle: "boy_conceptt", note: "Personal work" },
    { handle: "alpha.movies_", note: "Alpha Movies Ltd." },
    { handle: "alpha_movies_ltd", note: "Alpha Movies Ltd." },
  ],
  // Website URL for Alpha Movies is not confirmed. The booking button opens WhatsApp for now.
  alphaMoviesUrl: "https://wa.me/2347018109718",
  availability: "Available for freelance · Open to travel",
  services: [
    "Brand films & commercials",
    "Documentary & corporate films",
    "Event coverage",
    "Weddings",
    "Fashion & portrait film",
    "Drone cinematography",
    "Editing & colour grade",
  ],
  // From the CV "More clients & credits". Featured projects are in the film list.
  // Logos are white PNGs from each company's own site or public brand files.
  // Clients without a confirmed logo show as a text wordmark.
  clients: [
    { name: "Airtel", logo: "/media/clients/airtel.png", w: 95, h: 96 },
    { name: "UBA", logo: "/media/clients/uba.png", w: 199, h: 96 },
    { name: "Wema Bank", logo: "/media/clients/wema-bank.png", w: 120, h: 96 },
    { name: "Dangote", logo: "/media/clients/dangote.png", w: 175, h: 96 },
    { name: "HFM Trading Company", logo: "/media/clients/hfm-trading-company.png", w: 192, h: 96 },
    { name: "ADUSTECH", logo: "/media/clients/adustech.png", w: 338, h: 81 },
    { name: "Ojude Oba Festival", logo: "/media/clients/ojude-oba-festival.png", w: 130, h: 96 },
    { name: "Arewa Film Festival", logo: "/media/clients/arewa-film-festival.png", w: 142, h: 120 },
    { name: "DMY Luxe", logo: "/media/clients/dmy-luxe.png", w: 131, h: 96 },
    { name: "Nne’ Living", logo: "/media/clients/nne-living.png", w: 128, h: 96 },
    { name: "Pacy Vista" },
    { name: "Virex Homes" },
    { name: "Coderina EdTech", logo: "/media/clients/coderina.png", w: 201, h: 53 },
    { name: "Coderina Couch" },
    { name: "Dr. Jay – JPI", logo: "/media/clients/jpi.png", w: 179, h: 96 },
  ] as { name: string; logo?: string; w?: number; h?: number }[],
  // From the CV "Skills": software and equipment. Creative skills are in the services list.
  software: ["Adobe Premiere Pro", "DaVinci Resolve", "Adobe Photoshop"],
  equipment: ["Sony camera systems", "Lighting & audio recording", "Drones", "Multi-camera production"],
  heroReel: "/media/hero/reel.mp4",
  heroPoster: "/media/hero/poster.jpg",
  headshot: "/media/site/headshot.png",
};
