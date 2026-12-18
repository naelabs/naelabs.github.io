// Opens and closes the menu on phones, runs the app preview on the home
// page, and puts the current year in the footer.
(function () {
  var button = document.querySelector(".menu-button");
  var nav = document.getElementById("site-nav");
  if (button && nav) {
    button.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      button.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // ------------------------------------------------------- App preview
  var phone = document.querySelector("[data-phone]");
  if (!phone) return;

  // The tabs at the bottom switch between the four screens.
  var tabs = phone.querySelectorAll("[data-tab]");
  var views = phone.querySelectorAll("[data-view]");

  function showTab(name) {
    tabs.forEach(function (t) {
      var on = t.getAttribute("data-tab") === name;
      t.classList.toggle("on", on);
      t.setAttribute("aria-pressed", on ? "true" : "false");
    });
    views.forEach(function (v) {
      var on = v.getAttribute("data-view") === name;
      v.classList.toggle("is-active", on);
      if (on) v.scrollTop = 0;
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      showTab(tab.getAttribute("data-tab"));
    });
  });

  // "See all" and "Summary" on Home jump to those tabs.
  phone.querySelectorAll(".ap-link").forEach(function (link) {
    var text = link.textContent.toLowerCase();
    var target = text.indexOf("summary") !== -1 ? "summary" : "transactions";
    link.style.cursor = "pointer";
    link.addEventListener("click", function () {
      showTab(target);
    });
  });

  // The eye buttons blur or show all amounts, like in the app.
  var eyes = phone.querySelectorAll("[data-hide-toggle]");
  eyes.forEach(function (eye) {
    eye.addEventListener("click", function () {
      var hidden = phone.classList.toggle("hide-amounts");
      eyes.forEach(function (e) {
        e.setAttribute("aria-label", hidden ? "Show amounts" : "Hide amounts");
      });
    });
  });

  // Transactions: the type button cycles All types, Money in, Money out.
  var typeButton = phone.querySelector("[data-type-filter]");
  var count = phone.querySelector("[data-tx-count]");
  var types = [
    { show: "all", label: "All types" },
    { show: "in", label: "Money in" },
    { show: "out", label: "Money out" }
  ];
  var typeIndex = 0;
  if (typeButton) {
    typeButton.addEventListener("click", function () {
      typeIndex = (typeIndex + 1) % types.length;
      var type = types[typeIndex];
      typeButton.innerHTML =
        type.label + ' <span class="ap-caret">&#8964;</span>';
      typeButton.classList.toggle("is-on", type.show !== "all");
      var shown = 0;
      phone.querySelectorAll(".ap-day").forEach(function (day) {
        var visible = 0;
        day.querySelectorAll("[data-dir]").forEach(function (row) {
          var match =
            type.show === "all" || row.getAttribute("data-dir") === type.show;
          row.hidden = !match;
          if (match) visible++;
        });
        day.hidden = visible === 0;
        shown += visible;
      });
      if (count) {
        count.textContent =
          shown + (shown === 1 ? " transaction" : " transactions");
      }
    });
  }

  // Summary: Money out or Money in.
  var segButtons = phone.querySelectorAll("[data-seg-btn]");
  segButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var which = btn.getAttribute("data-seg-btn");
      segButtons.forEach(function (b) {
        b.classList.toggle("is-on", b === btn);
      });
      phone.querySelectorAll("[data-seg-panel]").forEach(function (panel) {
        panel.hidden = panel.getAttribute("data-seg-panel") !== which;
      });
    });
  });
})();
