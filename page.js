// Native links still open each original figure when dialogs are unavailable.
for (const link of document.querySelectorAll("[data-figure]")) {
  const dialog = document.getElementById(link.dataset.figure);
  if (!dialog?.showModal) continue;
  link.setAttribute("aria-haspopup", "dialog");
  link.setAttribute("aria-controls", dialog.id);
  link.addEventListener("click", event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    dialog.showModal();
  });
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
}

// Keep readers at the same section when switching languages.
const languageLink = document.querySelector(".language-switch");
const otherPage = languageLink.getAttribute("href");
const sections = [...document.querySelectorAll("main section[id]")];
const header = document.querySelector(".site-header");
function syncAnchor() {
  // Fragment navigation can finish after the HTML has loaded.
  const hash = sections.some(section => "#" + section.id === location.hash) ? location.hash : "";
  languageLink.setAttribute("href", otherPage + hash);
}
function syncReadingPosition() {
  const headerBottom = header.getBoundingClientRect().bottom;
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  const requested = sections.find(section => "#" + section.id === location.hash);
  const section = sections.filter(item => item.getBoundingClientRect().top <= headerBottom + 80).pop();
  let hash = window.scrollY < 5 || !section ? "" : "#" + section.id;
  if (atBottom && window.scrollY > 5) hash = requested && requested.getBoundingClientRect().top >= headerBottom - 1
    ? location.hash : "#contact";
  if (languageLink.hash !== hash) languageLink.setAttribute("href", otherPage + hash);
}
syncAnchor();
window.addEventListener("hashchange", syncAnchor);
let scrollTimer;
window.addEventListener("scroll", () => {
  clearTimeout(scrollTimer);
  scrollTimer = setTimeout(syncReadingPosition, 120);
}, {passive:true});
