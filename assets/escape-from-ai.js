(function () {
  var statuses = [
    "Machine coverage: 0%",
    "Notifications: none",
    "Agents running: 0",
    "Cervezas: frías",
    "Sips taken: many",
    "Lime: in the bottle",
    "Tide: coming in",
    "Meetings: cancelled forever",
  ];
  var statusEl = document.getElementById("escape-status");
  var scene = document.getElementById("escape-scene");
  var cheers = document.getElementById("escape-cheers");
  var index = 0;

  setInterval(function () {
    index = (index + 1) % statuses.length;
    statusEl.textContent = statuses[index];
  }, 3200);

  cheers.addEventListener("click", function () {
    scene.classList.remove("is-sipping");
    void scene.getBoundingClientRect();
    scene.classList.add("is-sipping");
  });

  scene.addEventListener("animationend", function (event) {
    if (event.target.classList.contains("escape-bottle-left")) {
      scene.classList.remove("is-sipping");
    }
  });
})();
