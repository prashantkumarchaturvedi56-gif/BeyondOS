
const THEME_KEY = "beyondos-theme-v1";
const CRT_KEY = "beyondos-crt-v1";

export const themes = {
  purple: {
    name: "Cyber Purple",
    accent: "#a855f7",
    light: "#d8b4fe",
    matrix: "#a855f7"
  },

  green: {
    name: "Matrix Green",
    accent: "#22c55e",
    light: "#86efac",
    matrix: "#22c55e"
  },

  cyan: {
    name: "Cyber Cyan",
    accent: "#22d3ee",
    light: "#a5f3fc",
    matrix: "#22d3ee"
  },

  red: {
    name: "Red Alert",
    accent: "#ef4444",
    light: "#fca5a5",
    matrix: "#ef4444"
  }
};

export function isValidTheme(theme) {
  return Object.prototype.hasOwnProperty.call(
    themes,
    theme
  );
}

export function loadTheme() {
  try {
    const saved = localStorage.getItem(
      THEME_KEY
    );

    return isValidTheme(saved)
      ? saved
      : "purple";
  } catch {
    return "purple";
  }
}

export function applyTheme(theme) {
  const selected = isValidTheme(theme)
    ? theme
    : "purple";

  document.documentElement.dataset.theme =
    selected;

  try {
    localStorage.setItem(
      THEME_KEY,
      selected
    );
  } catch {
    // Theme remains active for this session.
  }

  return selected;
}

export function loadCRT() {
  try {
    const saved = localStorage.getItem(
      CRT_KEY
    );

    if (saved === null) return true;

    return saved === "true";
  } catch {
    return true;
  }
}

export function applyCRT(enabled) {
  const value = Boolean(enabled);

  document.documentElement.dataset.crt =
    value ? "on" : "off";

  try {
    localStorage.setItem(
      CRT_KEY,
      String(value)
    );
  } catch {
    // Continue without persistent storage.
  }

  return value;
}

export function getThemeDirectory(activeTheme) {
  return `BEYOND OS — THEME DIRECTORY
----------------------------------------

${activeTheme === "purple" ? "●" : "○"} purple   Cyber Purple
${activeTheme === "green" ? "●" : "○"} green    Matrix Green
${activeTheme === "cyan" ? "●" : "○"} cyan     Cyber Cyan
${activeTheme === "red" ? "●" : "○"} red      Red Alert

----------------------------------------
Active Theme : ${themes[activeTheme]?.name || "Cyber Purple"}

USAGE:
  theme purple
  theme green
  theme cyan
  theme red
  theme reset

Preferences are saved locally.`;
}
