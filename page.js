// With scripts disabled the same links open the original figures directly.
document.querySelectorAll("[data-figure]").forEach(link => {
  const dialog = document.getElementById(link.dataset.figure);
  if (!dialog?.showModal) return;
  link.setAttribute("aria-haspopup", "dialog");
  link.setAttribute("aria-controls", dialog.id);
  link.addEventListener("click", event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    dialog.showModal();
  });
});
document.querySelectorAll("dialog").forEach(dialog => {
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
});

const nav = [...document.querySelectorAll(".navlinks a")];
const sections = nav.map(link => document.querySelector(link.hash));
function highlight() {
  const end = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const line = Math.min(window.innerHeight * 0.34, 220);
  let active = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= line) active = i;
  });
  if (end) {
    // Several anchors can share the final scroll position on a tall display.
    const requested = nav.findIndex(link => link.hash === window.location.hash);
    const headerHeight = document.querySelector("header").offsetHeight;
    active = requested >= 0 && sections[requested].getBoundingClientRect().top >= headerHeight - 2
      ? requested : nav.length - 1;
  }
  nav.forEach((link, i) => {
    if (i === active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", highlight, {passive:true});
window.addEventListener("resize", highlight);
window.addEventListener("hashchange", highlight);
highlight();
