/* Switches between the Destination panel and the Food panel. */
(function () {
  var canvas = document.querySelector(".canvas");
  var tabs = document.querySelectorAll(".tab");
  var destination = document.getElementById("explore");
  var food = document.getElementById("food");
  if (!canvas || !tabs.length || !destination || !food) return;

  function show(tab) {
    var showFood = tab.id === "tab-food";

    destination.hidden = showFood;
    food.hidden = !showFood;
    canvas.classList.toggle("is-food", showFood);

    tabs.forEach(function (t) {
      var on = t === tab;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
    });

    if (showFood) {
      food.classList.remove("is-showing");
      void food.offsetWidth; /* restarts the fade-in */
      food.classList.add("is-showing");
    }
  }

  tabs.forEach(function (t) {
    t.addEventListener("click", function () {
      show(t);
    });
  });
})();
