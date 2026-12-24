(() => {
  const root = document.documentElement;
  const themeBtn = document.querySelector("[data-theme-toggle]");
  const themeLabel = themeBtn.querySelector("[data-theme-label]");
  const themeIcon = themeBtn.querySelector("[data-theme-icon]");

  const applyTheme = (theme) => {
    const isDark = theme === "dark";
    root.setAttribute("data-theme", theme);
    themeLabel.textContent = isDark ? "Light mode" : "Dark mode";
    themeIcon.textContent = isDark ? "☀" : "☾";
  };

  themeBtn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("portal-theme", next);
  });

  applyTheme(localStorage.getItem("portal-theme") === "dark" ? "dark" : "light");
})();
