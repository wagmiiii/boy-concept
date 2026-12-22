// Site-level facts. Anything not confirmed stays "TBD".
export const site = {
  name: "Boy Concept",
  fullName: "Emmanuel Feranmi Odeyale",
  role: "Cinematographer & Director",
  location: "Kano, Nigeria",
  company: "Alpha Movies Ltd.",
  bio: [
    "Hi, I’m Emmanuel — the creative director of Alpha Movies Ltd., helping creators and brands tell better stories through sharp, engaging edits.",
    "Boy Concept is the personal work of Emmanuel Feranmi Odeyale, a cinematographer and director in Kano, Nigeria. He studied at ADUSTECH Wudil.",
  ],
  email: "TBD",
  whatsapp: "+2347018109718",
  instagram: [
    { handle: "boy_conceptt", note: "Personal work" },
    { handle: "alpha.movies_", note: "Alpha Movies Ltd." },
    { handle: "alpha_movies_ltd", note: "Alpha Movies Ltd." },
  ],
  // Website URL for Alpha Movies is not confirmed. The booking button opens WhatsApp for now.
  alphaMoviesUrl: "https://wa.me/2347018109718",
  availability: "Available for freelance",
  services: [
    "Brand films & commercials",
    "Documentaries & event coverage",
    "Weddings",
    "Music visuals",
    "Portrait & fashion film",
    "Aerial / drone shots",
  ],
  // Camera, lighting and edit tools are not confirmed yet.
  tools: "TBD",
  heroReel: "/media/hero/reel.mp4",
  heroPoster: "/media/hero/poster.jpg",
  headshot: "/media/site/headshot.png",
  // Behind the scenes photos (see work/build_bts.py). Captions describe what is in the frame.
  btsPhotos: [
    {
      src: "/media/bts/studio-set.jpg",
      tag: "Studio set",
      caption: "Interview set with a softbox overhead and three cameras on tripods.",
      alt: "Studio set with a large softbox light hanging over two seated guests and three cameras on tripods.",
    },
    {
      src: "/media/bts/field-01.jpg",
      tag: "On location",
      caption: "Backdrop, reflectors, and flags set up for a couple shoot.",
      alt: "Outdoor shoot: a couple stands in front of a backdrop while the crew holds reflectors and a flag.",
    },
    {
      src: "/media/bts/field-02.jpg",
      tag: "Blocking",
      caption: "A last check of the frame before the take.",
      alt: "The crew checks the position of the couple in front of the backdrop before a take.",
    },
    {
      src: "/media/bts/field-03.jpg",
      tag: "Light",
      caption: "Reflector on the right to soften the sun.",
      alt: "Bride in a blue dress with a reflector held to her right and the groom behind her.",
    },
    {
      src: "/media/bts/field-04.jpg",
      tag: "Monitor",
      caption: "Frame check on the camera monitor.",
      alt: "Camera on a rig with its monitor on, while the couple poses behind it.",
    },
  ],
};
