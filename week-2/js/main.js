(() => {
  const root = document.documentElement;
  const themeBtn = document.querySelector("[data-theme-toggle]");
  const filterBtns = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll("course-card");

  const stored = localStorage.getItem("course-theme");
  if (stored === "dark" || stored === "light") {
    root.setAttribute("data-theme", stored);
  }

  const updateThemeLabel = () => {
    if (!themeBtn) return;
    const isDark = root.getAttribute("data-theme") === "dark";
    themeBtn.setAttribute("aria-pressed", String(isDark));
    themeBtn.querySelector("[data-theme-label]").textContent = isDark
      ? "Light mode"
      : "Dark mode";
    themeBtn.querySelector("[data-theme-icon]").textContent = isDark ? "☀" : "☾";
  };

  themeBtn?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("course-theme", next);
    updateThemeLabel();
  });

  updateThemeLabel();

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const level = btn.getAttribute("data-filter");

      filterBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      cards.forEach((card) => {
        const cardLevel = (card.getAttribute("level") || "").toLowerCase();
        const match =
          level === "all" || cardLevel === level.toLowerCase();
        card.classList.toggle("is-hidden", !match);
      });
    });
  });
})();
