// The smaller photo goes on the first page on phones.
for (const photo of document.querySelectorAll("#portrait, .small-photo")) {
  photo.src = profile.portrait;
  photo.alt = profile.portraitAlt;
}
fill("[data-city]", profile.city);
for (const line of profile.bio) {
  const paragraph = document.createElement("p");
  paragraph.textContent = line;
  find("#story").append(paragraph);
}

// Reuse the first three stills for the film behind the print.
const strip = find(".negatives");
const shots = [...document.querySelectorAll("#openStill img")].slice(0, 3);
strip.hidden = !shots.length;
for (const shot of shots) {
  const photo = new Image();
  photo.alt = "";
  photo.src = shot.src;
  strip.append(photo);
}

find("#note").textContent = profile.note;
find("#email").textContent = profile.email;
if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(profile.email)) {
  find("#email").href = "mailto:" + profile.email;
}

// Skip empty links. Use the same player as the landing page.
for (const [name, url] of Object.entries(profile.links || {})) {
  if (!url.startsWith("https://")) continue;
  const link = document.createElement("a");
  link.href = url;
  link.textContent = name;
  find("#socials").append(link);
}
find("#watchReel").hidden = !profile.showreel;
find("#watchReel").onclick = () => find("#play").click();

const about = find("#about");
const folder = find(".folder");
const cover = find(".cover");
const papers = find("#papers");
const closeFile = find("#shut");
const tabs = [...folder.querySelectorAll(".tabs a")];
let pinned = false;
let hoverTimer;
let closeTimerFile;
let waitForExit = false;

// Don't let Tab reach a page behind the cover.
function openFile(keepOpen) {
  clearTimeout(hoverTimer);
  hoverTimer = null;
  clearTimeout(closeTimerFile);
  pinned = keepOpen;
  folder.classList.add("open");
  cover.setAttribute("aria-expanded", "true");
  if (document.activeElement === cover) cover.blur();
  cover.tabIndex = -1;
  cover.setAttribute("aria-hidden", "true");
  papers.inert = false;
  find(".inside").inert = false;
  highlight();
}

function shutFile() {
  clearTimeout(hoverTimer);
  hoverTimer = null;
  clearTimeout(closeTimerFile);
  pinned = false;
  waitForExit = folder.matches(":hover");
  folder.classList.remove("open");
  cover.setAttribute("aria-expanded", "false");
  cover.removeAttribute("aria-hidden");
  cover.tabIndex = 0;
  if (folder.contains(document.activeElement)) cover.focus({preventScroll: true});
  papers.inert = true;
  find(".inside").inert = true;
  highlight();
}

// Only start the timer when the mouse actually moves over the cover.
cover.onpointermove = event => {
  if (event.pointerType !== "mouse" || reduced.matches) return;
  if (waitForExit || hoverTimer || !papers.inert) return;
  hoverTimer = setTimeout(() => openFile(false), 240);
};
cover.onpointerleave = () => {
  clearTimeout(hoverTimer);
  hoverTimer = null;
};

function leaveFile() {
  clearTimeout(hoverTimer);
  hoverTimer = null;
  waitForExit = false;
  if (pinned || papers.inert) return;
  closeTimerFile = setTimeout(() => {
    if (!pinned && !folder.querySelector(":focus-visible")) shutFile();
    waitForExit = false;
  }, 500);
}

// The cover moves under the cursor. Count both halves as one area.
folder.onpointerenter = () => clearTimeout(closeTimerFile);
folder.onpointerleave = leaveFile;
about.onpointerleave = () => waitForExit = false;
cover.onclick = event => {
  openFile(true);
  if (!event.detail) closeFile.focus({preventScroll:true});
};
find(".inside").onclick = () => openFile(true);
papers.addEventListener("click", event => {
  if (!event.target.closest("#shut")) pinned = true;
});
closeFile.onclick = shutFile;
document.addEventListener("keydown", event => {
  if (event.key !== "Escape" || viewer.open || papers.inert) return;
  if (about.getBoundingClientRect().top < innerHeight && !bar.contains(event.target)) shutFile();
});

// Keep old #connect bookmarks working.
function showTab(hash, open = true) {
  for (const tab of tabs) {
    const selected = tab.hash === hash;
    if (selected) tab.setAttribute("aria-current", "page");
    else tab.removeAttribute("aria-current");
    const page = find(tab.hash === "#about" ? "#bio" : tab.hash);
    page.hidden = !selected;
  }
  if (open) openFile(true);
  else shutFile();
}

document.addEventListener("click", event => {
  const link = event.target.closest("a");
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (!tabs.some(tab => tab.hash === link.getAttribute("href"))) return;
  event.preventDefault();
  if (location.hash !== link.hash) history.pushState(null, "", link.hash);
  // About in the top bar goes to the cover. The paper tabs open the file.
  const fromTab = link.closest(".tabs");
  showTab(link.hash, fromTab || link.hash !== "#about");
  if (!fromTab) {
    about.focus({preventScroll: true});
    about.scrollIntoView({behavior: reduced.matches ? "instant" : "smooth"});
  }
});

// Only restore a page if the address points to this folder.
function restoreTab() {
  if (!tabs.some(tab => tab.hash === location.hash)) return;
  showTab(location.hash, location.hash !== "#about");
  about.scrollIntoView({behavior: "instant"});
}
addEventListener("hashchange", restoreTab);
// Loading a large photo shouldn't shut a file the visitor just opened.
addEventListener("load", () => {
  if (location.hash === "#about" && papers.inert) about.scrollIntoView({behavior: "instant"});
});
restoreTab();
