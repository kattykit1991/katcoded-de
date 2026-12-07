export type Theme = "cozy" | "dark";

export const themeStorageKey = "katcoded-theme";

// Farbwahl vor dem ersten Paint. Ohne gültigen Wert bleibt der HTML-Standard aktiv.
export const themeBootstrap = `try {
  const savedTheme = localStorage.getItem(${JSON.stringify(themeStorageKey)});
  if (savedTheme === "cozy" || savedTheme === "dark") {
    document.documentElement.dataset.katTheme = savedTheme;
  }
} catch {}`;
