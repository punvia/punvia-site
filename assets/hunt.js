// The page's own little hunt: five explorers hide on punvia.com, like the hidden things in Peekaboo Trail.
// Nothing is stored or sent anywhere; reloading the page starts the hunt again.
(function () {
  const card = document.getElementById("hunt");
  const tab = document.getElementById("hunt-tab");
  if (!card || !tab) return;
  const hiders = Array.from(document.querySelectorAll(".hider"));
  const done = card.querySelector(".hunt-done");
  const total = hiders.length;
  let found = 0;
  let dismissed = false;

  function left() { return total - found; }
  function updateTab() { tab.querySelector("span").textContent = left(); }

  // The card pops up, then tucks itself away into a small button so it never sits over the page.
  let tuck = null;
  function show(stay) {
    card.classList.remove("away"); tab.hidden = true;
    clearTimeout(tuck);
    if (!stay) tuck = setTimeout(collapse, 7000);
  }
  function collapse() {
    if (card.matches(":hover, :focus-within")) { tuck = setTimeout(collapse, 3000); return; }
    card.classList.add("away");
    if (left() > 0) { updateTab(); tab.hidden = false; }
  }
  function hide() { dismissed = true; clearTimeout(tuck); collapse(); }

  card.querySelector(".hunt-close").addEventListener("click", hide);
  tab.addEventListener("click", () => { dismissed = false; show(true); });

  // Bring the card in once the visitor starts looking around.
  let shown = false;
  function maybeShow() {
    if (shown || dismissed) return;
    if (window.scrollY > 240) { shown = true; show(); window.removeEventListener("scroll", maybeShow); }
  }
  window.addEventListener("scroll", maybeShow, { passive: true });
  setTimeout(() => { if (!shown && !dismissed) { shown = true; show(); } }, 6000);
  // On phones the card would cover too much, so the hunt starts as the small button.
  if (window.matchMedia("(max-width: 680px)").matches) {
    shown = true; window.removeEventListener("scroll", maybeShow);
    setTimeout(() => { updateTab(); tab.hidden = false; }, 1500);
  }

  function confetti() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = document.createElement("div");
    box.className = "confetti";
    const colors = ["#EF765A", "#FFC94D", "#67B86A", "#8CC6EC", "#8A6CCB"];
    for (let i = 0; i < 90; i++) {
      const p = document.createElement("i");
      p.style.left = Math.random() * 100 + "vw";
      p.style.background = colors[i % colors.length];
      p.style.animationDelay = Math.random() * 0.7 + "s";
      p.style.transform = "rotate(" + Math.random() * 360 + "deg)";
      box.appendChild(p);
    }
    document.body.appendChild(box);
    setTimeout(() => box.remove(), 3800);
  }

  hiders.forEach((h) => {
    h.addEventListener("click", () => {
      if (h.classList.contains("found")) return;
      h.classList.add("found");
      h.setAttribute("aria-label", h.dataset.name + ", found!");
      found++;
      const slot = card.querySelector('.hunt-list li[data-id="' + h.dataset.id + '"]');
      if (slot) slot.classList.add("got");
      updateTab();
      if (left() === 0) {
        card.classList.add("complete");
        done.textContent = "You found them all! Now picture 90 painted levels of this.";
        tab.hidden = true;
        show(true);
        confetti();
      } else {
        done.textContent = h.dataset.name + " found! " + left() + " to go.";
        show();
      }
    });
  });
})();
