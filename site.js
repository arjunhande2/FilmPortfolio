// Shared code for all three pages.
const find = selector => document.querySelector(selector);
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const initials = profile.name.trim().split(/\s+/).map(word => word[0]).slice(0, 2).join("");

// Use relative paths so it works in a GitHub project folder.
find("header").innerHTML = `
  <a href="index.html" class="logo" aria-label="Home"><img src="media/CY.jpg" alt="Home"></a>
  <nav aria-label="Main">
    <a class="home" href="index.html">Home</a>
    <a class="works" href="works.html">Works</a>
    <a class="about" href="about.html">About me</a>
  </nav>`;
find("header nav ." + document.body.className).setAttribute("aria-current", "page");
document.title = profile.name + " — " + document.title;

function fill(selector, value) {
  document.querySelectorAll(selector).forEach(item => item.textContent = value);
}
fill("[data-name]", profile.name);
fill("[data-role]", profile.role);
fill("[data-initials]", initials);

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
};

// Accept regular share links. Don't paste iframe code into the data file.
function getEmbed(source) {
  if (!source.startsWith("https://")) return "";
  const url = new URL(source);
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

function startHome() {
  const slides = profile.featured.map(id => projects.find(item => item.id === id)).filter(Boolean);
  if (!slides.length) slides.push(...projects);
  const bg = find(".backdrop");
  const thumbs = find(".thumbnails");
  let index = 0;

  // Keep the selected thumbnail in sync with the full size image.
  function show(number) {
    index = (number + slides.length) % slides.length;
    const item = slides[index];
    [...bg.children].forEach((image, i) => {
      image.classList.toggle("active", i === index);
      thumbs.children[i].setAttribute("aria-pressed", i === index);
    });
    find("#details").textContent = item.section + "  /  " + item.year;
    find("#title").textContent = item.title;
    const pad = n => String(n).padStart(2, "0");
    find("#count").textContent = pad(index + 1) + " / " + pad(slides.length);
    if (bg.dataset.ready) {
      if (!reduced.matches) bg.animate([{opacity: .58}, {opacity: 1}], 330);
    }
    bg.dataset.ready = "yes";
    const selected = thumbs.children[index];
    if (thumbs.scrollWidth > thumbs.clientWidth) {
      thumbs.scrollLeft = selected.offsetLeft - thumbs.offsetLeft - thumbs.clientWidth / 2 + selected.offsetWidth / 2;
    }
  }

  slides.forEach((item, i) => {
    const image = new Image();
    image.alt = "";
    if (i === 0) image.fetchPriority = "high";
    image.src = item.cover;
    image.style.objectPosition = item.focus || "center";
    bg.append(image);

    const thumb = document.createElement("button");
    thumb.setAttribute("aria-label", "Show " + item.title);
    thumb.append(image.cloneNode());
    thumb.onclick = () => show(i);
    thumbs.append(thumb);
  });

  find(".controls .prev").onclick = () => show(index - 1);
  find(".controls .next").onclick = () => show(index + 1);
  find(".caption").onclick = () => openProject(slides[index]);
  find("#play").hidden = !profile.showreel;
  find("#play").onclick = () => openProject({
    title: "Showreel", video: profile.showreel, captions: profile.showreelCaptions
  });

  // Let a vertical swipe pass through normally.
  let start;
  find(".screen").ontouchstart = e => start = e.touches[0];
  find(".screen").ontouchend = e => {
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) show(index + (dx < 0 ? 1 : -1));
  };
  show(0);

  // A longer name should still fit on one line.
  function fitName() {
    const name = find("h1");
    name.style.fontSize = "";
    const max = innerWidth * .83;
    if (name.offsetWidth > max) {
      name.style.fontSize = parseFloat(getComputedStyle(name).fontSize) * max / name.offsetWidth + "px";
    }
  }
  document.fonts.ready.then(fitName);
  addEventListener("resize", fitName);
}
if (find(".screen")) startHome();

document.addEventListener("keydown", e => {
  // Leave the video seek keys alone.
  if (e.target.matches("video, iframe") || e.altKey || e.metaKey || e.ctrlKey) return;
  if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
  const step = e.key === "ArrowLeft" ? -1 : 1;
  if (viewer.open) stepProject(step);
  else if (find(".screen")) find(step === 1 ? ".controls .next" : ".controls .prev").click();
});
