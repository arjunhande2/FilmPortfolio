// Adding projects, reels, media to the website

const profile = {
  "name": "Celia Yang",
  "role": "Filmmaker",
  "portrait": "media/camera.jpg",
  "portraitAlt": "A director, photographer, and all around artiste.",
  "bio": [
    "I’m Celia, a filmmaker based in Toronto. I'm super picky about websites but don't know ANYTHING about UI/UX principles.",
    "I work on film stuff. In my free time, I'm an idiot but that's me all the time soooo..."
  ],
  "note": "Feel free to get in touch and tell me a little about your project!",
  "email": "ask Celia for email",
  "links": {},
  "showreel": "media/showreel.mp4",
  "showreelCaptions": "",
  "featured": ["skyline", "lakeshore", "tea", "lake", "sunrise"]
};

// Copy a whole block to add a project. Give each one a different id.
// Use commercial, narrative or photography for section.
// Leave video empty for a photo. Otherwise paste a YouTube or Vimeo link,
// or use a local file like "media/my-film.mp4".
const projects = [
  {
    "id": "skyline",
    "section": "commercial",
    "title": "Skyline",
    "year": "2025",
    "cover": "media/skyline.jpg",
    "alt": "An aesthetic rosy pink picture of the Ottawa Skyline in the early morning",
    "video": "",
    "captions": "",
    "credit": "Ottawa - Arjun Hande"
  },
  {
    "id": "lakeshore",
    "section": "commercial",
    "title": "Coast",
    "year": "2025",
    "cover": "media/lakeshore.jpg",
    "alt": "Its a coastline woo",
    "video": "",
    "credit": "Arjun"
  },
  {
    "id": "tea",
    "section": "narrative",
    "title": "Tea Date",
    "year": "2025",
    "cover": "media/tea.jpg",
    "focus": "75% center",
    "alt": "A table at a tea store, taken from above",
    "video": "",
    "credit": "Arjun"
  },
  {
    "id": "lake",
    "section": "narrative",
    "title": "Lake",
    "year": "2025",
    "cover": "media/lake.jpg",
    "alt": "Water wow",
    "video": "",
    "credit": "Arjun"
  },
  {
    "id": "sunrise",
    "section": "photography",
    "title": "Sunrise",
    "year": "2026",
    "cover": "media/sunrise.jpg",
    "alt": "I don't even remember this one",
    "video": "",
    "credit": "Arjun"
  },
  {
    "id": "hotpot",
    "section": "photography",
    "title": "Hotpot",
    "year": "2024",
    "cover": "media/hotpot.jpg",
    "alt": "I'm so lazy I don't want to do alt text",
    "video": "",
    "credit": "Arjun"
  },
  {
    "id": "concert",
    "section": "photography",
    "title": "Concert",
    "year": "2024",
    "cover": "media/concert.jpg",
    "alt": "Just reaching atp",
    "video": "",
    "credit": "Arjun"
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
