(() => {
  const form = document.getElementById("linea-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
    });
  }

  document.querySelectorAll(".ep-card__collapse").forEach((collapse) => {
    const bodyId = collapse.getAttribute("aria-controls");
    const body = bodyId ? document.getElementById(bodyId) : null;
    if (!body) return;

    collapse.addEventListener("click", () => {
      const open = collapse.getAttribute("aria-expanded") === "true";
      collapse.setAttribute("aria-expanded", String(!open));
      body.hidden = open;
    });
  });

  const help = document.getElementById("eventos-help");
  if (!help) return;

  help.addEventListener("click", (event) => {
    event.preventDefault();
    const open = help.getAttribute("aria-expanded") === "true";
    help.setAttribute("aria-expanded", String(!open));
  });

  document.addEventListener("click", (event) => {
    if (!help.contains(event.target)) {
      help.setAttribute("aria-expanded", "false");
    }
  });
})();
