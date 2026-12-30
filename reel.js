// Keep the order from portfolio.js within each section.
const sections = [...document.querySelectorAll(".film section")];
const links = [...document.querySelectorAll(".categories a")];

projects.forEach(item => {
  const section = sections.find(area => area.id === item.section);
  if (!section) return;
  const entry = document.createElement("article");
  // Use separate buttons so reading the description won't open the viewer.
  entry.innerHTML = `
    <button class="frame"><img loading="lazy" alt=""></button>
    <div class="info">
      <h4><button class="name"></button></h4>
      <span class="year"></span>
      <button class="more" aria-expanded="false">Details</button>
    </div>
    <div class="description" hidden></div>`;
  const frame = entry.querySelector(".frame");
  const image = frame.querySelector("img");
  loadCover(image, item);
  image.alt = item.alt;
  image.style.objectPosition = item.focus || "center";
  frame.classList.toggle("has-video", !!item.video);
  frame.setAttribute("aria-label", (item.video ? "Play " : "View ") + item.title);
  entry.querySelector(".name").textContent = item.title;
  entry.querySelector(".year").textContent = item.year;
  entry.querySelector(".name").onclick = frame.onclick = () => openProject(item, image);

  const button = entry.querySelector(".more");
  const panel = entry.querySelector(".description");
  panel.id = "details-" + item.id;
  describe(panel, item);
  button.setAttribute("aria-controls", panel.id);
  button.setAttribute("aria-label", "Details for " + item.title);
  button.onclick = () => {
    panel.hidden = !panel.hidden;
    button.setAttribute("aria-expanded", !panel.hidden);
    windFilm();
  };
  section.append(entry);
});

const wheel = find(".wheel");
const feed = find(".feed");
const tailLength = find("#tail").getTotalLength();
feed.style.strokeDasharray = tailLength;

function windFilm() {
  // Only count the distance scrolled in Works.
  const archive = find("#works").getBoundingClientRect();
  const range = Math.max(1, archive.height - innerHeight);
  const offset = Math.min(range, Math.max(0, -archive.top));
  const distance = offset * .48;
  const radius = wheel.offsetWidth / 2;
  if (!reduced.matches && radius) {
    wheel.style.transform = "rotate(" + distance / radius + "rad)";
    feed.style.strokeDashoffset = tailLength * .65 * (1 - offset / range);
    find(".holes").style.strokeDashoffset = -distance;
    find(".frames").style.strokeDashoffset = -distance;
  } else {
    feed.style.strokeDashoffset = 0;
  }

  let active = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= innerHeight * .48) active = i;
  });
  links.forEach((link, i) => {
    if (active === i) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
windFilm();
addEventListener("scroll", windFilm, {passive: true});
addEventListener("resize", windFilm);
reduced.addEventListener("change", windFilm);

// Match the outgoing shot to the round reel as it enters the viewport.
const splice = document.createElement("canvas");
splice.width = splice.height = 480;
splice.className = "splice";
splice.hidden = true;
wheel.after(splice);
let lastShot;
function spliceReel() {
  const rect = wheel.parentElement.getBoundingClientRect();
  const photo = find("#openStill .active");
  const shot = photo || background;
  const remaining = find("#works").getBoundingClientRect().top;
  const progress = (innerHeight - rect.top) / Math.max(1,Math.min(innerHeight*.36,innerHeight-rect.top+remaining));
  if (remaining <= 0 || reduced.matches || !rect.width || progress <= 0 || progress >= 1) {
    splice.hidden = true;
    lastShot = null;
    return;
  }
  if (lastShot !== shot) {
    const frame = grab(shot);
    if (!frame) return;
    const focus = subject(frame);
    const size = Math.min(frame.width,frame.height)*.65;
    splice.getContext("2d").drawImage(frame,focus.x*frame.width-size/2,
        focus.y*frame.height-size/2,size,size,0,0,480,480);
    lastShot = shot;
  }
  splice.hidden = progress >= .74;
  splice.style.transform = "scale(" + (1 + Math.max(0,.74-progress)*.55) + ")";
}
addEventListener("scroll", spliceReel, {passive:true});
addEventListener("resize", spliceReel);
reduced.addEventListener("change", spliceReel);
spliceReel();
