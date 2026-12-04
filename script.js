// Kido Cartoon — script.js
// Only job: highlight today's row in the weekly schedule (using Pakistan time).
(function () {
  "use strict";
  try {
    var today = new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      timeZone: "Asia/Karachi"
    }).format(new Date());

    var rows = document.querySelectorAll(".week li");
    for (var i = 0; i < rows.length; i++) {
      if (rows[i].getAttribute("data-day") === today) {
        rows[i].classList.add("is-today");
      }
    }
  } catch (e) {
    // If anything fails, the schedule simply shows without a highlight.
  }
})();
