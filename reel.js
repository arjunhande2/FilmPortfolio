// Keep the order in portfolio.js within each section.
const sections = [...document.querySelectorAll(".film section")];
const links = [...document.querySelectorAll(".categories a")];

projects.forEach(item => {
  const frame = document.createElement("button");
  frame.className = "frame";
  frame.innerHTML = `
    <img loading="lazy" alt="">
    <span class="info"><span class="name"></span><span class="label"></span></span>`;
  const image = frame.querySelector("img");
  image.src = item.cover;
  image.alt = item.alt;
  image.style.objectPosition = item.focus || "center";
  frame.querySelector(".name").textContent = item.title;
  frame.querySelector(".label").textContent = item.year + (item.video ? "  /  Play" : "  /  View");
  frame.onclick = () => openProject(item);
  document.getElementById(item.section).append(frame);
});

const wheel = find(".wheel");
const feed = find(".feed");
const length = find("#tail").getTotalLength();
feed.style.strokeDasharray = length;
function windFilm() {
  // Move the loose end at the same rate as the rim.
  const distance = scrollY * .48;
  const radius = wheel.offsetWidth / 2;
  if (!reduced.matches && radius) {
    wheel.style.transform = "rotate(" + distance / radius + "rad)";
    const travel = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight);
    feed.style.strokeDashoffset = length * .65 * (1 - travel);
    find(".holes").style.strokeDashoffset = -distance;
    find(".frames").style.strokeDashoffset = -distance;
  } else {
    feed.style.strokeDashoffset = 0;
  }

  // Update the category even when the visitor skips a section.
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
