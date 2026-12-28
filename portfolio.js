// Adding projects, reels, media to the website

const profile = {
  "name": "Celia Yang",
  "role": "Filmmaker",
  "portrait": "media/camera.jpg",
  "portraitAlt": "A director, photographer, and all around artiste.",
  "bio": [
    "I’m Celia, a filmmaker and photographer based in Toronto. I'm super picky about websites but don't know about UI/UX principles.",
    "I work on commercials, short films and stills. In my free time, I'm an idiot but that's me all the time soooo"
  ],
  "note": "Feel free to get in touch and tell me a little about your project!",
  "email": "ask for email",
  "links": {},
  "showreel": "media/showreel.mp4",
  "showreelCaptions": "",
  "featured": ["OttawaSkyline", "stride", "night-bus", "motel", "coast"]
};

// Copy a whole block to add a project. Give each one a different id.
// Use commercial, narrative or photography for section.
// Leave video empty for a photo. Otherwise paste a YouTube or Vimeo link,
// or use a local file like "media/my-film.mp4".
const projects = [
  {
    "id": "OttawaSkyline",
    "section": "commercial",
    "title": "Skyline",
    "year": "2025",
    "cover": "media/OttawaSkyline.jpg",
    "alt": "An aesthetic rosy pink picture of the Ottawa Skyline in the early morning",
    "video": "",
    "captions": "",
    "credit": "Ottawa - Arjun Hande"
  },
  {
    "id": "neroli",
    "section": "commercial",
    "title": "Neroli",
    "year": "2025",
    "cover": "media/neroli.webp",
    "alt": "Green perfume bottle on a sunlit stone ledge",
    "video": "",
    "credit": "Fragrance study · Sample still"
  },
  {
    "id": "last-light",
    "section": "narrative",
    "title": "Last Light",
    "year": "2025",
    "cover": "media/last-light.webp",
    "focus": "75% center",
    "alt": "A man beside a red coupe on an empty road at dusk",
    "video": "media/last-light.mp4",
    "credit": "Road movie · Sample sequence"
  },
  {
    "id": "night-bus",
    "section": "narrative",
    "title": "Night Bus",
    "year": "2024",
    "cover": "media/night-bus.webp",
    "alt": "Neon lights reflected in a rainy bus window beside a woman's face",
    "video": "",
    "credit": "Short film · Sample still"
  },
  {
    "id": "motel",
    "section": "photography",
    "title": "Vacancy",
    "year": "2026",
    "cover": "media/motel.webp",
    "alt": "Pink motel overlooking an empty swimming pool",
    "video": "",
    "credit": "Colour · Sample photograph"
  },
  {
    "id": "coast",
    "section": "photography",
    "title": "Undertow",
    "year": "2025",
    "cover": "media/coast.webp",
    "alt": "Waves breaking along a rocky coast in black and white",
    "video": "",
    "credit": "Black and white · Sample photograph"
  },
  {
    "id": "crossing",
    "section": "photography",
    "title": "Crossing",
    "year": "2025",
    "cover": "media/crossing.webp",
    "alt": "A solitary pedestrian on a zebra crossing",
    "video": "",
    "credit": "Black and white · Sample photograph"
  },
  {
    "id": "dancer",
    "section": "photography",
    "title": "In Passing",
    "year": "2024",
    "cover": "media/dancer.webp",
    "alt": "A dancer in a light dress blurred in motion",
    "video": "",
    "credit": "Black and white · Sample photograph"
  }
];
