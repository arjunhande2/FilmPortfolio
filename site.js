// Shortcuts used in reel.js and letter.js as well.
const find = selector => document.querySelector(selector);
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const initials = profile.name.trim().split(/\s+/).map(word => word[0]).slice(0, 2).join("");
document.title = profile.name + " — Film & Photography";
find(".logo img").src = profile.logo;
function fill(selector, value) {
  document.querySelectorAll(selector).forEach(item => item.textContent = value);
}
fill("[data-name]", profile.name);
fill("[data-role]", profile.role);
fill("[data-initials]", initials);

function setupMenu() {
  const phone = matchMedia("(max-width: 780px)");
  const sidebar = find("#sidebar");
  const toggle = find("#toggle");
  const open = find("#openMenu");
  const shade = find("#shade");
  const links = [...document.querySelectorAll("#navigation a")];
  let collapsed = false;

  // The desktop menu shrinks. The phone menu closes completely.
  function setMenu(show) {
    const hidden = phone.matches && !show;
    const drawer = phone.matches && show;
    document.body.classList.toggle("small", !phone.matches && !show);
    document.body.classList.toggle("drawer", drawer);
    sidebar.inert = hidden;
    shade.hidden = !drawer;
    find("main").inert = drawer;
    open.setAttribute("aria-expanded", drawer);
    toggle.setAttribute("aria-expanded", show);
    const label = phone.matches ? "Close menu" : (show ? "Collapse sidebar" : "Expand sidebar");
    toggle.setAttribute("aria-label", label);
    toggle.title = label;
  }
  function closeMenu() {
    setMenu(false);
    open.focus({preventScroll: true});
  }
  open.onclick = () => {
    setMenu(true);
    toggle.focus({preventScroll: true});
  };
  toggle.onclick = () => {
    if (phone.matches) return closeMenu();
    collapsed = !collapsed;
    setMenu(!collapsed);
  };
  shade.onclick = closeMenu;
  sidebar.onclick = e => {
    if (phone.matches && e.target.closest("a")) setMenu(false);
  };
  document.addEventListener("keydown", e => {
    if (!document.body.classList.contains("drawer")) return;
    if (e.key === "Escape") closeMenu();
    if (e.key !== "Tab") return;
    // Keep focus in the open drawer.
    const first = find(".logo");
    const last = links[links.length - 1];
    if (e.shiftKey && e.target === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && e.target === last) {
      e.preventDefault();
      first.focus();
    }
  });
  phone.onchange = () => setMenu(!phone.matches && !collapsed);
  setMenu(!phone.matches);

  // Use the visible section even when scrolling without the menu.
  const areas = links.map(link => find(link.hash));
  let active = -1;
  function highlight() {
    let next = 0;
    areas.forEach((area, i) => {
      if (area.getBoundingClientRect().top <= innerHeight * .4) next = i;
    });
    if (active === next) return;
    if (active >= 0) links[active].removeAttribute("aria-current");
    links[next].setAttribute("aria-current", "location");
    active = next;
  }
  addEventListener("scroll", highlight, {passive: true});
  addEventListener("resize", highlight);
  addEventListener("load", highlight);
  highlight();
}
setupMenu();

// Show local time for the city in the profile.
function startClock() {
  find("#city").textContent = profile.city;
  const clock = new Intl.DateTimeFormat("en-CA", {
    timeZone: profile.timeZone, hour: "2-digit", minute: "2-digit", hour12: true
  });
  const tick = () => find("#clock").textContent = clock.format(new Date()).replaceAll(".", "");
  tick();
  setInterval(tick, 15000);
}
if (profile.city && profile.timeZone) {
  try { startClock(); }
  catch { find("#clock").hidden = true; }
} else find(".location").hidden = true;

// The same viewer handles films, photos and the showreel.
const viewer = document.createElement("dialog");
viewer.setAttribute("aria-labelledby", "projectTitle");
viewer.innerHTML = `
  <div class="viewer-top">
    <h2 id="projectTitle"></h2>
    <button class="close" aria-label="Close viewer" autofocus>×</button>
  </div>
  <div class="media"></div>
  <div class="viewer-bottom">
    <span id="credit"></span>
    <div class="steps">
      <button class="prev" aria-label="Previous project"></button>
      <button class="next" aria-label="Next project"></button>
    </div>
  </div>`;
document.body.append(viewer);

const media = find(".media");
find(".close").onclick = () => viewer.close();
viewer.onclick = event => {
  if (event.target === viewer) viewer.close();
};
viewer.onclose = () => {
  // Stop the audio even if the visitor pressed Escape.
  media.replaceChildren();
  document.body.classList.remove("watching");
  syncVideo();
};

// Accept regular share links. Don't paste iframe code into the data file.
function getEmbed(source) {
  if (!source.startsWith("https://")) return "";
  let url;
  try { url = new URL(source); } catch { return ""; }
  const host = url.hostname.replace(/^(www\.|m\.)/, "");
  const parts = url.pathname.split("/").filter(Boolean);
  let id;
  if (host === "youtu.be") id = parts[0];
  if (["youtube.com", "youtube-nocookie.com"].includes(host)) {
    id = url.searchParams.get("v") || parts[1];
  }
  if (id && /^[\w-]{11}$/.test(id)) {
    return "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1";
  }
  if (["vimeo.com", "player.vimeo.com"].includes(host)) {
    const index = parts.findIndex(part => /^\d+$/.test(part));
    if (index < 0) return "";
    // Keep the hash on unlisted Vimeo links.
    const hash = url.searchParams.get("h") || parts[index + 1];
    return "https://player.vimeo.com/video/" + parts[index] +
      "?autoplay=1" + (hash ? "&h=" + encodeURIComponent(hash) : "");
  }
  return "";
}

function loadMedia(item) {
  media.replaceChildren();
  if (!item.video) {
    const photo = new Image();
    photo.src = item.cover;
    photo.alt = item.alt;
    media.append(photo);
    return;
  }

  const embed = getEmbed(item.video);
  if (embed) {
    const frame = document.createElement("iframe");
    frame.title = item.title;
    frame.allow = "autoplay; fullscreen; picture-in-picture";
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.src = embed;
    media.append(frame);
    return;
  }

  const video = document.createElement("video");
  video.controls = true;
  video.playsInline = true;
  video.autoplay = true;
  if (item.cover) video.poster = item.cover;
  video.src = item.video;
  // Optional subtitles for a local video.
  if (item.captions) {
    const track = document.createElement("track");
    track.kind = "captions";
    track.label = "English";
    track.srclang = "en";
    track.src = item.captions;
    video.append(track);
  }
  video.onerror = () => {
    if (video.isConnected) media.textContent = "Video unavailable. Please check the file or link.";
  };
  media.append(video);
}

let current;
function openProject(item) {
  current = item;
  find("#projectTitle").textContent = item.title;
  find("#credit").textContent = [item.year, item.credit].filter(Boolean).join("  /  ");
  find("dialog .steps").hidden = !item.id || projects.length < 2;
  if (!viewer.open) {
    document.body.classList.add("watching");
    viewer.showModal();
    syncVideo();
  }
  loadMedia(item);
}

function stepProject(change) {
  if (!current.id) return;
  const index = (projects.indexOf(current) + change + projects.length) % projects.length;
  openProject(projects[index]);
}
find("dialog .prev").onclick = () => stepProject(-1);
find("dialog .next").onclick = () => stepProject(1);

// The blurred reel plays independently of the selected photo.
const background = find("#background");
const motion = find("#motion");
const queue = (profile.backgroundVideos || []).filter(Boolean);
let paused = reduced.matches;
let visible = false;
let clip = 0;
let failures = 0;

function updateMotion() {
  const label = paused ? "Play background video" : "Pause background video";
  motion.title = label;
  motion.setAttribute("aria-label", label);
  motion.classList.toggle("paused", paused);
  find(".screen").classList.toggle("paused", paused);
}

// Stop decoding when the visitor is looking at another section.
function syncVideo() {
  const stop = paused || !visible || document.hidden || viewer.open;
  if (stop || !queue.length || failures >= queue.length) {
    background.pause();
    return;
  }
  if (!background.getAttribute("src")) background.src = queue[clip];
  background.muted = true;
  background.play().catch(error => {
    // Autoplay can be blocked on a phone in low power mode.
    if (error.name === "NotAllowedError") {
      paused = true;
      updateMotion();
    }
  });
}

function nextClip() {
  clip = (clip + 1) % queue.length;
  background.src = queue[clip];
  syncVideo();
}
background.onended = nextClip;
background.onplaying = () => failures = 0;
background.onerror = () => {
  // Skip a broken file once. Don't retry a broken list forever.
  if (++failures < queue.length) nextClip();
  else {
    motion.hidden = true;
    background.hidden = true;
  }
};
const pad = n => String(n).padStart(2, "0");
background.ontimeupdate = () => {
  const t = Math.floor(background.currentTime);
  find("#timecode").textContent = [Math.floor(t / 3600), Math.floor(t / 60) % 60, t % 60].map(pad).join(":");
};
motion.hidden = !queue.length;
motion.onclick = () => {
  paused = !paused;
  updateMotion();
  syncVideo();
};
reduced.addEventListener("change", () => {
  paused = reduced.matches;
  updateMotion();
  syncVideo();
});
updateMotion();
document.addEventListener("visibilitychange", syncVideo);
const homeObserver = new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  syncVideo();
});
homeObserver.observe(find("#home"));

// Fall back to the original if the smaller file was removed.
function loadCover(image, item) {
  if (item.preview) {
    image.onerror = () => {
      image.onerror = null;
      image.src = item.cover;
    };
  }
  image.src = item.preview || item.cover;
}

function startHome() {
  const slides = profile.featured.map(id => projects.find(item => item.id === id)).filter(Boolean);
  if (!slides.length) slides.push(...projects);

  const still = find("#openStill");
  const thumbs = find(".thumbnails");
  let index = 0;
  find("#play").hidden = !profile.showreel;
  find("#play").onclick = () => openProject({
    title: "Showreel", video: profile.showreel, captions: profile.showreelCaptions
  });
  find(".controls").hidden = !slides.length;
  still.disabled = !slides.length;
  if (!slides.length) return;
  find(".controls .steps").hidden = slides.length === 1;

  // Show a static backdrop if the MP4 is missing or motion is off.
  find(".backdrop").style.backgroundImage = 'url("' + (slides[0].preview || slides[0].cover) + '")';
  function show(number) {
    index = (number + slides.length) % slides.length;
    const item = slides[index];
    [...still.children].forEach((image, i) => {
      image.classList.toggle("active", i === index);
      thumbs.children[i].setAttribute("aria-pressed", i === index);
    });
    still.setAttribute("aria-label", "Open " + item.title);
    find("#details").textContent = item.section + "  /  " + item.year;
    find("#title").textContent = item.title;
    find("#count").textContent = pad(index + 1) + " / " + pad(slides.length);
    const selected = thumbs.children[index];
    thumbs.scrollLeft = selected.offsetLeft - (thumbs.clientWidth - selected.offsetWidth) / 2;
  }

  slides.forEach((item, i) => {
    const image = new Image();
    image.alt = item.alt;
    if (i === 0) image.fetchPriority = "high";
    loadCover(image, item);
    image.style.objectPosition = item.focus || "center";
    still.append(image);
    const thumb = document.createElement("button");
    thumb.setAttribute("aria-label", "Show " + item.title);
    const small = new Image();
    small.alt = "";
    loadCover(small, item);
    thumb.append(small);
    thumb.onclick = () => show(i);
    thumbs.append(thumb);
  });
  find(".controls .prev").onclick = () => show(index - 1);
  find(".controls .next").onclick = () => show(index + 1);
  find(".caption").onclick = still.onclick = () => openProject(slides[index]);

  // Swiping changes the still. A vertical swipe scrolls normally.
  let start;
  still.ontouchstart = e => start = e.touches[0];
  still.ontouchend = e => {
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      if (e.cancelable) e.preventDefault();
      show(index + (dx < 0 ? 1 : -1));
    }
  };
  show(0);

  // Fit a longer name when the sidebar changes width.
  const name = find("h1");
  function fitName() {
    name.style.fontSize = "";
    const width = still.clientWidth * .86;
    if (name.offsetWidth > width) {
      const size = parseFloat(getComputedStyle(name).fontSize);
      name.style.fontSize = size * width / name.offsetWidth + "px";
    }
  }
  document.fonts.ready.then(fitName);
  new ResizeObserver(fitName).observe(still);
}
startHome();

document.addEventListener("keydown", e => {
  // Keep the seek keys available for videos.
  if (e.target.matches("video, iframe") || e.altKey || e.metaKey || e.ctrlKey) return;
  if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
  const step = e.key === "ArrowLeft" ? -1 : 1;
  if (viewer.open) stepProject(step);
  else if (find("#navigation a[aria-current]").hash === "#home" && !document.body.classList.contains("drawer")) {
    find(step === 1 ? ".controls .next" : ".controls .prev").click();
  }
});
