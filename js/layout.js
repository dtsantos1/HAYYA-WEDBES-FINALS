/* Shared header and footer. Include this script on every page. */
(function () {
  var menuIcon =
    '<svg class="icon-menu" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z"/></svg>';
  var closeIcon =
    '<svg class="icon-close" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.4 5 5 6.4 10.6 12 5 17.6 6.4 19 12 13.4 17.6 19 19 17.6 13.4 12 19 6.4 17.6 5 12 10.6z"/></svg>';
  var searchIcon =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16a6.47 6.47 0 0 0 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0A4.5 4.5 0 1 1 14 9.5 4.5 4.5 0 0 1 9.5 14z"/></svg>';

  var header = document.getElementById("site-header");
  if (header) {
    header.innerHTML =
      '<div class="nav-pill">' +
        '<form class="search" role="search">' +
          '<button class="icon-btn menu-toggle grow" type="button" aria-expanded="false" aria-controls="nav-menu" aria-label="Open menu">' +
            menuIcon + closeIcon +
          "</button>" +
          '<label class="sr-only" for="site-search">Search</label>' +
          '<input id="site-search" type="search" name="q" placeholder="Search" autocomplete="off">' +
          '<button class="icon-btn grow" type="submit" aria-label="Search">' + searchIcon + "</button>" +
          '<p class="search-note" id="search-note" role="status"></p>' +
        "</form>" +
        '<nav id="nav-menu" class="nav-menu" aria-label="Primary">' +
          '<a class="grow" href="about.html">About</a>' +
          '<a class="grow" href="services.html">Services</a>' +
          '<a class="grow" href="contact.html">Contact Us</a>' +
        "</nav>" +
        '<img class="avatar" src="images/generic-avatar.svg" alt="Profile">' +
      "</div>";
  }

  var footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML =
      '<p class="footer-brand">Welcome to Qatar</p>' +
      '<nav aria-label="Footer">' +
        '<a class="grow" href="about.html">About</a>' +
        '<a class="grow" href="services.html">Services</a>' +
        '<a class="grow" href="contact.html">Contact Us</a>' +
      "</nav>";
  }
})();
