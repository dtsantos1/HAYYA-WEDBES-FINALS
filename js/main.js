/* Menu, search, topic tabs, and scroll-in motion. */
(function () {
  var header = document.getElementById("site-header");
  var toggle = document.querySelector(".menu-toggle");
  var menuQuery = window.matchMedia("(max-width: 800px)");

  function setMenu(open) {
    if (!header || !toggle) return;
    header.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      setMenu(!header.classList.contains("is-open"));
    });
  }

  document.addEventListener("click", function (event) {
    if (!header || !header.classList.contains("is-open")) return;
    if (!header.contains(event.target)) setMenu(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") setMenu(false);
  });

  header && header.addEventListener("click", function (event) {
    if (event.target.closest(".nav-menu a")) setMenu(false);
  });

  /* The desktop bar already shows the links, so the button is only a menu on phones. */
  function syncMenuButton() {
    if (!toggle) return;
    var phone = menuQuery.matches;
    toggle.tabIndex = phone ? 0 : -1;
    toggle.setAttribute("aria-hidden", phone ? "false" : "true");
    if (!phone) setMenu(false);
  }
  syncMenuButton();
  menuQuery.addEventListener("change", syncMenuButton);

  var form = document.querySelector(".search");
  var note = document.getElementById("search-note");
  if (form && note) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var query = form.querySelector("input").value.trim();
      note.textContent = query
        ? "No results yet for “" + query + "”."
        : "Type a word to search.";
    });
  }

  var tabs = document.querySelectorAll(".tab");
  var title = document.getElementById("explore-title");
  var panel = document.getElementById("explore");
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (item) {
        var active = item === tab;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", active ? "true" : "false");
      });
      if (title) title.textContent = tab.getAttribute("data-title");
      if (panel) panel.setAttribute("aria-labelledby", tab.id);
    });
  });

  var sections = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    sections.forEach(function (section) { section.classList.add("is-in"); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.18 });

  sections.forEach(function (section) { observer.observe(section); });
})();
