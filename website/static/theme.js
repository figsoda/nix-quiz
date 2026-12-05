const themeKey = "nix-quiz-theme";
const style = document.documentElement.style;

try {
  const saved = localStorage.getItem(themeKey);
  if (saved === "light" || saved === "dark") {
    style.colorScheme = saved;
  }
} catch {}

document.addEventListener("DOMContentLoaded", () => {
  const button = document.querySelector("#theme");
  const systemDark = matchMedia("(prefers-color-scheme: dark)");

  button.addEventListener("click", () => {
    style.colorScheme = nextTheme();
    try {
      localStorage.setItem(themeKey, style.colorScheme);
    } catch {}
    updateButton();
  });

  systemDark.addEventListener("change", updateButton);
  updateButton();

  function updateButton() {
    const theme = nextTheme();
    const label = `use ${theme} mode`;
    button.dataset.theme = theme;
    button.setAttribute("aria-label", label);
    button.title = label;
  }

  function nextTheme() {
    const active = style.colorScheme || (systemDark.matches ? "dark" : "light");
    return active === "dark" ? "light" : "dark";
  }
});
