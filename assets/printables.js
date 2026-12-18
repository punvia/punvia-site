// The younger/older switch on the printables pages. The choice travels in the address (#older), so a link
// keeps it; nothing is stored or sent anywhere. Without this script both versions simply show.
(function () {
  const picks = document.querySelectorAll("[data-pick]");
  const links = document.querySelectorAll("a[data-keep]");
  function show(version) {
    document.body.dataset.version = version;
    picks.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.pick === version)); });
    links.forEach(function (a) { a.hash = version === "older" ? "older" : ""; });
  }
  function fromAddress() { show(location.hash === "#older" ? "older" : "younger"); }
  picks.forEach(function (b) {
    b.parentElement.hidden = false;
    b.addEventListener("click", function () {
      history.replaceState(null, "", b.dataset.pick === "older" ? "#older" : location.pathname + location.search);
      show(b.dataset.pick);
    });
  });
  window.addEventListener("hashchange", fromAddress);
  fromAddress();
})();
