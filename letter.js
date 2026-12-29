find("#portrait").src = profile.portrait;
find("#portrait").alt = profile.portraitAlt;
profile.bio.forEach(line => {
  const paragraph = document.createElement("p");
  paragraph.textContent = line;
  find("#story").append(paragraph);
});
find("#note").textContent = profile.note;
find("#email").textContent = profile.email;
// Only use mailto if an email address has been added.
if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(profile.email)) {
  find("#email").href = "mailto:" + profile.email;
} else {
  find("#email").tabIndex = -1;
}
for (const [name, url] of Object.entries(profile.links)) {
  if (!url.startsWith("https://")) continue;
  const link = document.createElement("a");
  link.href = url;
  link.textContent = name;
  find("#socials").append(link);
}

const contact = find("#connect");
const desk = find(".desk");
const pocket = find(".pocket");
const paper = find(".paper");
const flap = find(".flap");
const clamp = value => Math.max(0, Math.min(1, value));
const short = matchMedia("(max-height: 560px)");

function openLetter() {
  const room = contact.offsetHeight - desk.offsetHeight;
  const progress = reduced.matches || short.matches || !room ? 1 :
    clamp(-contact.getBoundingClientRect().top / room);

  // Fold the flap back first. Then slide the paper up.
  const fold = clamp(progress / .38);
  const lift = clamp((progress - .29) / .65);
  const open = lift > .87;
  flap.style.transform = "rotateX(" + (-179 * fold) + "deg)";
  flap.style.zIndex = fold > .5 ? 0 : 3;
  paper.style.transform = "translateY(" + (-91 * lift) + "%)";
  find(".envelope").style.transform = "translateY(" + (lift * 26) + "%)";
  find(".hint").style.opacity = 1 - clamp(progress * 4);
  // Hidden links shouldn't get keyboard focus.
  paper.inert = lift < .12;
  pocket.classList.toggle("revealing", lift >= .12);
  pocket.setAttribute("aria-expanded", open);
  pocket.setAttribute("aria-label", open ? "Close contact letter" : "Open contact letter");
  pocket.disabled = reduced.matches || short.matches;
  if (open && focusEmail) {
    find("#email").focus({preventScroll: true});
    focusEmail = false;
  }
}

let focusEmail = false;
pocket.onclick = event => {
  const closing = pocket.getAttribute("aria-expanded") === "true";
  focusEmail = !closing && event.detail === 0;
  // Scroll to the end of this section, or back to the flap.
  contact.scrollIntoView({block: closing ? "start" : "end", behavior: "smooth"});
};
addEventListener("scroll", openLetter, {passive: true});
addEventListener("resize", openLetter);
reduced.addEventListener("change", openLetter);
openLetter();
