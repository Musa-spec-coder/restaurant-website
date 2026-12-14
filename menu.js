(function () {
  "use strict";

  var filterButtons = document.querySelectorAll(".menu-filter__btn");
  var rows = document.querySelectorAll(".menu-table__row");
  var emptyMessage = document.getElementById("menu-empty");

  function applyFilter(category) {
    var visibleCount = 0;

    rows.forEach(function (row) {
      var matches = category === "all" || row.dataset.category === category;
      var toggle = row.querySelector(".menu-table__toggle");
      var details = row.nextElementSibling;
      var isOpen = toggle.getAttribute("aria-expanded") === "true";

      row.hidden = !matches;
      details.hidden = !(matches && isOpen);

      if (matches) {
        visibleCount++;
      }
    });

    emptyMessage.hidden = visibleCount !== 0;

    filterButtons.forEach(function (button) {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.filter === category),
      );
    });
  }

  function toggleDetails(row) {
    var toggle = row.querySelector(".menu-table__toggle");
    var details = row.nextElementSibling;
    var willOpen = toggle.getAttribute("aria-expanded") !== "true";

    toggle.setAttribute("aria-expanded", String(willOpen));
    details.hidden = !willOpen;
  }

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      applyFilter(button.dataset.filter);
    });
  });

  rows.forEach(function (row) {
    row.addEventListener("click", function () {
      toggleDetails(row);
    });
  });
})();
