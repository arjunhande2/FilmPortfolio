// Edit the name, portrait and city here. The folder updates on its own.
// Each line in bio is a new paragraph. Add full https links in links.
// backgroundVideos plays MP4s in order. Use [] for a still background.
// showreel opens separately when someone presses Play showreel.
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
  "showreel": "media/sample-reel.mp4",
  "showreelCaptions": "",
  "featured": [
    "skyline",
    "lakeshore",
    "tea",
    "lake",
    "sunrise"
  ],
  "logo": "media/CY.jpg",
  "city": "Toronto, ON",
  "timeZone": "America/Toronto",
  "backgroundVideos": [
    "media/sample-reel.mp4"
  ]
};

// Copy one block for each new project. Give it a different id.
// Use commercial, narrative or photography for section.
// Leave video blank for photos. Preview is a smaller copy of the cover.
// Remove preview if you're only using one image.
// Name is the person credited. Title is the project name.
// Leave location blank if you don't want to list it.
const projects = [
  {
    "id": "skyline",
    "section": "commercial",
    "title": "Skyline",
    "year": "2025",
    "cover": "media/skyline.jpg",
    "alt": "Ottawa rooftops silhouetted against the pink morning sky.",
    "video": "",
    "captions": "",
    "description": "The city is still dark when the sky starts to turn pink. A thin trail of steam runs across the rooftops, just above the snow.",
    "preview": "media/previews/skyline.webp",
    "name": "Arjun Hande",
    "role": "Photographer",
    "location": "Ottawa"
  },
  {
    "id": "lakeshore",
    "section": "commercial",
    "title": "Coast",
    "year": "2025",
    "cover": "media/lakeshore.jpg",
    "alt": "A rocky shoreline curves into a blue lake.",
    "video": "",
    "description": "The stones get smaller as the shore bends away to the left. The water takes up the rest of the frame, almost the same blue as the clouds.",
    "preview": "media/previews/lakeshore.webp",
    "name": "Arjun",
    "role": "Photographer",
    "location": ""
  },
  {
    "id": "tea",
    "section": "narrative",
    "title": "Tea Date",
    "year": "2025",
    "cover": "media/tea.jpg",
    "focus": "75% center",
    "alt": "Tea, cups and pastries on a round wooden table.",
    "video": "",
    "description": "Two places set for tea, seen from directly overhead. A few crumbs and a half-finished pastry hint at the conversation outside the frame.",
    "preview": "media/previews/tea.webp",
    "name": "Arjun",
    "role": "Photographer",
    "location": ""
  },
  {
    "id": "lake",
    "section": "narrative",
    "title": "Lake",
    "year": "2025",
    "cover": "media/lake.jpg",
    "alt": "A lake at dusk with a bridge and hills in the distance.",
    "video": "",
    "description": "A strip of peach light separates the hills from the sky. Down by the water, the last sunlight catches the bridge and the tops of the trees.",
    "preview": "media/previews/lake.webp",
    "name": "Arjun",
    "role": "Photographer",
    "location": ""
  },
  {
    "id": "sunrise",
    "section": "photography",
    "title": "Sunrise",
    "year": "2026",
    "cover": "media/sunrise.jpg",
    "alt": "Sun rising over a snowy riverbank and a plume of steam.",
    "video": "",
    "description": "The sun breaks through between the buildings. For a few minutes, the steam above the river catches more light than the snow below.",
    "preview": "media/previews/sunrise.webp",
    "name": "Arjun",
    "role": "Photographer",
    "location": ""
  },
  {
    "id": "hotpot",
    "section": "photography",
    "title": "Hotpot",
    "year": "2024",
    "cover": "media/hotpot.jpg",
    "alt": "Friends gathered around a hotpot dinner.",
    "video": "",
    "description": "A pause in the middle of dinner. One person raises a glass, a few turn toward the camera, and the pots are still steaming.",
    "preview": "media/previews/hotpot.webp",
    "name": "Arjun",
    "role": "Photographer",
    "location": ""
  },
  {
    "id": "concert",
    "section": "photography",
    "title": "Concert",
    "year": "2024",
    "cover": "media/concert.jpg",
    "alt": "An orchestra on stage under blue and violet lights.",
    "video": "",
    "description": "From the back of the hall, the audience becomes part of the composition. Rows of seats lead toward the orchestra under a wash of violet light.",
    "preview": "media/previews/concert.webp",
    "name": "Arjun",
    "role": "Photographer",
    "location": ""
  }
];
