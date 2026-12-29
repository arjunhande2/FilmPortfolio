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
    <div class="description" hidden>
      <p></p>
      <span class="label"></span>
    </div>`;
  const frame = entry.querySelector(".frame");
  const image = frame.querySelector("img");
  loadCover(image, item);
  image.alt = item.alt;
  image.style.objectPosition = item.focus || "center";
  frame.classList.toggle("has-video", !!item.video);
  frame.setAttribute("aria-label", (item.video ? "Play " : "View ") + item.title);
  entry.querySelector(".name").textContent = item.title;
  entry.querySelector(".year").textContent = item.year;
  entry.querySelector(".name").onclick = frame.onclick = () => openProject(item);

  const button = entry.querySelector(".more");
  const panel = entry.querySelector(".description");
  panel.id = "details-" + item.id;
  panel.querySelector("p").textContent = item.description || item.alt;
  panel.querySelector(".label").textContent = item.credit || "";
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
